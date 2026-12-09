#!/usr/bin/env python3
"""Generate resumable Gemini TTS audio for the CET-6 word list."""
import argparse, base64, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORDS_FILE = ROOT / "cet6" / "words.json"
AUDIO_DIR = ROOT / "cet6" / "audio"
MANIFEST = AUDIO_DIR / "manifest.json"
API_ROOT = "https://generativelanguage.googleapis.com/v1beta"
MODEL = "gemini-3.8-flash-tts"
FALLBACK_VOICE = "Kore"

def request_json(url, api_key, payload=None, timeout=90):
    data = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={
        "x-goog-api-key": api_key, "Content-Type": "application/json"
    }, method="GET" if payload is None else "POST")
    with urllib.request.urlopen(req, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8"))

def choose_voice(api_key):
    query = urllib.parse.urlencode([
        ("language_code", "en-GB"), ("gender", "female"),
        ("accent", "British"), ("type", "prebuilt"), ("page_size", "100")
    ])
    try:
        result = request_json(f"{API_ROOT}/voices?{query}", api_key, timeout=30)
        voices = result.get("voices", [])
        if voices:
            voices.sort(key=lambda v: (
                0 if any(k in ((v.get("description") or "") + " " + (v.get("display_name") or "")).lower()
                         for k in ("clear", "warm", "narrator", "audiobook")) else 1,
                (v.get("display_name") or "").lower()
            ))
            voice = voices[0]
            voice_id = voice.get("id") or voice.get("name")
            if voice_id:
                meta = {k: voice.get(k) for k in ("display_name", "language_code", "accent", "gender")}
                meta["id"] = voice_id
                print("Selected catalog voice:", meta)
                return voice_id, meta
    except Exception as exc:
        print("Voice catalog lookup unavailable; using female preset Kore:", str(exc)[:180])
    return FALLBACK_VOICE, {
        "id": FALLBACK_VOICE, "display_name": "Kore",
        "language_code": "en-GB (British accent requested in style)",
        "accent": "British (style-guided)", "gender": "female"
    }

def extract_audio(response):
    direct = response.get("output_audio")
    if isinstance(direct, dict) and direct.get("data"):
        return base64.b64decode(direct["data"])
    for step in reversed(response.get("steps", [])):
        if step.get("type") == "model_output":
            for part in reversed(step.get("content", [])):
                if part.get("type") == "audio" and part.get("data"):
                    return base64.b64decode(part["data"])
    raise RuntimeError("API response contained no audio output")

def synthesize(word, ipa, api_key, voice):
    style = (
        "Use a clear, warm adult female voice. Speak in standard British English "
        "with British pronunciation. This is an English vocabulary pronunciation "
        "recording: say only the exact word shown, with accurate natural word stress, "
        "careful consonants and vowels, and a measured learner-friendly pace. "
        "Do not add an introduction, definition, example sentence, or any other words. "
        f"Pronunciation reference (IPA): /{ipa}/."
    )
    payload = {
        "model": MODEL,
        "input": [{"type": "user_input", "content": [{
            "type": "text", "text": word,
            "annotations": [{"type": "speech_metadata", "style": style}]
        }]}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": voice}]}
    }
    url = f"{API_ROOT}/interactions"
    last_error = None
    for attempt in range(5):
        try:
            return extract_audio(request_json(url, api_key, payload, timeout=120))
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", "replace")
            last_error = f"HTTP {exc.code}: {body[:500]}"
            if exc.code == 429:
                raise RuntimeError("RATE_LIMIT: " + last_error)
            if exc.code not in (500, 502, 503, 504):
                raise RuntimeError(last_error)
        except (TimeoutError, urllib.error.URLError) as exc:
            last_error = str(exc)
        time.sleep(min(2 ** attempt, 16))
    raise RuntimeError(last_error or "Unknown TTS request failure")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=("sample", "all"), default="sample")
    args = parser.parse_args()
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("Missing GEMINI_API_KEY. Add it as a GitHub Actions repository secret.", file=sys.stderr)
        return 2
    all_words = json.loads(WORDS_FILE.read_text(encoding="utf-8"))
    words = all_words
    if args.mode == "sample":
        wanted = {"adversity", "adversary", "adverse", "significant",
                  "approach", "alleviate", "concede", "unanimous"}
        words = [item for item in all_words if item["word"].lower() in wanted]
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    voice, voice_meta = choose_voice(api_key)
    (AUDIO_DIR / "voice.json").write_text(json.dumps({
        "model": MODEL, "voice": voice_meta,
        "style": "British English, clear female vocabulary pronunciation"
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    failures = []
    for index, item in enumerate(words, 1):
        word = item["word"].lower()
        filename = re.sub(r"[^a-z0-9-]+", "-", word).strip("-") + ".wav"
        target = AUDIO_DIR / filename
        if target.exists() and target.stat().st_size > 44:
            continue
        try:
            audio = synthesize(word, item.get("ipa", ""), api_key, voice)
            if not audio.startswith(b"RIFF"):
                raise RuntimeError("Returned audio is not a WAV file")
            target.write_bytes(audio)
            print(f"[{index}/{len(words)}] Generated {word} ({len(audio)} bytes)")
            time.sleep(1.0)
        except Exception as exc:
            message = str(exc)
            failures.append({"word": word, "error": message})
            print(f"[{index}/{len(words)}] FAILED {word}: {message}", file=sys.stderr)
            if message.startswith("RATE_LIMIT:"):
                print("Rate limit reached; stopping. Rerun later to resume.", file=sys.stderr)
                break
    manifest = {}
    for item in all_words:
        word = item["word"].lower()
        filename = re.sub(r"[^a-z0-9-]+", "-", word).strip("-") + ".wav"
        if (AUDIO_DIR / filename).exists():
            manifest[word] = f"./audio/{filename}"
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    (AUDIO_DIR / "generation-report.json").write_text(json.dumps({
        "model": MODEL, "voice": voice_meta, "requested_mode": args.mode,
        "generated_or_existing": len(manifest), "total_words": len(all_words),
        "failures": failures
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Manifest contains {len(manifest)} of {len(all_words)} words; failures this run: {len(failures)}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
