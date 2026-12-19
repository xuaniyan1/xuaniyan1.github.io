// These study pages run as standalone HTML, outside the blog's Jekyll layouts.
(() => {
  const script = document.currentScript;
  const root = new URL('../../', script.src);
  const pages = [
    ['coding', '编程训练', 'code-atelier/data-structures.html', '#137864'],
    ['math', '离散数学', 'code-atelier/discrete-math/', '#6752b2'],
    ['english', '英语六级', 'cet6/', '#2665be']
  ];
  const host = document.createElement('div');
  script.after(host);
  const nav = host.attachShadow({mode: 'open'});
  nav.innerHTML = `
    <style>
      :host { display: block; background: white; border-bottom: 1px solid #dfe5eb; }
      header {
        margin: auto; padding: 0 24px; max-width: 1440px; min-height: 63px;
        display: flex; align-items: center; gap: clamp(28px, 5vw, 72px);
        font: 14px/1.4 system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
        color: #516071; white-space: nowrap;
      }
      a { display: flex; align-items: center; gap: 8px; text-decoration: none; color: inherit; }
      a:focus-visible { outline: 2px solid #2665be; outline-offset: -2px; border-radius: 4px; }
      .brand { color: #182738; font-weight: 720; font-size: 18px; letter-spacing: -.5px; }
      .back { margin-left: auto; font-size: 13px; min-height: 40px; gap: 6px; }
      nav { display: flex; align-self: stretch; gap: clamp(20px, 2.5vw, 40px); }
      nav a { position: relative; font-weight: 500; padding: 0 3px; }
      .back:hover, nav a:hover, [aria-current] { color: var(--accent, #182738); }
      [aria-current] { font-weight: 700; }
      [aria-current]::after {
        content: ""; position: absolute; bottom: -1px; left: 0; right: 0;
        height: 3px; background: currentColor; border-radius: 3px 3px 0 0;
      }
      @media (max-width: 720px) {
        header { padding: 0 16px; flex-wrap: wrap; gap: 0; }
        .brand { height: 54px; font-size: 17px; }
        nav { order: 1; width: 100%; justify-content: space-between; gap: 0; }
        nav a { height: 44px; gap: 5px; font-size: 13px; }
      }
      @media (max-width: 340px) { nav svg { display: none; } }
    </style>
    <header>
      <a class="brand" href="${root}code-atelier/" aria-label="Code Atelier 学习主页">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#182738"/>
          <path d="m6 22 8-13 4 7 3-4 5 10H6Z" stroke="#fff" fill="none" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="22" cy="7.5" r="2" fill="#8be2c4"/>
        </svg>
        Code Atelier
      </a>
      <nav aria-label="切换科目">
        ${pages.map(([key, title, path, color]) => `
          <a href="${root}${path}" style="--accent:${color}" ${key === script.dataset.page ? 'aria-current="page"' : ''}>
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <use href="${root}assets/images/courses.svg#${key}"/>
            </svg>
            ${title}
          </a>`).join('')}
      </nav>
      <a class="back" href="${root}">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true">
          <path d="M14 8H2m5-5L2 8l5 5"/>
        </svg>
        返回博客
      </a>
    </header>`;
})();
