'use strict';
const $ = (id) => document.getElementById(id),
  esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
const templates = {
  py: '# 在这里写完整程序\n',
  cpp: '#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n',
  c: '#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n#include <ctype.h>\n\nint main(void) {\n    \n    return 0;\n}\n',
};
const names = { py: 'Python 3', cpp: 'C++17', c: 'C11' };
const syntax = {
  py: {
    字符串: `s = input()             # 读整行，不含行末换行\nn = len(s)\nfirst = s[0]            # 先确认字符串非空\npart = s[1:4]           # 左闭右开\nlower = s.lower()       # 返回新字符串\nfound = "py" in s\nnew_s = s.replace("a", "b")\nfor ch in s:\n    print(ch)`,
    数组与列表: `a = []\na.append(7)\na.extend([2, 5])\nx = a[0]\na[0] = 9\na.insert(1, 3)\nx = a.pop()             # 删除并返回末尾元素\nn = len(a)\nfor i, x in enumerate(a):\n    print(i, x)\n# 一行整数（不代表自动读完多行）\na = list(map(int, input().split()))`,
    集合与排序: `seen = set()            # {} 是空字典\nseen.add("pear")\nexists = "pear" in seen\nseen.discard("pear")    # 不存在也不报错\nb = sorted(a)           # 返回新列表\na.sort()                # 原地排序，返回 None\na.sort(reverse=True)`,
    字典与映射: `counts = {}\ncounts["word"] = 1\nold = counts.get("word", 0)\nfor key, value in counts.items():\n    print(key, value)\nfor key in sorted(counts):\n    print(key, counts[key])\n# 读入整篇文本\nimport sys\ntext = sys.stdin.read()`,
    记录与排序: `books = []\nbooks.append({"title": "Python", "author": "Liu"})\nprint(books[0]["title"])\nbooks.sort(key=lambda b: b["title"])\n# 示例：筛出作者为 Liu 的记录\nchosen = [b for b in books if b["author"] == "Liu"]\n# 将重复逻辑封装为函数\ndef show_book(book):\n    print(book["title"], book["author"])`,
    栈: `stack = []\nstack.append(10)\nif stack:               # 非空\n    top = stack[-1]      # 读取，不删除\n    item = stack.pop()   # 删除并返回\nsize = len(stack)`,
    队列: `from collections import deque\nqueue = deque()\nqueue.append(10)        # 从队尾添加\nif queue:\n    front = queue[0]     # 读取，不删除\n    item = queue.popleft()\nsize = len(queue)`,
    二维容器与搜索: `from collections import deque\ngrid = [[0 for _ in range(n)] for _ in range(n)]\n# 不用 [[0] * n] * n，共享行会导致误改\nqueue = deque()\nqueue.append((0, 0))\nx, y = queue.popleft()\nseen = set()\nseen.add((x, y))\nfor dx, dy in [(1,0), (-1,0), (0,1), (0,-1)]:\n    nx, ny = x + dx, y + dy`,
    图与优先队列: `import heapq\ngraph = [[] for _ in range(n)]\ngraph[0].append((1, 5)) # 邻点、边权\nheap = []\nheapq.heappush(heap, (0, 0))\ndistance, node = heapq.heappop(heap)\ninf = float("inf")\ndist = [inf] * n`,
    链表: `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nhead = None\n# 头插：node.next = head; head = node\np = head\nwhile p is not None:\n    print(p.data)\n    p = p.next\n# 删除 p 的后继：先保存，再改链，再处理节点\n# 循环链表用 do...while 思路，不能等到 None\n# 双链表还需同步维护 prev 和 next`,
    循环: `n = int(input())\nfor i in range(n):\n    x = int(input())    # 仅当每个数独占一行时\n    if x >= 10:\n        print(x)\n# 整数可能跨多行时，可读完再拆分\nimport sys\nvalues = list(map(int, sys.stdin.read().split()))`,
  },
  cpp: {
    字符串: `#include <string>\nstring s;\ngetline(cin, s);          // 读取整行\nsize_t n = s.size();      // s.length() 也可以\nchar c = s[0];            // 先确认非空\nstring part = s.substr(1, 3); // 起点、数量\nauto pos = s.find("py");\nif (pos != string::npos) { /* 找到了 */ }\ns.replace(0, 2, "hello"); // 起点、数量、新文本\n// cin >> 数字 后 getline，注意残留换行`,
    数组与列表: `#include <vector>\nvector<int> a;\na.push_back(7);\nint x = a[0];\na[0] = 9;\nsize_t n = a.size();\nif (!a.empty()) {\n    x = a.back();\n    a.pop_back();        // 没有返回值\n}\nfor (int value : a) cout << value << ' ';`,
    集合与排序: `#include <set>\n#include <algorithm>\nset<string> seen;        // 字符串字母序\nseen.insert("pear");\nbool exists = seen.count("pear") != 0;\nseen.erase("pear");\nsort(a.begin(), a.end());\na.erase(unique(a.begin(), a.end()), a.end());`,
    字典与映射: `#include <map>\nmap<string, int> counts; // key 有序\ncounts["word"] = 1;\ncounts["word"]++;        // 不存在时先创建为 0\nfor (const auto& [key, value] : counts) {\n    cout << key << ' ' << value << '\\n';\n}\n// unordered_map 通常适合查找，但不按 key 排序`,
    记录与排序: `struct Book { string title, author; };\nvector<Book> books;\nbooks.push_back({"Python", "Liu"});\ncout << books[0].title;\nsort(books.begin(), books.end(),\n     [](const Book& a, const Book& b) {\n         return a.title < b.title;\n     });\n// erase 会使被删除位置及其后的迭代器失效`,
    栈: `#include <stack>\nstack<int> st;\nst.push(10);\nif (!st.empty()) {\n    int x = st.top();    // 只读\n    st.pop();            // 删除，不返回元素\n}\nsize_t n = st.size();`,
    队列: `#include <queue>\nqueue<int> q;\nq.push(10);\nif (!q.empty()) {\n    int x = q.front();\n    q.pop();             // 删除，不返回元素\n}\nsize_t n = q.size();`,
    二维容器与搜索: `#include <queue>\nvector<vector<int>> grid(n, vector<int>(n, 0));\nqueue<pair<int,int>> q;\nq.push({0, 0});\nauto [x, y] = q.front();\nq.pop();\nint dx[] = {1, -1, 0, 0};\nint dy[] = {0, 0, 1, -1};`,
    图与优先队列: `#include <queue>\n#include <functional>\nusing P = pair<int,int>;\nvector<vector<P>> graph(n);\ngraph[0].push_back({1, 5});\npriority_queue<P, vector<P>, greater<P>> heap;\nheap.push({0, 0});\nauto [distance, node] = heap.top();\nheap.pop();`,
    链表: `struct Node {\n    int data;\n    Node* next;\n};\nNode* p = new Node{10, nullptr};\n// 遍历\nfor (Node* cur = head; cur != nullptr; cur = cur->next) {\n    cout << cur->data << ' ';\n}\n// 插入到 p 后面：先接后继，再接前驱\nNode* s = new Node{x, p->next};\np->next = s;\n// 删除后记得 delete\n// 循环链表：do...while (cur != start)\n// 双链表：同时维护 prev / next`,
    循环: `int n;\ncin >> n;\nfor (int i = 0; i < n; ++i) {\n    int x;\n    cin >> x;            // 空格或换行均可\n    if (x >= 10) cout << x << '\\n';\n}\n// 整数除法：5 / 2 == 2\n// 浮点除法：5.0 / 2 == 2.5`,
  },
  c: {
    字符串: `char s[1002];\nfgets(s, sizeof(s), stdin);\ns[strcspn(s, "\\r\\n")] = '\\0';\nsize_t n = strlen(s);\nchar c = s[0];\nint same = strcmp(s, "hello") == 0;\nchar *pos = strstr(s, "py");\n// 字符串以 '\\0' 结尾，空间要多留一字节\n// 小写转换：tolower((unsigned char)c)`,
    数组与列表: `int a[1000];\nint count = 0;\na[count++] = 7;\nint x = a[0];\na[0] = 9;\nfor (int i = 0; i < count; ++i) {\n    printf("%d ", a[i]);\n}\n// 数组不会自动记录当前有效元素个数\n// sizeof(指针) 不是数组长度`,
    集合与排序: `// C 标准库没有内置 set 容器\n// 可先排序，再跳过相邻重复元素\nint cmp(const void *a, const void *b) {\n    int x = *(const int *)a;\n    int y = *(const int *)b;\n    return (x > y) - (x < y);\n}\n// qsort(a, count, sizeof(a[0]), cmp);\n// 字符串比较使用 strcmp`,
    字典与映射: `// C 标准库没有内置 map 容器\ntypedef struct {\n    char word[100];\n    int count;\n} Entry;\nEntry entries[1000];\nint used = 0;\n// 先用顺序查找定位单词，再更新次数\n// 规模扩大后再考虑树或哈希表`,
    记录与排序: `typedef struct {\n    char title[100];\n    char author[100];\n} Book;\nBook books[1000];\nstrcpy(books[0].title, "Python");\n// 数组容量必须足够\n// strstr(title, key) != NULL 表示包含\n// 删除记录后，移动剩余记录并减少有效长度`,
    栈: `int stack[1000];\nint top = -1;\nstack[++top] = 10;       // 压栈，先检查容量\nif (top >= 0) {\n    int x = stack[top];  // 读取\n    --top;               // 删除\n}\nint size = top + 1;`,
    队列: `int queue[1001];\nint front = 0, rear = 0;\nqueue[rear++] = 10;\nif (front < rear) {\n    int x = queue[front];\n    ++front;\n}\nint size = rear - front;\n// 本题最多 1000 条命令，线性数组足够`,
    二维容器与搜索: `int grid[30][30] = {0};\nint seen[30][30] = {0};\ntypedef struct { int x, y, distance; } Pos;\nPos queue[901];\nint front = 0, rear = 0;\nqueue[rear++] = (Pos){0, 0, 0};\nPos current = queue[front++];\n// 必须先检查坐标边界，再访问数组`,
    图与优先队列: `#define INF 1000000000\nint graph[101][101];\nint dist[101], visited[101];\n// 没有边初始化为 INF，对角线为 0\n// 有重边时存较小权重\n// C 标准库无优先队列，可先写 O(n²) Dijkstra`,
    链表: `typedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\nNode *p = malloc(sizeof(Node));\np->data = 10;\np->next = NULL;\n// 遍历\nfor (Node *cur = head; cur != NULL; cur = cur->next) {\n    printf("%d ", cur->data);\n}\n// 插入到 p 后面\ns->next = p->next;\np->next = s;\n// 删除节点后 free\n// 循环链表用 do...while 绕一圈\n// 双链表同时维护 prev / next`,
    循环: `int n;\nscanf("%d", &n);\nfor (int i = 0; i < n; ++i) {\n    int x;\n    scanf("%d", &x);\n    if (x >= 10) {\n        printf("%d\\n", x);\n    }\n}\n// scanf 读整数要传地址 &x`,
  },
};
const pythonWorkerUrl = URL.createObjectURL(
  new Blob([$('pythonWorker').textContent], { type: 'text/javascript' }),
);
let current,
  language = 'py',
  profile = 'self',
  local = null,
  state = {},
  worker = null,
  active = false,
  timeoutId,
  aborter,
  wandboxCatalogPromise = null,
  remoteAborter = null;
try {
  state = JSON.parse(localStorage.getItem('atelier-v1') || '{}');
  if (!state || typeof state !== 'object' || Array.isArray(state)) state = {};
} catch {
  state = {};
}
function save() {
  try {
    localStorage.setItem('atelier-v1', JSON.stringify(state));
    $('draftStatus').textContent = '草稿已保存';
  } catch {
    $('draftStatus').textContent = '浏览器存储不可用，请下载代码';
  }
}
const key = () => `${profile}:${current.id}:${language}`;
const selectionKey = 'atelier-v1-selection';
function restoreSelection() {
  try {
    const [route, id, lang, extra] = (sessionStorage.getItem(selectionKey) || '').split(':');
    const problem = problems.find((p) => p.id === id);
    if (extra !== undefined || !problem) return;
    if (!['self', 'beginner'].includes(route) || !['py', 'cpp', 'c'].includes(lang)) return;
    profile = route;
    language = lang;
    current = problem;
  } catch {
    // A browser that blocks session storage can still use the default exercise.
  }
}
function entry() {
  let k = key();
  if (!state[k] || typeof state[k] !== 'object')
    state[k] = { code: templates[language], stdin: current.tests[0].input };
  return state[k];
}
function remember() {
  if (!current) return;
  entry().code = $('editor').value;
  entry().stdin = $('stdin').value;
  save();
}
function toast(s) {
  $('toast').textContent = s;
  $('toast').hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => ($('toast').hidden = true), 4500);
}
function download(name, content, type = 'text/plain') {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function renderList() {
  const passed = problems.filter((p) => state[`${profile}:${p.id}:${language}`]?.passed).length;
  $('progressText').textContent = `${passed} / ${problems.length}`;
  $('compactProgress').textContent = $('progressText').textContent;
  $('progressBar').style.width = `${(passed / problems.length) * 100}%`;
  let list = [...problems];
  if (profile === 'beginner') {
    let order = [
      '12',
      '02',
      '01',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '13',
      '14',
      '15',
      '16',
      '17',
    ];
    list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }
  let query = $('search').value.trim().toLowerCase();
  list = list.filter((p) => (p.title + p.topic + p.id).toLowerCase().includes(query));
  const groups = new Map();
  list.forEach((p) => {
    if (!groups.has(p.topic)) groups.set(p.topic, []);
    groups.get(p.topic).push(p);
  });
  $('problemList').innerHTML = list.length
    ? [...groups.entries()]
        .map(
          ([topic, items]) =>
            `<div class="group-label">${esc(topic)}</div>` +
            items
              .map(
                (p) =>
                  `<button class="problem-item ${current?.id === p.id ? 'active' : ''}" aria-current="${current?.id === p.id}" data-id="${p.id}"><span class="num">${p.id}</span><span>${esc(p.title)}</span><span class="check">${state[`${profile}:${p.id}:${language}`]?.passed ? '✓' : ''}</span></button>`,
              )
              .join(''),
        )
        .join('')
    : '<p class="empty">没有找到题目</p>';
  document.querySelectorAll('.problem-item').forEach((b) => (b.onclick = () => selectProblem(b.dataset.id)));
  revealSelection();
}

function revealSelection() {
  const list = $('problemList');
  const selected = list.querySelector('.active');
  if (!selected || !list.clientHeight) return;
  const row = selected.getBoundingClientRect();
  const bounds = list.getBoundingClientRect();
  if (row.top < bounds.top) list.scrollTop += row.top - bounds.top;
  else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom;
}

function selectProblem(id) {
  if (active) return;
  remember();
  current = problems.find((p) => p.id === id) || problems[0];
  renderProblem();
  renderList();
  tab('statement');
  consoleTab('inputPanel');
  setView('read');
  if ($('drawer').open) $('drawer').close();
}

function renderProblem() {
  try {
    sessionStorage.setItem(selectionKey, key());
  } catch {
    // The current selection is optional and separate from saved drafts.
  }
  $('topic').textContent = current.topic;
  $('level').textContent = current.level;
  $('problemNo').textContent = `#${current.id}`;
  $('title').textContent = current.title;

  $('statement').innerHTML = `
   <p>${esc(current.description)}</p>
   <h3>输入格式</h3><p>${esc(current.inputFormat)}</p>
   <h3>输出格式</h3><p>${esc(current.outputFormat)}</p>
   ${current.tests
     .filter((t) => t.sample)
     .map(
       (t, i) => `
     <div class="example-title">
       <h3>样例 ${i + 1}</h3>
       <button data-sample="${i}">载入样例</button>
     </div>
     <div class="sample">
       <div><span>输入</span><pre>${esc(t.input) || '（空输入）'}</pre></div>
       <div><span>输出</span><pre>${esc(t.expected) || '（无输出）'}</pre></div>
     </div>
   `,
     )
     .join('')}
   <p class="note">每组限时 3 秒。空白差异会忽略，输出内容和顺序要对。</p>
 `;
  const syntaxNote =
    current.topic === '链表'
      ? language === 'c'
        ? 'C 语言链表节点通常用 malloc 创建、free 释放；删除节点前先保存后继，修改链接后再释放。'
        : language === 'cpp'
          ? 'C++ 链表节点通常用 new 创建、delete 释放；不要把释放后的指针继续解引用。'
          : 'Python 可用 Node 类模拟链表；虽然有垃圾回收，仍要正确维护 next、prev 和 head。'
      : language === 'py'
        ? 'Python 的字符串不能用下标直接修改。list.sort() 原地修改，返回 None。'
        : language === 'cpp'
          ? 'C++ 的类型是 string，小写；s.length() 与 s.size() 都合法。pop() 通常不返回被删除元素。'
          : 'C 使用字符数组存字符串，没有 String 类型。字符串比较用 strcmp，不能用 == 比内容。';
  $('syntax').innerHTML =
    `<h3>${names[language]} · ${esc(current.topic)}</h3><p>${current.skills[language].map(esc).join(' · ')}</p><div class="syntax-card"><pre>${esc(syntax[language][current.topic])}</pre></div><h3>想法提示</h3><p>${esc(current.hint)}</p><div class="note">${syntaxNote}</div>`;
  $('source').innerHTML =
    `<h3>${current.original ? '原练习文件' : '题目设计来源'}</h3><pre>${esc(current.source)}</pre><h3>改编说明</h3><p>${esc(current.adaptation)}</p><p class="note">题目根据原代码的行为改编。原代码里有些是草稿，可能还有错。</p>${current.original ? `<details class="original"><summary>查看旧 C 源码（可能包含解题思路）</summary><pre>${esc(current.original)}</pre></details>` : ''}`;
  $('editor').value = entry().code ?? templates[language];
  $('stdin').value = entry().stdin ?? current.tests[0].input;
  $('filename').textContent = 'main.' + language;
  lineNumbers();
  resetResults();
  document.querySelectorAll('.tab-content').forEach((panel) => (panel.scrollTop = 0));
  $('draftStatus').textContent = '草稿存在当前浏览器';

  document.querySelectorAll('[data-sample]').forEach(
    (b) =>
      (b.onclick = () => {
        loadSample(Number(b.dataset.sample));
      }),
  );
  engineLabel();
}
function resetResults() {
  $('judgeSummary').className = 'result-heading';
  $('runStatus').textContent = '等待运行';
  $('stdout').textContent = '点「运行」后，程序的输出会显示在这里。';
  $('stderr').textContent = '';
  let r = entry().last;
  $('judgeSummary').textContent = r
    ? `上次提交：${r.passed} / ${r.total} 通过 · ${new Date(r.at).toLocaleString()}`
    : '还没提交过这道题';
  $('testResults').innerHTML = '<p class="muted">提交后可以查看每组测试的输入、期望输出和实际输出。</p>';
  $('resultCount').textContent = '';
}
function lineNumbers() {
  let text = $('editor').value;
  $('lines').textContent = Array.from({ length: text.split('\n').length }, (_, i) => i + 1).join('\n');
  let p = $('editor').selectionStart,
    left = text.slice(0, p).split('\n');
  $('cursor').textContent = `Ln ${left.length}, Col ${left.at(-1).length + 1}`;
  $('lines').scrollTop = $('editor').scrollTop;
}
function tab(name) {
  document.querySelectorAll('[data-tab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === name);
    b.setAttribute('aria-selected', String(b.dataset.tab === name));
  });
  ['statement', 'syntax', 'source'].forEach((n) => ($(n).hidden = n !== name));
}
function consoleTab(name) {
  document.querySelectorAll('[data-console]').forEach((b) => {
    b.classList.toggle('active', b.dataset.console === name);
    b.setAttribute('aria-pressed', String(b.dataset.console === name));
  });
  ['inputPanel', 'outputPanel', 'judgePanel'].forEach((n) => ($(n).hidden = n !== name));
}
function loadSample(i = 0) {
  $('stdin').value = current.tests.filter((test) => test.sample)[i].input;
  remember();
  consoleTab('inputPanel');
  setView('write');
  toast('已载入样例 ' + (i + 1));
}
function engineLabel() {
  let label = local ? local.languages[language] : null;
  $('engine').textContent = local
    ? label.ready
      ? '本机 · ' + label.name
      : '未找到 ' + names[language] + ' 编译器'
    : language === 'py'
      ? '浏览器 · Python'
      : '在线编译 · Wandbox';
  $('engineDot').style.background = local && !label.ready ? '#c99b60' : '#19a086';
}
function busy(on) {
  active = on;
  for (let id of ['run', 'submit', 'language', 'profile', 'reset', 'importCode', 'importProgress'])
    $(id).disabled = on;
  $('search').disabled = on;
  document.querySelectorAll('.problem-item').forEach((b) => (b.disabled = on));
  $('stop').hidden = !on || !!local;
}
function showResult(r, action) {
  if (action === 'run') {
    consoleTab('outputPanel');
    $('runStatus').textContent =
      `${{ OK: '运行完成', RE: '运行错误', TLE: '运行超时', CE: '编译失败', ENV: '环境未就绪', OLE: '输出超限' }[r.status] || r.status}${r.timeMs != null ? ' · ' + r.timeMs + ' ms' : ''}`;
    $('stdout').textContent = r.stdout || r.message || '（无标准输出）';
    $('stderr').textContent = r.stderr || '';
  } else {
    consoleTab('judgePanel');
    if (!r.results || r.status === 'CE') {
      $('judgeSummary').textContent = r.status === 'CE' ? '编译失败' : r.message || r.status;
      $('judgeSummary').className = 'result-heading wa';
      $('testResults').innerHTML = `<pre class="error">${esc(r.stderr || '请检查运行环境及代码。')}</pre>`;
      return;
    }
    $('judgeSummary').textContent =
      `${r.status === 'AC' ? '全部通过 ✓' : '部分测试未通过'} · ${r.passed} / ${r.total} 组通过`;
    $('judgeSummary').className = 'result-heading ' + (r.status === 'AC' ? 'ac' : 'wa');
    $('resultCount').textContent = `${r.passed}/${r.total}`;
    $('testResults').innerHTML = r.results
      .map(
        (t) =>
          `<details class="test" ${t.status !== 'AC' ? 'open' : ''}><summary><span>测试 ${String(t.index).padStart(2, '0')} · ${t.timeMs} ms</span><strong class="${t.status === 'AC' ? 'ac' : 'wa'}">${esc({ AC: '通过', WA: '答案错误', RE: '运行错误', CE: '编译失败', TLE: '超时', OLE: '输出超限' }[t.status] || t.status)}</strong></summary><div class="label">输入</div><pre>${esc(t.input)}</pre><div class="label">期望输出</div><pre>${esc(t.expected) || '（无输出）'}</pre><div class="label">实际输出</div><pre>${esc(t.stdout) || '（无输出）'}</pre>${t.stderr ? `<pre class="error">${esc(t.stderr)}</pre>` : ''}</details>`,
      )
      .join('');
    entry().last = { passed: r.passed, total: r.total, at: new Date().toISOString() };
    if (r.status === 'AC') entry().passed = true;
    save();
    renderList();
  }
}
async function execute(action) {
  if (active) return;
  remember();
  if (!$('editor').value.trim()) return toast('先写一点代码，再运行。');
  setView('write');
  busy(true);
  consoleTab(action === 'run' ? 'outputPanel' : 'judgePanel');
  if (action === 'run') {
    $('stdout').textContent = $('stderr').textContent = '';
  } else {
    $('judgeSummary').className = 'result-heading';
    $('testResults').textContent = $('resultCount').textContent = '';
  }
  $(action === 'run' ? 'runStatus' : 'judgeSummary').textContent = local
    ? '正在本机编译 / 运行…'
    : language === 'py'
      ? '正在加载浏览器 Python…'
      : '正在连接在线 C / C++ 编译器…';
  try {
    let data = { code: $('editor').value, language, action, stdin: $('stdin').value, problemId: current.id };
    let result;
    if (local) {
      aborter = new AbortController();
      timeoutId = setTimeout(() => aborter.abort(), 80000);
      let response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Judge-Token': local.token },
        body: JSON.stringify(data),
        signal: aborter.signal,
      });
      result = await response.json();
      if (result.error) throw Error(result.error);
    } else if (language === 'py')
      result = await browserRun({
        ...data,
        tests: action === 'run' ? [{ input: data.stdin }] : current.tests,
      });
    else {
      remoteAborter = new AbortController();
      result = await wandboxRun(data, remoteAborter.signal);
    }
    showResult(result, action);
  } catch (e) {
    let msg = e.name === 'AbortError' ? '执行请求超时或已停止。' : String(e.message || e);
    $(action === 'run' ? 'runStatus' : 'judgeSummary').textContent = '未能完成';
    $(action === 'run' ? 'stderr' : 'testResults').textContent = msg;
    toast(msg);
  } finally {
    clearTimeout(timeoutId);
    remoteAborter = null;
    busy(false);
    engineLabel();
  }
}
let rejectBrowser;

async function getWandboxCompilers() {
  if (!wandboxCatalogPromise) {
    wandboxCatalogPromise = fetch('https://wandbox.org/api/list.json', { mode: 'cors', cache: 'force-cache' })
      .then(async (r) => {
        if (!r.ok) throw Error('在线编译器目录暂时不可用（HTTP ' + r.status + '）。');
        const data = await r.json();
        if (!Array.isArray(data)) throw Error('在线编译器目录格式异常。');
        return data;
      })
      .catch((e) => {
        wandboxCatalogPromise = null;
        throw e;
      });
  }
  return wandboxCatalogPromise;
}
function chooseWandboxCompiler(list, lang) {
  const target = lang === 'c' ? 'c' : 'c++';
  const candidates = list.filter((x) => {
    const v = String(x.language || '')
      .toLowerCase()
      .replace(/\s/g, '');
    return target === 'c' ? v === 'c' : v === 'c++' || v === 'cpp';
  });
  if (!candidates.length)
    throw Error('Wandbox 当前没有可用的 ' + (lang === 'c' ? 'C11' : 'C++17') + ' 编译器。');
  const stable = candidates.filter(
    (x) => !/head|trunk|experimental|nightly|snapshot/i.test(String(x.name) + ' ' + String(x.version)),
  );
  const pool = stable.length ? stable : candidates;
  const score = (x) => {
    const name = String(x.name || '').toLowerCase(),
      version = String(x.version || '');
    const m = version.match(/(\d+)\.(\d+)(?:\.(\d+))?/);
    return (
      (name.includes('gcc') ? 100 : name.includes('clang') ? 50 : 0) +
      (m ? Number(m[1]) * 100 + Number(m[2]) + Number(m[3] || 0) / 100 : 0)
    );
  };
  return pool.sort((a, b) => score(b) - score(a))[0];
}
function wandboxPayload(compiler, code, stdin, lang) {
  const switches = Array.isArray(compiler.switches) ? compiler.switches : [];
  const names = switches.map((x) => (typeof x === 'string' ? x : x.name)).filter(Boolean);
  const std = lang === 'c' ? ['c11', 'gnu11'] : ['c++17', 'gnu++17'];
  const stdName = std.find((x) => names.includes(x));
  const defaults = switches
    .filter((x) => x && typeof x === 'object' && x.default)
    .map((x) => x.name)
    .filter(Boolean);
  const options = defaults.filter(
    (x) => !/^(c89|c99|c11|gnu11|c\+\+98|c\+\+11|c\+\+14|c\+\+17|gnu\+\+.*)$/.test(x),
  );
  if (stdName) options.push(stdName);
  const rawSupported = compiler['compiler-option-raw'] === true || compiler.compiler_option_raw === true;
  if (!stdName && !rawSupported)
    throw Error('找到了编译器，但它没有声明 ' + (lang === 'c' ? 'C11' : 'C++17') + ' 选项。');
  const body = { compiler: compiler.name, code, stdin, options: options.join(','), save: false };
  if (rawSupported)
    body['compiler-option-raw'] = [
      '-std=' + (lang === 'c' ? 'c11' : 'c++17'),
      '-O2',
      '-Wall',
      '-Wextra',
    ].join('\n');
  return body;
}
async function wandboxCompileRun(code, stdin, lang, signal) {
  const list = await getWandboxCompilers();
  const compiler = chooseWandboxCompiler(list, lang);
  const body = wandboxPayload(compiler, code, stdin, lang);
  const started = performance.now();
  const requestController = new AbortController();
  const stopRequest = () => requestController.abort();
  signal.addEventListener('abort', stopRequest, { once: true });
  const requestTimer = setTimeout(() => requestController.abort(), 30000);
  let response;
  try {
    response = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: requestController.signal,
    });
  } finally {
    clearTimeout(requestTimer);
    signal.removeEventListener('abort', stopRequest);
  }
  const raw = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(raw.message || raw.error || 'Wandbox 请求失败：HTTP ' + response.status);
  const stdout = String(raw.program_output ?? raw.program_message ?? '');
  const compileErr = String(raw.compiler_error || '');
  const programErr = String(raw.program_error || '');
  const compileMsg = String(raw.compiler_message || raw.compiler_output || '');
  const exit = String(raw.status ?? '');
  let status = 'OK';
  if (exit !== '0' || raw.signal) {
    if (compileErr.trim() || (/\berror:/i.test(compileMsg) && !stdout)) status = 'CE';
    else if (/KILL|TIME|TERM/i.test(String(raw.signal || ''))) status = 'TLE';
    else status = 'RE';
  }
  let stderr = status === 'CE' ? compileErr || compileMsg : programErr || '';
  return {
    status,
    stdout,
    stderr,
    compilerOutput: compileMsg,
    timeMs: Math.round(performance.now() - started),
    exitCode: exit,
    signal: raw.signal || '',
  };
}
function waitRemote(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new DOMException('已停止运行。', 'AbortError'));
    const id = setTimeout(done, ms);
    function done() {
      signal.removeEventListener('abort', stop);
      resolve();
    }
    function stop() {
      clearTimeout(id);
      reject(new DOMException('已停止运行。', 'AbortError'));
    }
    signal.addEventListener('abort', stop, { once: true });
  });
}
async function wandboxRun(data, signal) {
  const tests = data.action === 'run' ? [{ input: data.stdin, expected: '' }] : current.tests;
  if (!tests.length) return { status: 'FAILED', passed: 0, total: 0, results: [] };
  if (data.action === 'run') return await wandboxCompileRun(data.code, tests[0].input, data.language, signal);
  if (signal.aborted) throw new DOMException('已停止运行。', 'AbortError');
  const started = performance.now();
  const normalizeOutput = (s) =>
    String(s ?? '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .join('\0');
  const results = new Array(tests.length);
  const batchController = new AbortController();
  const abortBatch = () => batchController.abort();
  signal.addEventListener('abort', abortBatch, { once: true });
  try {
    const first = await wandboxCompileRun(data.code, tests[0].input, data.language, batchController.signal);
    if (first.status === 'CE')
      return {
        status: 'CE',
        message: '编译失败 · ' + (first.stderr || '请检查代码。'),
        stderr: first.stderr,
        results: [],
      };
    if (first.status === 'OK')
      first.status = normalizeOutput(first.stdout) === normalizeOutput(tests[0].expected) ? 'AC' : 'WA';
    results[0] = { ...first, index: 1, input: tests[0].input, expected: tests[0].expected };
    let completed = 1,
      next = 1,
      compileError = null;
    $('judgeSummary').textContent = '已完成 1 / ' + tests.length + ' 组测试，正在并行执行剩余测试…';
    const runNext = async () => {
      while (true) {
        if (batchController.signal.aborted) throw new DOMException('已停止运行。', 'AbortError');
        if (compileError) return;
        const i = next++;
        if (i >= tests.length) return;
        $('judgeSummary').textContent =
          '已完成 ' + completed + ' / ' + tests.length + '，正在运行测试 ' + (i + 1) + '…';
        const r = await wandboxCompileRun(data.code, tests[i].input, data.language, batchController.signal);
        if (r.status === 'CE') {
          compileError = r;
          return;
        }
        if (r.status === 'OK')
          r.status = normalizeOutput(r.stdout) === normalizeOutput(tests[i].expected) ? 'AC' : 'WA';
        results[i] = { ...r, index: i + 1, input: tests[i].input, expected: tests[i].expected };
        completed++;
        $('judgeSummary').textContent = '已完成 ' + completed + ' / ' + tests.length + ' 组测试…';
      }
    };
    const concurrency = Math.min(3, Math.max(0, tests.length - 1));
    await Promise.all(Array.from({ length: concurrency }, () => runNext()));
    if (compileError)
      return {
        status: 'CE',
        message: '编译失败 · ' + (compileError.stderr || '请检查代码。'),
        stderr: compileError.stderr,
        results: [],
      };
    const passed = results.filter((x) => x.status === 'AC').length;
    return {
      status: passed === results.length ? 'AC' : 'FAILED',
      passed,
      total: results.length,
      results,
      elapsedMs: Math.round(performance.now() - started),
    };
  } catch (e) {
    batchController.abort();
    throw e;
  } finally {
    signal.removeEventListener('abort', abortBatch);
  }
}

function warmExecutionEngine() {
  if (active) return;
  if (language === 'py') {
    if (!worker) worker = new Worker(pythonWorkerUrl);
    if (worker.__atelierWarmupStarted) return;
    worker.__atelierWarmupStarted = true;
    worker.onmessage = ({ data: m }) => {
      if (m.type === 'loading') $('engine').textContent = '正在预热 Python 环境…';
      if (m.type === 'ready') engineLabel();
      if (m.type === 'error') {
        worker?.terminate();
        worker = null;
      }
    };
    worker.onerror = () => {
      worker?.terminate();
      worker = null;
    };
    worker.postMessage({ type: 'warmup' });
  } else {
    getWandboxCompilers().catch(() => {});
  }
}
function browserRun(data) {
  return new Promise((resolve, reject) => {
    rejectBrowser = reject;
    if (!worker) worker = new Worker(pythonWorkerUrl);
    const fail = (message) => {
      clearTimeout(timeoutId);
      worker?.terminate();
      worker = null;
      reject(Error(message));
    };
    timeoutId = setTimeout(() => fail('Python 环境加载超过 90 秒，请检查网络，或使用本机版。'), 90000);
    worker.onerror = (e) => fail('浏览器运行环境加载失败：' + e.message + '。请改用本机完整版。');
    worker.onmessage = ({ data: m }) => {
      if (m.type === 'loading') $('engine').textContent = '首次下载 Python 环境…';
      if (m.type === 'case') {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fail('程序运行超过 3 秒，已停止。请检查是否存在死循环。'), 3000);
        $(data.action === 'run' ? 'runStatus' : 'judgeSummary').textContent =
          '正在运行' + (data.action === 'submit' ? `测试 ${m.index + 1}…` : '…');
      }
      if (m.type === 'done') {
        clearTimeout(timeoutId);
        resolve(m.result);
        engineLabel();
      }
      if (m.type === 'error') fail('Python 环境错误：' + m.message + '。如果网络不可用，请使用本机版。');
    };
    worker.postMessage(data);
  });
}
$('stop').onclick = () => {
  worker?.terminate();
  worker = null;
  remoteAborter?.abort();
  aborter?.abort();
  rejectBrowser?.(Error('已停止运行。'));
  clearTimeout(timeoutId);
};
$('editor').addEventListener('focus', warmExecutionEngine);
$('editor').addEventListener('input', () => {
  remember();
  lineNumbers();
});
$('stdin').addEventListener('input', remember);
$('editor').addEventListener('click', lineNumbers);
$('editor').addEventListener('keyup', lineNumbers);
$('editor').addEventListener('scroll', () => {
  $('lines').scrollTop = $('editor').scrollTop;
});
$('editor').addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    let a = $('editor').selectionStart,
      b = $('editor').selectionEnd;
    $('editor').setRangeText('    ', a, b, 'end');
    remember();
    lineNumbers();
  } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    let a = $('editor').selectionStart,
      b = $('editor').selectionEnd,
      line = $('editor').value.slice(0, a).split('\n').at(-1),
      indent = line.match(/^\s*/)[0] + (/[{:][ \t]*$/.test(line) ? '    ' : '');
    $('editor').setRangeText('\n' + indent, a, b, 'end');
    remember();
    lineNumbers();
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !document.querySelector('dialog[open]')) {
    e.preventDefault();
    execute(e.shiftKey ? 'submit' : 'run');
  }
});
$('language').onchange = () => {
  remember();
  language = $('language').value;
  renderProblem();
  renderList();
  warmExecutionEngine();
};
$('profile').onchange = () => {
  remember();
  profile = $('profile').value;
  language = profile === 'beginner' ? 'c' : 'py';
  $('language').value = language;
  current = problems.find((p) => p.id === (profile === 'beginner' ? '12' : '01'));
  renderProblem();
  tab('statement');
  consoleTab('inputPanel');
  setView('read');
  $('search').value = '';
  renderList();
};
$('search').oninput = renderList;
document.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
document.querySelectorAll('[data-console]').forEach((b) => (b.onclick = () => consoleTab(b.dataset.console)));
$('guide').onclick = () => $('help').showModal();
$('closeHelp').onclick = () => $('help').close();
$('run').onclick = () => execute('run');
$('submit').onclick = () => execute('submit');
$('loadSample').onclick = () => loadSample();
$('reset').onclick = () => {
  if (confirm('重置当前题目、当前语言的代码？通过记录仍会保留。')) {
    $('editor').value = templates[language];
    remember();
    lineNumbers();
  }
};
$('exportCode').onclick = () => download(`practice_${current.id}.${language}`, $('editor').value);
$('importCode').onclick = () => $('codeFile').click();
$('codeFile').onchange = async (e) => {
  let f = e.target.files[0];
  if (!f) return;
  if (f.size > 100000) return toast('文件过大。');
  if ($('editor').value !== templates[language] && !confirm('用导入文件替换当前草稿？')) return;
  let ext = f.name.split('.').at(-1).toLowerCase();
  remember();
  if (['py', 'cpp', 'cc', 'c'].includes(ext)) {
    language = ext === 'cc' ? 'cpp' : ext;
    $('language').value = language;
    renderProblem();
    renderList();
  }
  $('editor').value = await f.text();
  remember();
  lineNumbers();
  e.target.value = '';
  toast('源文件已导入');
};
$('exportProgress').onclick = () => {
  remember();
  download(
    'Code_Atelier_progress.json',
    JSON.stringify({ version: 1, savedAt: new Date().toISOString(), state }, null, 2),
    'application/json',
  );
};
$('importProgress').onclick = () => $('progressFile').click();
$('progressFile').onchange = async (e) => {
  try {
    let f = e.target.files[0];
    if (!f) return;
    if (f.size > 10000000) throw Error('备份超过 10 MB');
    let data = JSON.parse(await f.text());
    if (data.version !== 1 || !data.state || typeof data.state !== 'object')
      throw Error('不是有效的练习进度备份');
    if (!confirm('导入并合并进度？相同题目和语言的草稿将使用备份内容。')) return;
    for (let [k, v] of Object.entries(data.state)) {
      if (
        !/^(self|beginner):\d{2}:(py|cpp|c)$/.test(k) ||
        !v ||
        typeof v.code !== 'string' ||
        typeof v.stdin !== 'string'
      )
        continue;
      state[k] = {
        code: v.code.slice(0, 100000),
        stdin: v.stdin.slice(0, 100000),
        passed: v.passed === true,
      };
      if (v.last && Number.isInteger(v.last.total))
        state[k].last = { passed: Number(v.last.passed) || 0, total: v.last.total, at: String(v.last.at) };
    }
    save();
    renderProblem();
    renderList();
    toast('进度已导入');
  } catch (e) {
    toast('无法导入：' + e.message);
  } finally {
    e.target.value = '';
  }
};

// On small screens, reuse the same sidebar in a modal so the current query,
// route and progress survive layout changes.
function setView(view) {
  const writing = view === 'write';
  document.querySelector('.workspace').classList.toggle('writing', writing);
  $('readTab').setAttribute('aria-pressed', String(!writing));
  $('writeTab').setAttribute('aria-pressed', String(writing));
  if (matchMedia('(max-width: 760px)').matches && document.querySelector('main').getBoundingClientRect().top < 0)
    document.querySelector('.compact-nav').scrollIntoView({block: 'start'});
}
$('readTab').onclick = () => setView('read');
$('writeTab').onclick = () => setView('write');
$('openList').onclick = () => {
  $('drawer').append($('sidebar'));
  $('drawer').showModal();
  revealSelection();
};
$('closeList').onclick = () => $('drawer').close();
$('drawer').addEventListener('close', () => document.querySelector('.workspace').prepend($('sidebar')));
$('drawer').addEventListener('click', (event) => {
  if (event.target === $('drawer')) $('drawer').close();
});
matchMedia('(min-width: 1101px)').addEventListener('change', (event) => {
  if (event.matches && $('drawer').open) $('drawer').close();
});

async function init() {
  if (typeof problems === 'undefined' || !problems.length) {
    $('problemList').textContent = '题库加载失败，请刷新页面。';
    return;
  }
  current = problems[0];
  restoreSelection();
  $('profile').value = profile;
  $('language').value = language;
  tab('statement');
  consoleTab('inputPanel');
  renderProblem();
  renderList();
  // The optional local runner is only hosted alongside a local copy.
  if (location.protocol === 'file:' || location.hostname.endsWith('.github.io')) return;
  try {
    const r = await fetch('/api/status');
    if (r.ok) {
      const s = await r.json();
      if (s.mode === 'local') {
        local = s;
        engineLabel();
      }
    }
  } catch {}
}
init();
