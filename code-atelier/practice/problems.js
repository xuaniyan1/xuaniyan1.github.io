const problems = [
  {
    "id": "01",
    "title": "字符串观察站",
    "topic": "字符串",
    "level": "起步",
    "source": "ds/2semster/datastructure/week/week2/replace.c",
    "description": "读入一整行文本，输出文本长度、其中英文字母的数量，以及将英文字母变为小写后的文本。输入只含 ASCII 可打印字符，可以是空行。",
    "inputFormat": "一行文本，长度 0～1000。行末换行不属于文本。",
    "outputFormat": "三行：长度；英文字母数量；小写文本。",
    "skills": {
      "py": [
        "input()",
        "len(s)",
        "遍历字符串",
        "s.lower()"
      ],
      "cpp": [
        "std::string",
        "getline(cin, s)",
        "s.size()",
        "字符遍历"
      ],
      "c": [
        "fgets",
        "strlen",
        "字符数组",
        "tolower"
      ]
    },
    "hint": "先保留原始文本。整行输入不能用只读取一个单词的方式。C 需要去掉 fgets 读到的换行。",
    "tests": [
      {
        "input": "Hello Py 2026!\n",
        "expected": "14\n7\nhello py 2026!\n",
        "sample": true
      },
      {
        "input": "\n",
        "expected": "0\n0\n\n",
        "sample": true
      },
      {
        "input": "  A B  \n",
        "expected": "7\n2\n  a b  \n",
        "sample": false
      },
      {
        "input": "123!?\n",
        "expected": "5\n0\n123!?\n",
        "sample": false
      }
    ],
    "adaptation": "原 replace.c 的前置语法练习，新设了字符统计需求。"
  },
  {
    "id": "02",
    "title": "数组筛选器",
    "topic": "数组与列表",
    "level": "起步",
    "source": "ds/2semster/datastructure/week/week5/link.c",
    "description": "读入 n 个整数，按原顺序保留其中的偶数。",
    "inputFormat": "第一行 n（0≤n≤1000），接下来是 n 个整数，整数可能跨多行。",
    "outputFormat": "第一行输出偶数个数；第二行输出保留的偶数，以空格分隔。没有偶数时第二行为空。",
    "skills": {
      "py": [
        "list",
        "int",
        "append",
        "split"
      ],
      "cpp": [
        "vector<int>",
        "push_back",
        "范围 for"
      ],
      "c": [
        "int 数组",
        "scanf",
        "计数下标"
      ]
    },
    "hint": "先练会“读入 → 遍历 → 添加结果 → 输出”。负偶数也满足 x % 2 == 0。",
    "tests": [
      {
        "input": "6\n3 2 -4 7 0 8\n",
        "expected": "4\n2 -4 0 8\n",
        "sample": true
      },
      {
        "input": "3\n1 3 5\n",
        "expected": "0\n\n",
        "sample": true
      },
      {
        "input": "0\n",
        "expected": "0\n\n",
        "sample": false
      },
      {
        "input": "4\n-8 -3 2 2\n",
        "expected": "3\n-8 2 2\n",
        "sample": false
      }
    ],
    "adaptation": "原 link.c 的前置练习，仅保留一组整数的读入、遍历和结果存储，暂不实现链表。"
  },
  {
    "id": "03",
    "title": "文本替换工具",
    "topic": "字符串",
    "level": "基础",
    "source": "ds/2semster/datastructure/week/week2/replace.c",
    "description": "将文本中所有出现的 old 替换成 new。大小写敏感，从左到右进行不重叠替换。",
    "inputFormat": "三行：old、new、text。old 非空；new 和 text 可以为空。每行长度≤1000，只含 ASCII 字符。",
    "outputFormat": "输出替换后的文本。",
    "skills": {
      "py": [
        "str.replace",
        "整行输入"
      ],
      "cpp": [
        "string::find",
        "string::replace",
        "string::npos"
      ],
      "c": [
        "strncmp",
        "strlen",
        "字符数组拼接"
      ]
    },
    "hint": "先让样例跑通，再检查替换后变长、变短和连续重复匹配。C++ 每次匹配后要正确推进位置，避免反复匹配替换进去的内容。",
    "tests": [
      {
        "input": "cat\ndog\ncat and cat\n",
        "expected": "dog and dog\n",
        "sample": true
      },
      {
        "input": "aa\nb\naaaaa\n",
        "expected": "bba\n",
        "sample": true
      },
      {
        "input": "x\n\nxxxz\n",
        "expected": "z\n",
        "sample": false
      },
      {
        "input": "Cat\ndog\ncat Cat CAT\n",
        "expected": "cat dog CAT\n",
        "sample": false
      }
    ],
    "adaptation": "原程序从文件读取，并忽略大小写匹配；此练习改为标准输入和大小写敏感匹配。"
  },
  {
    "id": "04",
    "title": "单词去重排序",
    "topic": "集合与排序",
    "level": "基础",
    "source": "ds/2semster/datastructure/week/week2/sort.c",
    "description": "读入 n 个小写英文单词，去除重复单词，再按字母顺序输出。",
    "inputFormat": "第一行 n（0≤n≤1000），随后 n 行，每行一个单词，长度 1～50。",
    "outputFormat": "第一行输出不同单词的个数，随后每行输出一个单词。",
    "skills": {
      "py": [
        "set",
        "sorted",
        "len"
      ],
      "cpp": [
        "set<string>",
        "vector",
        "sort / unique"
      ],
      "c": [
        "二维字符数组",
        "strcmp",
        "qsort"
      ]
    },
    "hint": "去重与排序是两个需求。Python 的 set 不提供本题要求的字母顺序，需要另行排序。",
    "tests": [
      {
        "input": "5\npear\napple\npear\ncat\napple\n",
        "expected": "3\napple\ncat\npear\n",
        "sample": true
      },
      {
        "input": "0\n",
        "expected": "0\n",
        "sample": true
      },
      {
        "input": "4\nz\na\na\nb\n",
        "expected": "3\na\nb\nz\n",
        "sample": false
      }
    ],
    "adaptation": "原 sort.c 涉及字符串对去重和重名编号；此练习先简化为单个单词的去重排序。"
  },
  {
    "id": "05",
    "title": "文章词频统计",
    "topic": "字典与映射",
    "level": "基础",
    "source": "ds/2semster/datastructure/week/week9/word.c",
    "description": "读入整篇英文文本，连续的英文字母 A–Z / a–z 构成一个单词。忽略大小写，统计每个单词出现次数。其他字符均为分隔符。",
    "inputFormat": "多行文本，读到输入结束。总长度≤10000。",
    "outputFormat": "按单词字母顺序输出，每行“单词 次数”。没有单词时不输出任何内容。",
    "skills": {
      "py": [
        "dict",
        "dict.get",
        "sorted",
        "字符串扫描"
      ],
      "cpp": [
        "map<string,int>",
        "operator[]",
        "范围 for"
      ],
      "c": [
        "struct",
        "strcmp",
        "查找与计数"
      ]
    },
    "hint": "先写一个函数，把文本拆成小写单词；再计数；最后排序输出。先用普通 dict 熟悉读写，再尝试 Counter。",
    "tests": [
      {
        "input": "Apple, banana! APPLE.\nCat banana.\n",
        "expected": "apple 2\nbanana 2\ncat 1\n",
        "sample": true
      },
      {
        "input": "One-two TWO 123 one\n",
        "expected": "one 2\ntwo 2\n",
        "sample": true
      },
      {
        "input": "123 !!!\n",
        "expected": "",
        "sample": false
      },
      {
        "input": "a\nA a\n",
        "expected": "a 3\n",
        "sample": false
      }
    ],
    "adaptation": "保留原 word.c 的分词、忽略大小写、计数和字母序输出；去掉额外的树根路径输出，数据结构自由选择。"
  },
  {
    "id": "06",
    "title": "迷你图书管理",
    "topic": "记录与排序",
    "level": "进阶",
    "source": "ds/2semster/datastructure/week/week2/books.c",
    "description": "管理图书记录，每条记录含书名 title 和作者 author。支持 ADD title author、SEARCH key、REMOVE key、LIST。SEARCH 按书名包含 key 筛选；REMOVE 删除所有匹配书名。书名不重复，匹配大小写敏感。",
    "inputFormat": "第一行 n（0≤n≤100），随后 n 行 title author；接着一行 q（1≤q≤100），随后 q 行命令。字段仅含字母数字下划线，不含空格。",
    "outputFormat": "SEARCH 和 LIST：先输出匹配数量，再按书名字母顺序逐行输出“title author”。ADD 和 REMOVE 不输出。",
    "skills": {
      "py": [
        "list[dict] 或 list[tuple]",
        "过滤",
        "sort(key=...)",
        "函数"
      ],
      "cpp": [
        "struct Book",
        "vector<Book>",
        "sort 比较函数",
        "erase"
      ],
      "c": [
        "struct 数组",
        "strstr",
        "记录移动",
        "qsort"
      ]
    },
    "hint": "先支持 LIST，再加 ADD，然后 SEARCH 和 REMOVE。删除多个元素时，不要一边递增下标一边直接跳过移动后的元素。",
    "tests": [
      {
        "input": "2\nPython Liu\nCPP Wang\n4\nLIST\nSEARCH Py\nREMOVE Py\nLIST\n",
        "expected": "2\nCPP Wang\nPython Liu\n1\nPython Liu\n1\nCPP Wang\n",
        "sample": true
      },
      {
        "input": "0\n3\nLIST\nADD C Li\nSEARCH C\n",
        "expected": "0\n1\nC Li\n",
        "sample": true
      },
      {
        "input": "2\nabc A\nxabc B\n2\nREMOVE abc\nLIST\n",
        "expected": "0\n",
        "sample": false
      }
    ],
    "adaptation": "原 books.c 含四个字段和文件读写；本版用两个字段和标准输入，命令协议为新设计。"
  },
  {
    "id": "07",
    "title": "栈操作控制台",
    "topic": "栈",
    "level": "基础",
    "source": "ds/2semster/datastructure/week/week6/stacklearn/linkstack.c",
    "description": "实现整数栈。支持 PUSH x（添加）、POP（取出并输出）、TOP（查看并输出）、SIZE（输出元素个数）。空时取出或查看输出 EMPTY。",
    "inputFormat": "第一行 q（1≤q≤1000），接下来 q 行命令。",
    "outputFormat": "PUSH 不输出；其他命令每次输出一行。",
    "skills": {
      "py": [
        "list.append / pop",
        "判空",
        "len"
      ],
      "cpp": [
        "stack<int>",
        "push / pop",
        "top / empty"
      ],
      "c": [
        "数组与下标",
        "函数",
        "空结构判断"
      ]
    },
    "hint": "C++ 的 pop() 删除元素但不返回元素，先读取再删除。Python 的 pop() / popleft() 会返回被移除的元素。",
    "tests": [
      {
        "input": "8\nPUSH 10\nPUSH 20\nTOP\nPOP\nSIZE\nPOP\nPOP\nSIZE\n",
        "expected": "20\n20\n1\n10\nEMPTY\n0\n",
        "sample": true
      },
      {
        "input": "3\nTOP\nPOP\nSIZE\n",
        "expected": "EMPTY\nEMPTY\n0\n",
        "sample": true
      },
      {
        "input": "4\nPUSH -3\nPOP\nPUSH 9\nTOP\n",
        "expected": "-3\n9\n",
        "sample": false
      }
    ],
    "adaptation": "从原数据结构接口改编出命令式练习；不是原银行业务题的复原。"
  },
  {
    "id": "08",
    "title": "排队叫号机",
    "topic": "队列",
    "level": "基础",
    "source": "ds/2semster/datastructure/week/week8/homework/bank.c",
    "description": "实现整数队列。支持 ENQUEUE x（添加）、DEQUEUE（取出并输出）、FRONT（查看并输出）、SIZE（输出元素个数）。空时取出或查看输出 EMPTY。",
    "inputFormat": "第一行 q（1≤q≤1000），接下来 q 行命令。",
    "outputFormat": "ENQUEUE 不输出；其他命令每次输出一行。",
    "skills": {
      "py": [
        "collections.deque / popleft",
        "判空",
        "len"
      ],
      "cpp": [
        "queue<int>",
        "push / pop",
        "front / empty"
      ],
      "c": [
        "数组与下标",
        "函数",
        "空结构判断"
      ]
    },
    "hint": "C++ 的 pop() 删除元素但不返回元素，先读取再删除。Python 的 pop() / popleft() 会返回被移除的元素。",
    "tests": [
      {
        "input": "8\nENQUEUE 10\nENQUEUE 20\nFRONT\nDEQUEUE\nSIZE\nDEQUEUE\nDEQUEUE\nSIZE\n",
        "expected": "10\n10\n1\n20\nEMPTY\n0\n",
        "sample": true
      },
      {
        "input": "3\nFRONT\nDEQUEUE\nSIZE\n",
        "expected": "EMPTY\nEMPTY\n0\n",
        "sample": true
      },
      {
        "input": "4\nENQUEUE -3\nDEQUEUE\nENQUEUE 9\nFRONT\n",
        "expected": "-3\n9\n",
        "sample": false
      }
    ],
    "adaptation": "从原数据结构接口改编出命令式练习；不是原银行业务题的复原。"
  },
  {
    "id": "09",
    "title": "括号检查器",
    "topic": "栈",
    "level": "基础",
    "source": "ds/2semster/datastructure/review.c/match.c",
    "description": "判断仅由 ()[]{} 构成的字符串是否正确匹配。空字符串也正确匹配。",
    "inputFormat": "一行括号字符串，长度≤10000。",
    "outputFormat": "匹配输出 YES，否则输出 NO。",
    "skills": {
      "py": [
        "列表作栈",
        "字典匹配表"
      ],
      "cpp": [
        "stack<char>",
        "switch / map"
      ],
      "c": [
        "字符数组栈",
        "top 下标"
      ]
    },
    "hint": "遇到左括号入栈，遇到右括号检查栈顶。全部处理结束后还要检查栈是否为空。",
    "tests": [
      {
        "input": "([]{})\n",
        "expected": "YES\n",
        "sample": true
      },
      {
        "input": "([)]\n",
        "expected": "NO\n",
        "sample": true
      },
      {
        "input": "\n",
        "expected": "YES\n",
        "sample": false
      },
      {
        "input": "((\n",
        "expected": "NO\n",
        "sample": false
      },
      {
        "input": "]\n",
        "expected": "NO\n",
        "sample": false
      }
    ],
    "adaptation": "从原 match.c 的括号检查主题改编，限定输入仅含三类括号，输出协议重新规定。"
  },
  {
    "id": "10",
    "title": "迷宫最少步数",
    "topic": "二维容器与搜索",
    "level": "进阶",
    "source": "ds/2semster/datastructure/review.c/maze.c",
    "description": "0 表示可通行，1 表示墙。从左上角走到右下角，每步可以向上下左右移动一格。求最少步数。",
    "inputFormat": "第一行 n（1≤n≤30），随后 n 行，每行 n 个 0 或 1。",
    "outputFormat": "输出最少移动步数，不可达输出 -1。起终点相同且可通行时输出 0。",
    "skills": {
      "py": [
        "二维列表",
        "deque",
        "元组",
        "visited"
      ],
      "cpp": [
        "vector<vector<int>>",
        "queue",
        "pair"
      ],
      "c": [
        "二维数组",
        "坐标队列",
        "访问标记"
      ]
    },
    "hint": "这里求最短路，适合 BFS。Python 创建二维数组时避免 [[0]*n]*n：多行可能引用同一个列表。",
    "tests": [
      {
        "input": "3\n0 0 1\n1 0 0\n1 1 0\n",
        "expected": "4\n",
        "sample": true
      },
      {
        "input": "2\n0 1\n1 0\n",
        "expected": "-1\n",
        "sample": true
      },
      {
        "input": "1\n0\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "1\n1\n",
        "expected": "-1\n",
        "sample": false
      }
    ],
    "adaptation": "原 maze.c 用栈回溯输出一条路径；此版改为求最少步数，这是新增的 BFS 练习。"
  },
  {
    "id": "11",
    "title": "站点最短距离",
    "topic": "图与优先队列",
    "level": "挑战",
    "source": "ds/2semster/cur/final/ultimate/dijkstra.c",
    "description": "n 个站点编号 1～n，m 条无向路线，每条路线有非负整数长度。给出起点和终点，计算最短距离。允许重边。",
    "inputFormat": "第一行 n m（1≤n≤100，0≤m≤1000）；随后 m 行 u v w（0≤w≤10000）；最后一行 s t。",
    "outputFormat": "最短距离；不可达输出 -1。",
    "skills": {
      "py": [
        "邻接表",
        "heapq",
        "float(\"inf\")"
      ],
      "cpp": [
        "vector",
        "priority_queue",
        "pair"
      ],
      "c": [
        "邻接矩阵",
        "距离数组",
        "Dijkstra"
      ]
    },
    "hint": "先处理不可达与起终点相同的情况。若用邻接矩阵，重边取最小权重，且不能用 0 表示没有边。",
    "tests": [
      {
        "input": "4 4\n1 2 3\n2 4 2\n1 3 1\n3 4 8\n1 4\n",
        "expected": "5\n",
        "sample": true
      },
      {
        "input": "3 1\n1 2 0\n1 3\n",
        "expected": "-1\n",
        "sample": true
      },
      {
        "input": "1 0\n1 1\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "2 2\n1 2 9\n1 2 2\n1 2\n",
        "expected": "2\n",
        "sample": false
      }
    ],
    "adaptation": "原 dijkstra.c 读取地铁站文件并输出换乘信息；此版改为编号站点和带权最短距离。"
  },
  {
    "id": "12",
    "title": "循环热身：成绩统计",
    "topic": "循环",
    "level": "起步",
    "source": "ds/2semster/datastructure/week/week9/bank.c",
    "description": "读入 n 个成绩，统计及格人数（成绩≥60），并求最高分。",
    "inputFormat": "第一行 n（1≤n≤1000），随后 n 个 0～100 的整数，可能跨多行。",
    "outputFormat": "第一行及格人数，第二行最高分。",
    "skills": {
      "py": [
        "int",
        "range",
        "if",
        "max"
      ],
      "cpp": [
        "cin / cout",
        "for",
        "if"
      ],
      "c": [
        "scanf / printf",
        "for",
        "if"
      ]
    },
    "hint": "这题可以边读边处理，不必先把所有成绩存起来。适合刚学完循环的 C 学习者。",
    "tests": [
      {
        "input": "5\n59 60 90 100 0\n",
        "expected": "3\n100\n",
        "sample": true
      },
      {
        "input": "1\n0\n",
        "expected": "0\n0\n",
        "sample": true
      },
      {
        "input": "4\n60 60\n60 60\n",
        "expected": "4\n60\n",
        "sample": false
      }
    ],
    "adaptation": "根据原银行题的循环与条件处理操作另设的前置热身题，与银行业务逻辑无关。"
  },
  {
    "id": "13",
    "title": "链表 01 · 单链表综合操作",
    "topic": "链表",
    "level": "基础综合",
    "source": "ds/2semster/datastructure/week/week5/link.c；ds/2semster/datastructure/week/week5/reverse.c",
    "description": "维护一条整数单链表，必须使用链表节点保存数据，不能用数组代替主要链表结构。实现创建、按位置插入、按位置删除、查找、修改、原地逆置和打印。允许重复值、负值和空链表。位置从 1 开始；插入位置 len+1 表示尾插。非法位置输出 ERROR，链表状态保持不变。删除时输出被删值；查找输出第一次出现的位置，未找到输出 0；空链表打印 EMPTY。",
    "inputFormat": "第一行 n（0≤n≤2000）；若 n>0，下一行 n 个整数。接着输入 q（0≤q≤2000），随后 q 行操作：I pos x（在第 pos 个节点前插入）；D pos（删除第 pos 个节点）；S x（查找）；U pos x（修改）；R（原地逆置）；P（打印）。",
    "outputFormat": "仅对 D、S、P 和非法 I/D/U 操作逐行输出。P 输出空格分隔的链表；空链表输出 EMPTY。其他操作不输出。",
    "skills": {
      "py": [
        "Node 类与对象",
        "next 引用",
        "while 遍历",
        "None 边界",
        "函数封装"
      ],
      "cpp": [
        "struct Node",
        "Node* 指针",
        "new / delete",
        "while 遍历",
        "Node*& 修改头指针"
      ],
      "c": [
        "struct Node",
        "malloc / free",
        "Node* 与 Node**",
        "指针修改顺序",
        "空指针边界"
      ]
    },
    "hint": "建议先决定是否使用头结点。把 insert、erase、update、search、reverse、printList 拆成独立函数。若不带头结点，头插和删除首节点可能改变 head，需通过 Node **head 或返回新头指针处理。逆置必须使用 pre、cur、next 三指针原地修改链接。",
    "adaptation": "把你原来 link.c 的链表查重/节点前移思路与 reverse.c 的三指针逆置整合为完整的链表操作系统，新增按位置插删、修改、查找、非法操作和系统化边界测试。",
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n9\nP\nI 1 9\nI 4 8\nD 3\nS 3\nR\nP\nD 6\nP\n",
        "expected": "1 2 3 4 5\n2\n4\n5 4 3 8 1 9\n9\n5 4 3 8 1\n",
        "sample": true
      },
      {
        "input": "0\n9\nP\nD 1\nI 1 7\nP\nD 1\nP\nS 7\nI 2 3\nP\n",
        "expected": "EMPTY\nERROR\n7\n7\nEMPTY\n0\nERROR\nEMPTY\n",
        "sample": false
      },
      {
        "input": "1\n42\n11\nP\nI 2 99\nP\nI 1 10\nP\nD 2\nP\nR\nP\nD 1\nP\n",
        "expected": "42\n42 99\n10 42 99\n42\n10 99\n99 10\n99\n10\n",
        "sample": false
      },
      {
        "input": "6\n3 3 4 3 5 3\n8\nS 3\nS 8\nR\nS 3\nI 5 3\nP\nD 1\nP\n",
        "expected": "1\n0\n1\n3 5 3 4 3 3 3\n3\n5 3 4 3 3 3\n",
        "sample": false
      },
      {
        "input": "3\n10 20 30\n10\nI 0 4\nI 5 8\nD 0\nD 4\nP\nI 4 40\nP\nD 1\nD 3\nP\n",
        "expected": "ERROR\nERROR\nERROR\nERROR\n10 20 30\n10 20 30 40\n10\n40\n20 30\n",
        "sample": false
      },
      {
        "input": "4\n4 5 6 7\n8\nR\nR\nP\nR\nP\nI 5 8\nR\nP\n",
        "expected": "4 5 6 7\n7 6 5 4\n8 4 5 6 7\n",
        "sample": false
      },
      {
        "input": "4\n1 2 3 4\n9\nU 1 99\nP\nU 4 -1\nP\nU 0 7\nU 5 3\nS 99\nR\nP\n",
        "expected": "99 2 3 4\n99 2 3 -1\nERROR\nERROR\n1\n-1 3 2 99\n",
        "sample": false
      },
      {
        "input": "27\n-66 76 -30 44 96 -28 95 -99 42 41 -56 33 83 -19 81 -49 -86 34 22 100 87 39 -85 6 91 -56 -94\n60\nS 7\nD 18\nD 20\nD 6\nU 19 -44\nD 4\nP\nS -3\nP\nS 29\nD 26\nD 32\nS 13\nD 25\nD -1\nD 18\nI 7 328\nI 25 324\nR\nP\nU 19 -91\nI 32 339\nP\nD 13\nR\nU 4 395\nD -2\nD 13\nP\nD 14\nP\nI 20 112\nI 13 -360\nS 6\nI 31 455\nU 19 -204\nI 10 3\nD 24\nP\nS 11\nP\nD 12\nR\nI 8 216\nP\nU 32 -462\nD 11\nD 17\nS 16\nS 11\nD 33\nI 11 -444\nU -1 402\nD 7\nI 23 398\nI -3 -155\nI 9 338\nU 12 200\nI 32 -467\nI 18 135\n",
        "expected": "0\n34\n87\n-28\n44\n-66 76 -30 96 95 -99 42 41 -56 33 83 -19 81 -49 -86 22 100 -44 -85 6 91 -56 -94\n0\n-66 76 -30 96 95 -99 42 41 -56 33 83 -19 81 -49 -86 22 100 -44 -85 6 91 -56 -94\n0\nERROR\nERROR\n0\nERROR\nERROR\n-44\nERROR\n-94 -56 91 6 -85 100 22 -86 -49 81 -19 83 33 -56 41 42 328 -99 95 96 -30 76 -66\nERROR\n-94 -56 91 6 -85 100 22 -86 -49 81 -19 83 33 -56 41 42 328 -99 -91 96 -30 76 -66\n33\nERROR\n81\n-66 76 -30 395 -91 -99 328 42 41 -56 83 -19 -49 -86 22 100 -85 6 91 -56 -94\n-86\n-66 76 -30 395 -91 -99 328 42 41 -56 83 -19 -49 22 100 -85 6 91 -56 -94\n18\nERROR\nERROR\n-66 76 -30 395 -91 -99 328 42 41 3 -56 83 -19 -360 -49 22 100 -85 6 -204 -56 112 -94\n0\n-66 76 -30 395 -91 -99 328 42 41 3 -56 83 -19 -360 -49 22 100 -85 6 -204 -56 112 -94\n83\n-94 112 -56 -204 6 -85 100 216 22 -49 -360 -19 -56 3 41 42 328 -99 -91 395 -30 76 -66\nERROR\n-360\n-99\n0\n0\nERROR\nERROR\n100\nERROR\nERROR\nERROR\n",
        "sample": false
      },
      {
        "input": "24\n-32 40 -73 -77 9 -6 -74 -49 4 65 30 61 -92 13 -39 53 -31 73 7 -73 -88 67 -43 -81\n60\nU 0 -364\nU 7 166\nI 14 60\nI 32 155\nI 12 240\nD 7\nU 12 -148\nS -10\nR\nS -4\nU 17 -401\nU 2 -346\nI 30 -89\nS -15\nU 26 -62\nR\nD 30\nS 26\nI 29 -195\nD -1\nD 20\nS 12\nI 16 -126\nP\nD 5\nS 0\nD 25\nP\nU 25 -252\nD 10\nI 12 93\nS -6\nP\nD 14\nR\nS -11\nS 20\nP\nS 1\nS 9\nS 0\nS -25\nI 3 100\nD 13\nI 23 247\nS -12\nP\nI 4 373\nD 2\nI 27 -112\nR\nI 4 -213\nI 18 449\nD 11\nD 19\nI -3 -77\nI 23 405\nI 13 268\nD 30\nP\n",
        "expected": "ERROR\nERROR\n166\n0\n0\nERROR\n0\nERROR\nERROR\n0\nERROR\nERROR\n7\n0\n-32 40 -73 -77 9 -6 -49 4 -401 30 240 -148 -92 60 13 -126 -39 53 -31 73 -73 -88 67 -346 -81\n9\n0\nERROR\n-32 40 -73 -77 -6 -49 4 -401 30 240 -148 -92 60 13 -126 -39 53 -31 73 -73 -88 67 -346 -81\nERROR\n240\n5\n-32 40 -73 -77 -6 -49 4 -401 30 -148 -92 93 60 13 -126 -39 53 -31 73 -73 -88 67 -346 -81\n13\n0\n0\n-81 -346 67 -88 -73 73 -31 53 -39 -126 60 93 -92 -148 30 -401 4 -49 -6 -77 -73 40 -32\n0\n0\n0\n0\n93\n0\n-81 -346 100 67 -88 -73 73 -31 53 -39 -126 60 -92 -148 30 -401 4 -49 -6 -77 -73 40 247 -32\n-346\nERROR\n30\n73\nERROR\nERROR\n-32 247 40 -213 -73 -77 -6 -49 4 -401 -148 -92 268 60 -126 -39 53 449 -31 -73 -88 67 373 405 100 -81\n",
        "sample": false
      },
      {
        "input": "4\n-82 -42 -100 -2\n60\nI 3 496\nI 9 198\nD 0\nP\nI 5 -45\nI 10 422\nD 6\nP\nS 20\nR\nD 5\nP\nD 11\nD 1\nU 7 428\nI 2 -360\nD 9\nU 8 195\nI 1 483\nP\nR\nS -23\nP\nI -2 -29\nI -3 198\nP\nR\nP\nR\nD 7\nS -29\nU 1 327\nI -1 -54\nD -1\nI 9 371\nP\nD 0\nI -3 -497\nP\nI 12 471\nI 9 -221\nD -3\nS -25\nS -10\nP\nR\nS 8\nD 5\nI -3 380\nI 11 -486\nD -2\nD 0\nS -25\nP\nS 2\nD 11\nP\nS -14\nD 8\nR\n",
        "expected": "ERROR\nERROR\n-82 -42 496 -100 -2\nERROR\n-2\n-82 -42 496 -100 -45\n0\n-82\n-45 -100 496 -42\nERROR\n-45\nERROR\nERROR\nERROR\n483 -100 -360 496 -42\n0\n-42 496 -360 -100 483\nERROR\nERROR\n-42 496 -360 -100 483\n483 -100 -360 496 -42\nERROR\n0\nERROR\nERROR\nERROR\n327 496 -360 -100 483\nERROR\nERROR\n327 496 -360 -100 483\nERROR\nERROR\nERROR\n0\n0\n327 496 -360 -100 483\n0\n327\nERROR\nERROR\nERROR\nERROR\n0\n483 -100 -360 496\n0\nERROR\n483 -100 -360 496\n0\nERROR\n",
        "sample": false
      }
    ]
  },
  {
    "id": "14",
    "title": "链表 02 · 多项式去零与归并",
    "topic": "链表",
    "level": "基础综合",
    "source": "ds/2semster/datastructure/week/week4/homework.c/multi1.c（Add_node 思路）",
    "description": "用单链表表示稀疏多项式，每个节点保存系数 coef 和指数 exp。输入项可能乱序、重复，系数也可能为 0。请按指数降序建立规范链表，合并相同指数的同类项；合并后系数为 0 的节点必须从链表摘除并释放，最终链表中不得保留零系数项。",
    "inputFormat": "第一行 n（0≤n≤2000）；随后 n 行，每行 coef exp，其中 -100000≤coef≤100000，0≤exp≤100000。建议系数累加使用 long long。",
    "outputFormat": "第一行输出最终非零项数 k；随后 k 行按指数严格递减输出 coef exp。若结果为零多项式，只输出 0。",
    "skills": {
      "py": [
        "Node 类",
        "有序链表插入",
        "同类项合并",
        "删除节点",
        "整数与指数"
      ],
      "cpp": [
        "struct Term",
        "有序插入",
        "long long",
        "节点删除与 delete"
      ],
      "c": [
        "typedef struct Term",
        "Node **head",
        "有序插入",
        "合并系数",
        "摘链并 free"
      ]
    },
    "hint": "核心是设计 addTerm(head, coef, exp)：找到第一个指数不大于 exp 的节点；指数相等则合并，否则插入到正确位置。若合并后系数为 0，必须用前驱摘链并释放节点；新系数本来就是 0 的项可直接忽略。",
    "adaptation": "根据原 multi1.c 中 Add_node 的有序插入与同类项合并思路重新设计。补充输入乱序、重复指数、系数抵消和全零多项式等情况。",
    "tests": [
      {
        "input": "8\n3 4\n-3 4\n5 0\n0 100\n2 2\n-5 0\n7 1\n-2 2\n",
        "expected": "1\n7 1\n",
        "sample": true
      },
      {
        "input": "0\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "3\n0 0\n0 12\n0 99\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "4\n7 2\n4 0\n-7 2\n-4 0\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "10\n-3 1\n2 5\n5 1\n10 0\n-4 3\n0 1\n-2 5\n8 3\n-10 0\n-2 1\n",
        "expected": "1\n4 3\n",
        "sample": false
      },
      {
        "input": "1\n99 0\n",
        "expected": "1\n99 0\n",
        "sample": false
      },
      {
        "input": "12\n52 31\n183 21\n423 17\n-370 37\n-14 12\n224 27\n-443 21\n-251 10\n-599 31\n140 32\n-52 31\n-183 21\n",
        "expected": "8\n-370 37\n140 32\n-599 31\n224 27\n-443 21\n423 17\n-14 12\n-251 10\n",
        "sample": false
      },
      {
        "input": "52\n112 224\n976 976\n805 852\n861 335\n-903 841\n68 294\n639 494\n-250 469\n865 77\n71 586\n545 172\n-202 396\n599 452\n51 520\n-622 175\n-800 521\n-23 584\n660 691\n-374 123\n719 642\n153 106\n-3 780\n99 775\n854 549\n-875 561\n-362 929\n981 12\n549 400\n-291 54\n740 712\n452 281\n945 536\n295 412\n341 363\n-311 221\n243 685\n-13 214\n-679 760\n520 984\n19 614\n-960 910\n-683 10\n-716 819\n273 314\n861 509\n-226 918\n-445 175\n821 13\n191 449\n-968 636\n-112 224\n-976 976\n",
        "expected": "47\n520 984\n-362 929\n-226 918\n-960 910\n805 852\n-903 841\n-716 819\n-3 780\n99 775\n-679 760\n740 712\n660 691\n243 685\n719 642\n-968 636\n19 614\n71 586\n-23 584\n-875 561\n854 549\n945 536\n-800 521\n51 520\n861 509\n639 494\n-250 469\n599 452\n191 449\n295 412\n549 400\n-202 396\n341 363\n861 335\n273 314\n68 294\n452 281\n-311 221\n-13 214\n-1067 175\n545 172\n-374 123\n153 106\n865 77\n-291 54\n821 13\n981 12\n-683 10\n",
        "sample": false
      },
      {
        "input": "52\n91 601\n727 927\n490 307\n-486 378\n650 869\n453 317\n-40 321\n-980 927\n-660 135\n85 654\n-184 915\n-443 42\n374 623\n151 821\n631 694\n944 349\n292 754\n-473 374\n947 646\n-580 121\n-967 739\n463 837\n-729 643\n332 826\n660 355\n-368 930\n819 879\n372 733\n-467 721\n18 751\n-67 124\n102 422\n-380 481\n-341 816\n-693 772\n-487 963\n-720 668\n984 28\n716 519\n-28 487\n-203 813\n-584 459\n14 362\n-418 594\n-677 737\n-31 727\n427 283\n-462 145\n266 545\n-377 990\n-91 601\n-727 927\n",
        "expected": "48\n-377 990\n-487 963\n-368 930\n-980 927\n-184 915\n819 879\n650 869\n463 837\n332 826\n151 821\n-341 816\n-203 813\n-693 772\n292 754\n18 751\n-967 739\n-677 737\n372 733\n-31 727\n-467 721\n631 694\n-720 668\n85 654\n947 646\n-729 643\n374 623\n-418 594\n266 545\n716 519\n-28 487\n-380 481\n-584 459\n102 422\n-486 378\n-473 374\n14 362\n660 355\n944 349\n-40 321\n453 317\n490 307\n427 283\n-462 145\n-660 135\n-67 124\n-580 121\n-443 42\n984 28\n",
        "sample": false
      }
    ]
  },
  {
    "id": "15",
    "title": "链表 03 · 链表多项式乘法",
    "topic": "链表",
    "level": "进阶",
    "source": "ds/2semster/datastructure/week/week4/homework.c/multi1.c",
    "description": "给定两个稀疏多项式 A(x) 和 B(x)，使用链表表示并计算 C(x)=A(x)×B(x)。输入项可能乱序、重复或为零。结果必须合并同类项、删除所有零系数节点，并按指数降序输出。要求实际使用链表保存结果，不能仅用数组按指数下标存储结果。",
    "inputFormat": "第一行 n m（0≤n,m≤100），分别表示 A、B 的输入项数。接下来 n 行为 A 的 coef exp，再接下来 m 行为 B 的 coef exp。-100≤coef≤100，0≤exp≤1000。",
    "outputFormat": "格式与多项式归并题相同：第一行非零项数 k，之后 k 行 coef exp，指数严格递减；零多项式只输出 0。",
    "skills": {
      "py": [
        "双重遍历",
        "Node 类",
        "有序合并",
        "函数复用",
        "零项删除"
      ],
      "cpp": [
        "双重循环",
        "链表节点",
        "long long",
        "addTerm 函数",
        "delete"
      ],
      "c": [
        "双重循环",
        "malloc / free",
        "long long",
        "addTerm(Node **head)",
        "同类项归并"
      ]
    },
    "hint": "先把两个输入多项式分别规范化，再双重遍历 A、B：系数相乘、指数相加，将乘积项交给题 14 的 addTerm。不要直接输出每一对乘积，因为不同来源可能产生相同指数。",
    "adaptation": "以原 multi1.c 的“两个多项式两两相乘 + Add_node 合并”作为来源，补齐两个多项式输入、输入乱序、重复指数、零项删除、系数抵消和内存释放。",
    "tests": [
      {
        "input": "3 2\n2 2\n-1 1\n3 0\n1 1\n1 0\n",
        "expected": "4\n2 3\n1 2\n2 1\n3 0\n",
        "sample": true
      },
      {
        "input": "2 0\n1 2\n-3 0\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "3 2\n5 3\n-5 3\n0 20\n2 1\n1 0\n",
        "expected": "0\n",
        "sample": false
      },
      {
        "input": "2 2\n1 1\n-1 0\n1 1\n1 0\n",
        "expected": "2\n1 2\n-1 0\n",
        "sample": false
      },
      {
        "input": "3 2\n2 5\n-2 3\n2 5\n3 0\n-1 2\n",
        "expected": "3\n-4 7\n14 5\n-6 3\n",
        "sample": false
      },
      {
        "input": "4 3\n2 1\n1 0\n3 1\n-4 0\n1 1\n-1 1\n3 0\n",
        "expected": "2\n15 1\n-9 0\n",
        "sample": false
      },
      {
        "input": "14 19\n70 5\n69 18\n-64 17\n-60 16\n-31 7\n12 19\n-43 4\n65 6\n55 4\n-53 11\n19 8\n61 11\n-67 12\n77 15\n-73 19\n-53 13\n60 8\n71 5\n-8 5\n-77 5\n-60 8\n65 1\n62 1\n-46 2\n-6 5\n62 2\n-43 13\n-8 11\n22 2\n-17 18\n28 13\n-35 11\n-50 3\n",
        "expected": "34\n-876 38\n-5241 37\n3499 36\n5468 35\n-4601 34\n-1309 33\n-816 32\n199 31\n4391 30\n977 29\n-2484 28\n1193 27\n-1371 26\n338 25\n-6999 24\n-565 23\n132 22\n-3086 21\n7914 20\n4094 19\n-17685 18\n-6965 17\n6609 16\n2834 15\n-2946 14\n-8585 13\n1636 12\n-2250 11\n872 10\n-2255 9\n-4967 8\n10315 7\n9346 6\n1524 5\n",
        "sample": false
      },
      {
        "input": "20 18\n16 4\n-55 6\n-38 12\n9 5\n-29 0\n-40 20\n41 16\n-35 10\n26 9\n-9 4\n19 3\n43 4\n61 5\n-56 4\n-34 0\n77 15\n31 13\n78 19\n23 18\n12 19\n-40 0\n70 5\n-30 17\n-32 16\n4 15\n76 1\n-46 7\n30 17\n-15 10\n-37 19\n-76 8\n-18 12\n-5 10\n25 2\n-1 8\n48 12\n-17 20\n76 10\n",
        "expected": "41\n680 40\n-50 39\n-3721 38\n-851 37\n583 36\n-5866 35\n-3225 34\n-435 33\n-3013 32\n1806 31\n-647 30\n4901 29\n5976 28\n-2932 27\n-1560 26\n1257 25\n-381 24\n-4570 23\n-6663 22\n-1987 21\n15488 20\n3051 19\n3396 18\n4089 17\n1772 16\n-517 15\n7125 14\n-5924 13\n-4003 12\n-7047 11\n3874 10\n-1460 9\n4806 8\n468 7\n7370 6\n-7191 5\n1684 4\n-760 3\n-1575 2\n-4788 1\n2520 0\n",
        "sample": false
      },
      {
        "input": "13 19\n-4 5\n-72 2\n8 17\n37 15\n11 7\n-20 20\n63 8\n-4 15\n-27 0\n25 2\n17 19\n-72 19\n-65 16\n41 8\n80 18\n-19 11\n56 11\n67 14\n-65 11\n26 2\n-28 5\n44 1\n-52 5\n44 10\n-44 19\n-16 1\n26 18\n80 18\n-57 0\n47 16\n31 15\n28 15\n",
        "expected": "40\n880 39\n-1300 38\n-10230 37\n-1292 36\n583 35\n-18127 34\n2829 33\n-2583 32\n-1188 31\n-1748 30\n-209 29\n-1044 28\n-2855 27\n7450 26\n5426 25\n4872 24\n4843 23\n3710 22\n5827 21\n-12018 20\n2499 19\n-6233 18\n-3707 17\n2906 16\n-3199 15\n-1809 14\n-3888 13\n-2948 12\n756 11\n-1157 10\n2050 9\n-4390 8\n3029 7\n-112 6\n2388 5\n-1222 4\n-1316 3\n1977 2\n-756 1\n1539 0\n",
        "sample": false
      },
      {
        "input": "14 39\n-69 5\n72 13\n56 61\n3 6\n-4 54\n-80 32\n-4 20\n-5 15\n18 19\n-21 61\n50 34\n68 68\n54 72\n27 26\n-19 42\n36 55\n-67 53\n4 14\n35 7\n9 31\n36 19\n-64 35\n79 80\n25 73\n-54 0\n46 21\n31 33\n73 4\n21 39\n-22 28\n67 71\n-10 7\n63 53\n7 59\n-27 1\n-8 52\n-71 0\n58 51\n-9 76\n-29 69\n-56 36\n-66 10\n-57 48\n12 74\n8 43\n57 80\n-66 20\n-76 44\n16 68\n-35 23\n-2 12\n-65 75\n59 10\n",
        "expected": "138\n7344 152\n8762 148\n-3510 147\n648 146\n1350 145\n-612 144\n-802 143\n816 142\n4894 141\n864 140\n4556 139\n-2287 137\n-1187 136\n420 135\n331 134\n2345 132\n378 131\n-979 130\n820 129\n-48 128\n2320 127\n-484 125\n-432 124\n5696 123\n-64 122\n-272 121\n-3377 120\n3944 119\n-6720 116\n432 115\n5634 114\n-308 113\n-14018 112\n1678 111\n-1742 110\n-5389 109\n-1704 108\n4438 107\n2744 106\n132 105\n-3528 104\n-11341 103\n785 102\n2673 101\n-1953 100\n3735 99\n304 98\n-183 97\n-3624 96\n-3255 95\n299 94\n12658 93\n-2799 92\n-1219 91\n1755 90\n3822 89\n-9879 88\n396 87\n1689 86\n-6011 85\n4276 84\n-4720 83\n-3373 82\n240 81\n10205 80\n461 79\n-6091 78\n2307 77\n4449 76\n785 75\n2907 74\n-1710 73\n-1322 72\n-2301 71\n-3988 70\n-4820 69\n-834 68\n5684 67\n-570 66\n537 65\n4025 64\n-1835 63\n-3337 62\n-10541 61\n-724 60\n1121 59\n298 58\n-6158 57\n-3202 56\n3088 55\n-4822 54\n1929 53\n7350 52\n-2636 51\n254 50\n291 49\n-5084 48\n2157 47\n-15 46\n1035 45\n-991 44\n250 43\n-238 42\n3154 41\n5616 40\n-3239 39\n2280 38\n27 37\n-9400 36\n-1020 35\n-3200 34\n-327 33\n12600 32\n-36 31\n1999 30\n-251 29\n2415 28\n-393 27\n-6297 26\n4553 25\n-2776 24\n810 23\n-125 22\n108 21\n1826 20\n-2891 19\n-6 18\n5394 17\n114 16\n1108 15\n-1944 14\n-8925 13\n-1725 12\n219 10\n-5037 9\n-81 7\n1488 6\n8625 5\n",
        "sample": false
      },
      {
        "input": "63 14\n-55 13\n33 6\n30 59\n-7 62\n-40 23\n-29 7\n25 17\n48 47\n41 39\n67 57\n-20 43\n-10 59\n42 39\n56 25\n9 12\n78 54\n38 63\n-58 66\n27 0\n-61 67\n1 26\n57 79\n-47 15\n-52 39\n48 74\n-50 36\n-45 69\n8 61\n-79 11\n68 13\n48 37\n-34 79\n23 59\n-12 36\n-19 3\n-27 43\n-76 7\n34 55\n-34 49\n-52 76\n46 66\n-27 42\n6 66\n77 53\n-13 46\n7 8\n-38 44\n-57 65\n-12 54\n57 44\n-73 55\n22 77\n-65 44\n-49 4\n-17 7\n61 57\n-78 78\n-72 2\n-2 78\n-43 74\n18 39\n-62 75\n-70 28\n-57 54\n-54 9\n76 67\n72 35\n-3 12\n-32 77\n-25 23\n-17 74\n20 45\n23 46\n56 67\n-44 68\n41 25\n-30 71\n",
        "expected": "146\n-736 156\n2560 155\n-704 154\n1273 153\n3344 152\n-534 151\n194 150\n3454 149\n-745 148\n548 147\n9856 146\n-11678 145\n7144 144\n-3179 143\n-6580 142\n1697 141\n236 140\n1193 139\n1574 138\n1514 137\n-5487 136\n2548 135\n-13024 134\n-116 133\n-1956 132\n-7214 131\n4534 130\n2921 129\n-4191 128\n-3201 127\n7934 126\n-7083 125\n11670 124\n4181 123\n-8808 122\n6991 121\n12126 120\n4213 119\n-658 118\n519 117\n-5198 116\n-2223 115\n7538 114\n-9369 113\n2250 112\n-17291 111\n-11036 110\n-107 109\n-4603 108\n-4641 107\n6628 106\n1117 105\n7627 104\n-6614 103\n-2107 102\n-4197 101\n-4454 100\n5744 99\n8448 98\n2700 97\n3515 96\n-10022 95\n927 94\n-4021 93\n17397 92\n-1976 91\n-6600 90\n3346 89\n7658 88\n3458 87\n-568 86\n4129 85\n10257 84\n1576 83\n7200 82\n1029 81\n-3489 80\n3143 79\n-2739 78\n-2674 77\n2285 76\n7972 75\n-13822 74\n5092 73\n6401 72\n-11307 71\n148 70\n-9690 69\n-6237 68\n2983 67\n-6448 66\n4947 65\n4115 64\n-8029 63\n-3314 62\n3505 61\n11 60\n1705 59\n2255 58\n-554 57\n70 56\n843 55\n-1297 54\n-3052 53\n2657 52\n3762 51\n-2215 50\n-1586 49\n-6600 48\n-792 47\n-6659 46\n3888 45\n504 43\n-7759 42\n2376 41\n-2342 40\n-3528 39\n337 38\n-1203 37\n-3564 36\n1785 35\n-1049 34\n287 33\n-2842 32\n1178 31\n3050 30\n-2909 29\n-779 28\n-1586 27\n-875 26\n2868 25\n2511 24\n-438 23\n-702 22\n-486 21\n4245 20\n366 19\n-99 18\n-378 17\n6735 16\n-1725 15\n216 14\n2646 13\n945 12\n3888 11\n-1458 9\n",
        "sample": false
      }
    ]
  },
  {
    "id": "16",
    "title": "链表 04 · 循环链表内存分配",
    "topic": "链表",
    "level": "挑战",
    "source": "ds/2semster/datastructure/week/week4/homework.c/memory.c；ds/2semster/datastructure/week/week4/session/circle1.c",
    "description": "操作系统维护若干空闲内存块，每块保存唯一 id 和当前可用容量 size，使用无头结点循环单链表组织。每次申请 need 时执行最佳适应 Best Fit：从当前游标开始沿 next 绕一整圈，选择 size≥need 且 size 最小的块；若最小容量并列，选择本轮扫描首先遇到的块。部分分配后容量减少，游标停在该节点；恰好分完则摘除并释放节点，游标移动到其后继；最后一个节点被删除时游标变 NULL。失败输出 -1，游标不变。",
    "inputFormat": "第一行 n（0≤n≤100）；随后 n 行 id size（id 唯一，size>0）。接着输入 q（0≤q≤1000），随后 q 行每行一个正整数 need。初始游标指向输入的第一个节点。",
    "outputFormat": "每次申请成功输出 id remain；失败输出 -1。所有申请结束后输出 FINAL k；若 k>0，从当前游标开始沿环输出 k 行 id size；若空环只输出 FINAL 0。",
    "skills": {
      "py": [
        "循环链表模拟",
        "do-while 思路",
        "游标维护",
        "Best Fit",
        "节点摘除"
      ],
      "cpp": [
        "循环链表",
        "Node* 游标",
        "整圈遍历",
        "Best Fit",
        "delete"
      ],
      "c": [
        "循环单链表",
        "do...while",
        "前驱指针",
        "游标更新",
        "单节点删除与 free"
      ]
    },
    "hint": "每次搜索恰好绕一整圈，不要用 p != NULL 作为结束条件。用 best 保存当前最优块，tie 时不要覆盖先遇到的节点。删除时必须同时维护前驱、后继和游标；删除唯一节点要把游标设为 NULL。",
    "adaptation": "改编自原 memory.c 的循环链表内存块管理思路，并参考 circle1.c 的循环链表删除练习。新题明确采用 Best Fit、游标起点、并列规则、删除游标后的移动规则，避免旧代码中搜索和删除分支含糊。",
    "tests": [
      {
        "input": "4\n101 10\n102 6\n103 12\n104 6\n6\n5\n6\n9\n3\n10\n9\n",
        "expected": "102 1\n104 0\n101 1\n103 9\n-1\n103 0\nFINAL 2\n101 1\n102 1\n",
        "sample": true
      },
      {
        "input": "0\n3\n5\n1\n12\n",
        "expected": "-1\n-1\n-1\nFINAL 0\n",
        "sample": false
      },
      {
        "input": "1\n7 5\n3\n5\n2\n1\n",
        "expected": "7 0\n-1\n-1\nFINAL 0\n",
        "sample": false
      },
      {
        "input": "1\n9 10\n5\n2\n4\n2\n2\n1\n",
        "expected": "9 8\n9 4\n9 2\n9 0\n-1\nFINAL 0\n",
        "sample": false
      },
      {
        "input": "4\n1 15\n2 7\n3 12\n4 8\n4\n6\n8\n1\n4\n",
        "expected": "2 1\n4 0\n2 0\n3 8\nFINAL 2\n3 8\n1 15\n",
        "sample": false
      },
      {
        "input": "3\n11 5\n22 5\n33 5\n5\n3\n3\n2\n4\n1\n",
        "expected": "11 2\n22 2\n22 0\n33 1\n33 0\nFINAL 1\n11 2\n",
        "sample": false
      },
      {
        "input": "12\n10 113\n17 58\n24 3\n31 149\n38 73\n45 105\n52 45\n59 1\n66 115\n73 6\n80 107\n87 30\n15\n53\n43\n54\n98\n79\n98\n38\n74\n7\n47\n22\n33\n55\n93\n9\n",
        "expected": "17 5\n52 2\n38 19\n45 7\n80 28\n10 15\n66 77\n66 3\n45 0\n31 102\n80 6\n31 69\n31 14\n-1\n31 5\nFINAL 11\n31 5\n38 19\n52 2\n59 1\n66 3\n73 6\n80 6\n87 30\n10 15\n17 5\n24 3\n",
        "sample": false
      },
      {
        "input": "11\n10 78\n17 199\n24 69\n31 6\n38 179\n45 163\n52 99\n59 6\n66 129\n73 129\n80 125\n15\n1\n68\n18\n11\n44\n19\n60\n7\n69\n48\n79\n79\n8\n80\n28\n",
        "expected": "31 5\n24 1\n10 60\n10 49\n10 5\n52 80\n52 20\n52 13\n80 56\n80 8\n66 50\n73 50\n80 0\n45 83\n66 22\nFINAL 10\n66 22\n73 50\n10 5\n17 199\n24 1\n31 5\n38 179\n45 83\n52 13\n59 6\n",
        "sample": false
      },
      {
        "input": "7\n10 191\n17 59\n24 164\n31 87\n38 190\n45 142\n52 72\n15\n46\n78\n14\n39\n73\n39\n96\n39\n76\n55\n93\n54\n2\n14\n61\n",
        "expected": "17 13\n31 9\n52 58\n52 19\n45 69\n45 30\n24 68\n24 29\n38 114\n38 59\n10 98\n38 5\n38 3\n52 5\n10 37\nFINAL 7\n10 37\n17 13\n24 29\n31 9\n38 3\n45 30\n52 5\n",
        "sample": false
      }
    ]
  },
  {
    "id": "17",
    "title": "链表 05 · 双向链表增删与反向检查",
    "topic": "链表",
    "level": "基础综合",
    "source": "本次新增：依据 408 双向链表考点设计；ds.zip 中未发现可直接复用的完整双向链表源码。",
    "description": "建立不带哨兵节点的双向链表，每个节点包含 data、prev、next。实现按位置插入、删除，并分别从头到尾、从尾到头打印。插入时必须同步维护前驱和后继的链接；删除时正确更新 head、tail，并释放被删节点。非法位置输出 ERROR；空链表正向或反向打印 EMPTY。",
    "inputFormat": "第一行 n（0≤n≤2000）；若 n>0，下一行 n 个整数。接着输入 q（0≤q≤2000），随后 q 行命令：I pos x（在第 pos 个节点前插入，pos=len+1 表示尾插）；D pos（删除第 pos 个节点）；F（正向打印）；B（反向打印）。",
    "outputFormat": "D 合法时输出被删值；F/B 输出空格分隔的链表，空链表输出 EMPTY；非法 I/D 输出 ERROR。每次输出占一行。",
    "skills": {
      "py": [
        "Node 类",
        "prev / next",
        "head / tail",
        "双向遍历",
        "删除节点"
      ],
      "cpp": [
        "struct Node",
        "prev / next",
        "head / tail",
        "new / delete",
        "边界分支"
      ],
      "c": [
        "struct Node",
        "prev / next",
        "head / tail",
        "malloc / free",
        "首尾节点处理"
      ]
    },
    "hint": "在中间插入 s 时，设 p 为前驱、q 为后继，需要同时建立 s.prev=p、s.next=q，并让 p.next=s、q.prev=s。若 p 或 q 不存在，说明正在处理 head 或 tail，必须单独更新。删除也要同时修复两个方向。",
    "adaptation": "新增的双向链表综合题，重点训练 408 中双向链表插入、删除时的四条链接关系，以及 head/tail 边界。",
    "tests": [
      {
        "input": "3\n10 30 40\n8\nF\nB\nI 2 20\nF\nB\nD 3\nF\nB\n",
        "expected": "10 30 40\n40 30 10\n10 20 30 40\n40 30 20 10\n30\n10 20 40\n40 20 10\n",
        "sample": true
      },
      {
        "input": "0\n9\nF\nB\nD 1\nI 1 5\nF\nB\nD 1\nF\nB\n",
        "expected": "EMPTY\nEMPTY\nERROR\n5\n5\n5\nEMPTY\nEMPTY\n",
        "sample": false
      },
      {
        "input": "3\n1 2 3\n8\nI 1 9\nI 5 8\nF\nB\nD 1\nD 4\nF\nB\n",
        "expected": "9 1 2 3 8\n8 3 2 1 9\n9\n8\n1 2 3\n3 2 1\n",
        "sample": false
      },
      {
        "input": "2\n1 3\n6\nI 0 9\nI 4 10\nD 0\nD 3\nF\nB\n",
        "expected": "ERROR\nERROR\nERROR\nERROR\n1 3\n3 1\n",
        "sample": false
      },
      {
        "input": "1\n5\n8\nI 1 8\nD 2\nD 1\nF\nB\nI 1 -2\nF\nB\n",
        "expected": "5\n8\nEMPTY\nEMPTY\n-2\n-2\n",
        "sample": false
      },
      {
        "input": "4\n1 2 3 4\n9\nD 1\nD 3\nD 1\nD 1\nF\nB\nI 1 0\nF\nB\n",
        "expected": "1\n4\n2\n3\nEMPTY\nEMPTY\n0\n0\n",
        "sample": false
      },
      {
        "input": "25\n29 -100 -12 1 -30 -82 96 96 69 5 100 -87 93 -51 96 23 -12 -51 -35 -87 -9 33 -62 -78 56\n60\nI 10 -786\nD 43\nI 21 143\nI 9 -464\nF\nD 31\nD 4\nF\nD 46\nI 5 823\nI 34 11\nB\nI 15 214\nB\nI 28 -919\nB\nD 17\nD 33\nF\nB\nF\nF\nI 35 -760\nD 20\nI 21 -315\nI 7 633\nB\nD 34\nD 12\nI 28 759\nD 9\nI 24 -566\nD 49\nI 30 -638\nI 48 -754\nI 27 389\nB\nI 22 -372\nF\nD 7\nB\nB\nD 54\nI 31 785\nI 5 845\nB\nF\nI 43 -366\nF\nD 13\nD 11\nD 44\nD 41\nD 18\nI 20 783\nI 26 -841\nD 33\nD 34\nD 14\nI 10 419\n",
        "expected": "ERROR\n29 -100 -12 1 -30 -82 96 96 -464 69 -786 5 100 -87 93 -51 96 23 -12 -51 -35 143 -87 -9 33 -62 -78 56\nERROR\n1\n29 -100 -12 -30 -82 96 96 -464 69 -786 5 100 -87 93 -51 96 23 -12 -51 -35 143 -87 -9 33 -62 -78 56\nERROR\nERROR\n56 -78 -62 33 -9 -87 143 -35 -51 -12 23 96 -51 93 -87 100 5 -786 69 -464 96 96 -82 823 -30 -12 -100 29\n56 -78 -62 33 -9 -87 143 -35 -51 -12 23 96 -51 93 214 -87 100 5 -786 69 -464 96 96 -82 823 -30 -12 -100 29\n56 -78 -919 -62 33 -9 -87 143 -35 -51 -12 23 96 -51 93 214 -87 100 5 -786 69 -464 96 96 -82 823 -30 -12 -100 29\n-51\nERROR\n29 -100 -12 -30 823 -82 96 96 -464 69 -786 5 100 -87 214 93 96 23 -12 -51 -35 143 -87 -9 33 -62 -919 -78 56\n56 -78 -919 -62 33 -9 -87 143 -35 -51 -12 23 96 93 214 -87 100 5 -786 69 -464 96 96 -82 823 -30 -12 -100 29\n29 -100 -12 -30 823 -82 96 96 -464 69 -786 5 100 -87 214 93 96 23 -12 -51 -35 143 -87 -9 33 -62 -919 -78 56\n29 -100 -12 -30 823 -82 96 96 -464 69 -786 5 100 -87 214 93 96 23 -12 -51 -35 143 -87 -9 33 -62 -919 -78 56\nERROR\n-51\n56 -78 -919 -62 33 -9 -87 143 -315 -35 -12 23 96 93 214 -87 100 5 -786 69 -464 96 96 633 -82 823 -30 -12 -100 29\nERROR\n-786\n96\nERROR\nERROR\n56 -638 -78 759 -919 389 -62 33 -566 -9 -87 143 -315 -35 -12 23 96 93 214 -87 100 5 69 -464 96 633 -82 823 -30 -12 -100 29\n29 -100 -12 -30 823 -82 633 96 -464 69 5 100 -87 214 93 96 23 -12 -35 -315 143 -372 -87 -9 -566 33 -62 389 -919 759 -78 -638 56\n633\n56 -638 -78 759 -919 389 -62 33 -566 -9 -87 -372 143 -315 -35 -12 23 96 93 214 -87 100 5 69 -464 96 -82 823 -30 -12 -100 29\n56 -638 -78 759 -919 389 -62 33 -566 -9 -87 -372 143 -315 -35 -12 23 96 93 214 -87 100 5 69 -464 96 -82 823 -30 -12 -100 29\nERROR\n56 -638 785 -78 759 -919 389 -62 33 -566 -9 -87 -372 143 -315 -35 -12 23 96 93 214 -87 100 5 69 -464 96 -82 823 845 -30 -12 -100 29\n29 -100 -12 -30 845 823 -82 96 -464 69 5 100 -87 214 93 96 23 -12 -35 -315 143 -372 -87 -9 -566 33 -62 389 -919 759 -78 785 -638 56\nERROR\n29 -100 -12 -30 845 823 -82 96 -464 69 5 100 -87 214 93 96 23 -12 -35 -315 143 -372 -87 -9 -566 33 -62 389 -919 759 -78 785 -638 56\n-87\n5\nERROR\nERROR\n-315\n56\nERROR\n96\n",
        "sample": false
      },
      {
        "input": "30\n-77 10 2 -68 -43 41 -33 43 -59 -49 18 18 -38 95 -89 98 51 -42 -56 -29 -37 -64 -29 68 -86 -1 27 -70 45 4\n60\nI 5 436\nI 45 -30\nD 4\nB\nD 19\nF\nI 55 477\nB\nI 20 -459\nD 48\nD 53\nD 6\nI 5 127\nI 28 -877\nI 6 333\nD 31\nD 6\nF\nD 13\nI 7 104\nI 53 579\nI 14 686\nI 15 540\nD 40\nI 56 -561\nF\nB\nI 52 -493\nF\nD 33\nF\nF\nB\nB\nD 24\nD -1\nB\nB\nF\nI 18 -401\nI 12 -987\nD 11\nI 52 291\nI 11 -943\nB\nB\nB\nB\nD -2\nF\nI 57 -219\nD 34\nD 36\nI 36 -763\nD 11\nD 29\nF\nI 60 -28\nB\nI 57 -482\n",
        "expected": "ERROR\n-68\n4 45 -70 27 -1 -86 68 -29 -64 -37 -29 -56 -42 51 98 -89 95 -38 18 18 -49 -59 43 -33 41 -43 436 2 10 -77\n-56\n-77 10 2 436 -43 41 -33 43 -59 -49 18 18 -38 95 -89 98 51 -42 -29 -37 -64 -29 68 -86 -1 27 -70 45 4\nERROR\n4 45 -70 27 -1 -86 68 -29 -64 -37 -29 -42 51 98 -89 95 -38 18 18 -49 -59 43 -33 41 -43 436 2 10 -77\nERROR\nERROR\n41\n45\n333\n-77 10 2 436 127 -43 -33 43 -59 -49 18 18 -38 95 -89 98 51 -42 -29 -459 -37 -64 -29 68 -86 -1 27 -877 -70 4\n-38\nERROR\nERROR\nERROR\n-77 10 2 436 127 -43 104 -33 43 -59 -49 18 18 686 540 95 -89 98 51 -42 -29 -459 -37 -64 -29 68 -86 -1 27 -877 -70 4\n4 -70 -877 27 -1 -86 68 -29 -64 -37 -459 -29 -42 51 98 -89 95 540 686 18 18 -49 -59 43 -33 104 -43 127 436 2 10 -77\nERROR\n-77 10 2 436 127 -43 104 -33 43 -59 -49 18 18 686 540 95 -89 98 51 -42 -29 -459 -37 -64 -29 68 -86 -1 27 -877 -70 4\nERROR\n-77 10 2 436 127 -43 104 -33 43 -59 -49 18 18 686 540 95 -89 98 51 -42 -29 -459 -37 -64 -29 68 -86 -1 27 -877 -70 4\n-77 10 2 436 127 -43 104 -33 43 -59 -49 18 18 686 540 95 -89 98 51 -42 -29 -459 -37 -64 -29 68 -86 -1 27 -877 -70 4\n4 -70 -877 27 -1 -86 68 -29 -64 -37 -459 -29 -42 51 98 -89 95 540 686 18 18 -49 -59 43 -33 104 -43 127 436 2 10 -77\n4 -70 -877 27 -1 -86 68 -29 -64 -37 -459 -29 -42 51 98 -89 95 540 686 18 18 -49 -59 43 -33 104 -43 127 436 2 10 -77\n-64\nERROR\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -89 95 540 686 18 18 -49 -59 43 -33 104 -43 127 436 2 10 -77\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -89 95 540 686 18 18 -49 -59 43 -33 104 -43 127 436 2 10 -77\n-77 10 2 436 127 -43 104 -33 43 -59 -49 18 18 686 540 95 -89 98 51 -42 -29 -459 -37 -29 68 -86 -1 27 -877 -70 4\n-49\nERROR\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -401 -89 95 540 686 18 18 -987 -943 -59 43 -33 104 -43 127 436 2 10 -77\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -401 -89 95 540 686 18 18 -987 -943 -59 43 -33 104 -43 127 436 2 10 -77\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -401 -89 95 540 686 18 18 -987 -943 -59 43 -33 104 -43 127 436 2 10 -77\n4 -70 -877 27 -1 -86 68 -29 -37 -459 -29 -42 51 98 -401 -89 95 540 686 18 18 -987 -943 -59 43 -33 104 -43 127 436 2 10 -77\nERROR\n-77 10 2 436 127 -43 104 -33 43 -59 -943 -987 18 18 686 540 95 -89 -401 98 51 -42 -29 -459 -37 -29 68 -86 -1 27 -877 -70 4\nERROR\nERROR\nERROR\nERROR\n-943\n27\n-77 10 2 436 127 -43 104 -33 43 -59 -987 18 18 686 540 95 -89 -401 98 51 -42 -29 -459 -37 -29 68 -86 -1 -877 -70 4\nERROR\n4 -70 -877 -1 -86 68 -29 -37 -459 -29 -42 51 98 -401 -89 95 540 686 18 18 -987 -59 43 -33 104 -43 127 436 2 10 -77\nERROR\n",
        "sample": false
      },
      {
        "input": "0\n60\nF\nB\nD -2\nI -2 -878\nD 16\nB\nI 18 877\nF\nD 24\nI 14 -199\nD 1\nF\nI -1 -135\nF\nD -1\nB\nI 3 -413\nF\nI 5 -509\nD 25\nI 12 -32\nI 9 -788\nI -2 390\nB\nD 9\nI 14 -343\nI 4 -747\nI 10 638\nI 20 78\nD 16\nF\nI -1 83\nB\nF\nF\nI 6 -97\nI 4 126\nD 2\nD 15\nI 12 502\nD 5\nB\nD 20\nI -2 1\nB\nF\nD 12\nI 21 -606\nD 3\nD 3\nD 0\nI 17 -752\nI 19 -802\nD 12\nI 14 529\nD -2\nI -1 78\nB\nI 27 430\nD 16\n",
        "expected": "EMPTY\nEMPTY\nERROR\nERROR\nERROR\nEMPTY\nERROR\nEMPTY\nERROR\nERROR\nERROR\nEMPTY\nERROR\nEMPTY\nERROR\nEMPTY\nERROR\nEMPTY\nERROR\nERROR\nERROR\nERROR\nERROR\nEMPTY\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nEMPTY\nERROR\nEMPTY\nEMPTY\nEMPTY\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nEMPTY\nERROR\nERROR\nEMPTY\nEMPTY\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nERROR\nEMPTY\nERROR\nERROR\n",
        "sample": false
      }
    ]
  }
];
