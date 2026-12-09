"""Build the two offline pronunciation sets from the website's word list."""
import argparse
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from unicodedata import normalize

import lameenc
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

ACCENTS = {"en-GB": "bf_emma", "en-US": "af_heart"}
SPELLINGS = {
    "(a)esthetic": "aesthetic",
    "(a)esthetics": "aesthetics",
    "dispatch/despatch": "dispatch",
}
# Keep the reading aligned with the displayed sense for common heteronyms.
PHONEMES = {
    "bass": {"en-GB": "bˈeɪs", "en-US": "bˈeɪs"},
    "adversity": {"en-GB": "ədvˈɜːsəti", "en-US": "ədvˈɜɹsəti"},
}


def load_model(model_dir):
    global engine
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    session = ort.InferenceSession(
        str(model_dir / "kokoro-v1.0.onnx"), options, providers=["CPUExecutionProvider"]
    )
    engine = Kokoro.from_session(session, str(model_dir / "voices-v1.0.bin"))


def generate(job):
    word, accent, path = job
    if path.is_file() and path.stat().st_size > 1000:
        return
    pronunciation = PHONEMES.get(word, {}).get(accent)
    samples, sample_rate = engine.create(
        pronunciation or SPELLINGS.get(word, word),
        voice=ACCENTS[accent],
        lang=accent.lower(),
        speed=0.9,
        is_phonemes=pronunciation is not None,
    )
    peak = float(np.max(np.abs(samples)))
    if not 0.18 <= len(samples) / sample_rate <= 4 or not 0.005 < peak < float("inf"):
        raise ValueError(f"Invalid narration for {word!r} ({accent}): {len(samples)}, {peak}")
    samples = np.pad(samples * min(3, 0.79 / peak), (1920, 2880))
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(sample_rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    pcm = (samples * 32767).astype("<i2").tobytes()
    path.write_bytes(encoder.encode(pcm) + encoder.flush())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model_dir", type=Path)
    parser.add_argument("--workers", type=int, default=2)
    parser.add_argument("--sample", action="store_true")
    args = parser.parse_args()
    site = Path(__file__).resolve().parents[1] / "cet6"
    words = json.loads((site / "words.json").read_text(encoding="utf-8"))
    manifest = {}
    jobs = []
    for row in words:
        word = normalize("NFC", row["word"].lower())
        if args.sample and word not in {"adversity", "bass", "cliché", "dispatch/despatch", "constituent"}:
            continue
        manifest[word] = {}
        for accent in ACCENTS:
            url = f"pronunciation/{accent}/{row['id']}.mp3"
            path = site / url
            path.parent.mkdir(parents=True, exist_ok=True)
            manifest[word][accent] = url
            jobs.append((word, accent, path))
    with ProcessPoolExecutor(args.workers, initializer=load_model, initargs=(args.model_dir,)) as pool:
        for index, _ in enumerate(pool.map(generate, jobs, chunksize=8), 1):
            if index % 200 == 0 or index == len(jobs):
                print(f"Validated {index}/{len(jobs)} audio files", flush=True)
    (site / "pronunciation" / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )


if __name__ == "__main__":
    main()
