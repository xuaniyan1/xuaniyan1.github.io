---
layout: page
title: 笔记目录
permalink: /navigation/
description: 按主题找算法、MIPS 和 Logisim 笔记，或翻看两张复习卡。
---

## 算法

- [写 DFS 时，哪一层负责回退？]({% post_url 2026-09-26-understanding-dfs-state %})
- [写二分时，我把更新答案也塞进了 check]({% post_url 2026-09-27-thinking-in-binary-search %})

## 组成与汇编

- [MIPS 的递归栈和 Logisim 的第一拍]({% post_url 2026-09-28-mips-recursion-macros-and-logisim-cycles %})
- [MIPS 与 Logisim 一页复习卡]({{ '/review/mips-logisim/' | relative_url }})
- [状态机与自动售货机复习卡]({{ '/review/fsm-vending-machine/' | relative_url }})

## 全部文章

{% for post in site.posts %}
- `{{ post.date | date: "%Y-%m-%d" }}` [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
