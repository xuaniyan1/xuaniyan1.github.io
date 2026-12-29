// 目录只保存题号与页码。云端原件全部由资料库的 read() 打开。
;(() => {
  const node = (tag, text) => {
    const el = document.createElement(tag)
    if (text != null) el.textContent = text
    return el
  }
  const extra = {
    papers: ['概率论21年.pdf', 6460983],
    keys: ['北航概率统计_2021-2024年真题纯答案.pdf', 133755]
  }
  // 补充卷不在期末 ZIP 内。文件只在这个页面的内存中临时使用。
  const localFiles = new Map()
  window.forgetExamFiles = () => localFiles.clear()
  addEventListener('pagehide', window.forgetExamFiles)
  document.getElementById('exit').addEventListener('click', window.forgetExamFiles)

  function openLocal(key, page) {
    const [name, size] = extra[key]
    if (localFiles.has(key)) return showPdf(localFiles.get(key), name, page)
    $('requestName').textContent = name + ' · 第 ' + page + ' 页'
    $('reason').textContent = '这份补充资料不在期末 ZIP 中。请选择本机的同一份 PDF，仅在本页读取，不上传。'
    $('lectureLink').hidden = $('loginLink').hidden = true
    $('choose').textContent = '选择本机 PDF'
    $('choose').onclick = () => {
      const input = node('input')
      input.type = 'file'
      input.accept = 'application/pdf'
      input.onchange = async () => {
        const file = input.files[0]
        if (!file) return
        try {
          if (file.size !== size || await file.slice(0, 5).text() !== '%PDF-') {
            $('reason').textContent = '文件与目录不匹配，请重新选择 ' + name + '。'
            return
          }
          const pdf = file.slice(0, size, 'application/pdf')
          localFiles.set(key, pdf)
          $('help').close()
          showPdf(pdf, name, page)
        } catch {
          $('reason').textContent = '未能打开文件，请重新选择。'
        }
      }
      input.click()
    }
    $('help').showModal()
  }

  function sourceButton(file, page, label, title) {
    const local = typeof file === 'string'
    const action = () => local ? openLocal(file, page) : read(file, page)
    const button = btn(label + ' ' + page + ' 页', action)
    const name = local ? extra[file][0] : rows[file][0]
    button.title = name + ' · 第 ' + page + ' 页'
    button.setAttribute('aria-label', title + ' · ' + label + ' · ' + button.title)
    return button
  }

  // 引用离散题库已有的公开条目，只按本目录指定的真题 ID 读取。
  function publicQuestion(el, id) {
    const data = window.DM2_EXAM_DATA
    const recall = id.startsWith('DM2-FINAL-')
    const item = recall ? window.DM2_QUESTION_PATCHES?.[id] :
      data?.judgement.find(q => q.id === id) || data?.proof.find(q => q.id === id)
    const solution = recall ? window.DM2_SOLUTIONS?.[id] : item
    if (!item || !solution) {
      const link = node('a', '打开原题与解析 ↗')
      link.href = '../discrete-math/' + (recall ? '' : 'exam.html') + '?q=' + encodeURIComponent(id)
      el.append(link)
      return
    }
    el.append(node('p', item.prompt))
    const detail = node('details')
    detail.append(node('summary', item.kind === 'proof' ? '解题思路' : '参考答案与解析'))
    if (item.kind === 'tf') {
      detail.append(node('b', item.gradable === false ? '原答案有争议' : item.answer ? '正确' : '错误'))
      detail.append(node('p', item.explanation))
    } else if (recall) {
      detail.append(node('p', solution.answer))
      for (const [name, step] of solution.steps) {
        detail.append(node('b', name), node('p', step))
      }
      if (solution.diagram) {
        const graph = node('div')
        graph.className = 'exam-figure'
        graph.innerHTML = solution.diagram
        // 第七题的图是题面本身，其余图属于解答。
        if (id.endsWith('Q07')) el.append(graph)
        else detail.append(graph)
      }
    } else detail.append(node('p', item.outline))
    el.append(detail)
  }

  // 两卷仅互换前两大题，保留两套题号，共用一个条目。
  function parallelPaper(el, num) {
    const other = num.replace(/^[一二]/, c => c === '一' ? '二' : '一')
    const page = other.startsWith('一') ? (other === '一·8' ? 30 : 29) :
      other.startsWith('二') ? 30 : other === '三' ? 31 : other.includes('四') ? 32 : 33
    const line = node('div')
    line.className = 'exam-alt'
    const title = '2021–22 下 B 卷 · ' + other
    line.append(node('small', '同题 B 卷 · ' + other + '（本机）'),
      sourceButton('papers', page, '原题', title), sourceButton('keys', 4, '参考', title))
    el.append(line)
  }

  const disputes = {'110/一·7': 0, '114/一·9': 1, '109/一·10': 2, '108/一·9': 3}
  function question(sources, [index, num, topic, page, answerPage, publicId]) {
    const {year, file, ans, note, sourceDoc, annotated, parallelB} = sources[index]
    const el = node('article')
    const line = node('div')
    line.className = 'exam-line'
    const title = year + ' · ' + num
    const info = node('div')
    info.append(node('b', topic), node('small', title))
    if (file === 'papers') info.append(node('small', '本机 PDF'))
    if (note) info.append(node('small', note))
    if (sourceDoc) {
      const download = btn('原卷 DOCX ↓', () => read(sourceDoc), 'exam-doc')
      download.title = rows[sourceDoc][0]
      info.append(download)
    }
    line.append(info)
    const samePage = file === ans && page === answerPage
    if (file) line.append(sourceButton(file, page, annotated || samePage ? '题解' : '原题', title))
    if (answerPage && !samePage) {
      line.append(sourceButton(ans, answerPage, file === 121 ? '批注' : '参考', title))
    }
    el.append(line)
    if (parallelB) parallelPaper(el, num)
    if (publicId) publicQuestion(el, publicId)
    if (!file && publicId) {
      const link = node('a', '原题库 ↗')
      link.href = '../discrete-math/exam.html?q=' + encodeURIComponent(publicId)
      line.append(link)
    }
    const warning = window.DM2_EXAM_DATA?.warnings[disputes[file + '/' + num]]
    if (warning) {
      const d = node('details')
      d.append(node('summary', '原答案有争议'), node('p', warning.issue), node('p', warning.why))
      el.append(d)
    }
    return el
  }

  function list(sources, items) {
    if (items.length <= 40) return items.map(row => question(sources, row))
    // 长模块按具体考点折叠，同一考点内仍按试卷年份排序。
    const groups = new Map()
    for (const row of items) {
      const topic = row[2]
      if (!groups.has(topic)) {
        const group = node('details')
        group.className = 'exam-topic'
        group.append(node('summary', topic))
        groups.set(topic, group)
      }
      groups.get(topic).append(question(sources, row))
    }
    return [...groups.values()]
  }

  window.renderExams = id => {
    const paper = window.FINAL_EXAMS?.[id]
    $('exams').hidden = !paper
    $('archivePanel').open = !paper
    $('archivePanel').firstElementChild.hidden = !paper
    $('practiceLink').hidden = id !== 'dm'
    $('examList').replaceChildren()
    if (!paper) return
    const buttons = Object.entries(paper.modules).map(([name, items]) => {
      const b = btn(name, () => {
        const open = b.getAttribute('aria-expanded') !== 'true'
        for (const other of buttons) other.setAttribute('aria-expanded', 'false')
        b.setAttribute('aria-expanded', String(open))
        $('examList').replaceChildren(...(open ? list(paper.sources, items) : []))
        if (open && $('examList').getBoundingClientRect().top > innerHeight - 120) {
          $('exams').scrollIntoView({block: 'start'})
        }
      })
      b.setAttribute('aria-controls', 'examList')
      b.setAttribute('aria-expanded', 'false')
      return b
    })
    $('examTopics').replaceChildren(...buttons)
  }
})()
