/* Portfolio app — vanilla JS, no build step. Content lives in content.js. */
(() => {
  "use strict";

  const C = window.SITE_CONTENT;
  const root = document.documentElement;
  const app = document.getElementById("app");
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, "0");

  const esc = (value = "") =>
    String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const pick = (value, lang = state.lang) => {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] ?? value.vi ?? value.en ?? "";
  };

  /* ---------- Icons (inline SVG, stroke icons based on Lucide) ---------- */
  const ICONS = {
    github: '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>',
    facebook: '<path fill="currentColor" stroke="none" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
    instagram: '<path fill="currentColor" stroke="none" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>',
    threads: '<path fill="currentColor" stroke="none" d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/>',
    sparkle: '<path fill="currentColor" stroke="none" d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.2 7.2 5.1a2.2 2.2 0 0 0 2.6 0l7.2-5.1"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    arrowRight: '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
    arrowDown: '<path d="M12 4v16"/><path d="m6 14 6 6 6-6"/>',
    arrowUp: '<path d="M12 20V4"/><path d="m6 10 6-6 6 6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 6.5"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19.5h16"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/>',
    moon: '<path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".8"/><path d="M9 2.5V7M15 2.5V7M9 17v4.5M15 17v4.5M2.5 9H7M2.5 15H7M17 9h4.5M17 15h4.5"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
  };

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;
  }

  /* ---------- State ---------- */
  function loadInitialLang() {
    try {
      const query = new URLSearchParams(window.location.search).get("lang");
      if (query === "vi" || query === "en") {
        localStorage.setItem("portfolio-lang", query);
        return query;
      }
      const saved = localStorage.getItem("portfolio-lang");
      if (saved === "vi" || saved === "en") return saved;
    } catch (error) {
      /* private mode / storage disabled */
    }
    return "vi";
  }

  const state = {
    lang: loadInitialLang(),
    theme: root.dataset.theme === "light" ? "light" : "dark",
    filter: "all",
    menuOpen: false,
  };

  const prefersReducedMotion = () =>
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Templates: header & mobile menu ---------- */
  function themeLabel() {
    const ui = C.ui[state.lang];
    return state.theme === "dark" ? ui.themeToLight : ui.themeToDark;
  }

  function headerTemplate() {
    const ui = C.ui[state.lang];
    const homeLabel = state.lang === "vi" ? "trang chủ" : "home";
    const nav = ["about", "projects", "contact"]
      .map(
        (id, i) =>
          `<a class="nav-link" href="#${id}" data-nav="${id}"><span class="nav-index">${pad2(i + 1)}</span><span>${esc(ui.nav[id])}</span></a>`
      )
      .join("");

    return `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a class="logo" href="#top" aria-label="${esc(pick(C.site.name))} — ${homeLabel}">đăng<span class="logo-dot" aria-hidden="true">.</span></a>
          <nav class="desktop-nav" aria-label="${esc(ui.navLabel)}">${nav}</nav>
          <div class="header-actions">
            <button class="lang-toggle" type="button" data-action="toggle-lang" aria-label="${esc(ui.langToggle)}" title="${esc(ui.langToggle)}">
              <span class="lang-opt is-active">${esc(ui.langCurrent)}</span><span class="lang-sep" aria-hidden="true">/</span><span class="lang-opt">${esc(ui.langOther)}</span>
            </button>
            <button class="icon-btn theme-toggle" type="button" data-action="toggle-theme" aria-label="${esc(themeLabel())}" title="${esc(themeLabel())}">${icon(state.theme === "dark" ? "sun" : "moon")}</button>
            <a class="btn btn--primary btn--sm header-cta" href="#contact"><span>${esc(ui.nav.contact)}</span>${icon("arrowUpRight")}</a>
            <button class="icon-btn menu-toggle" type="button" data-action="toggle-menu" aria-controls="mobile-menu" aria-expanded="false" aria-label="${esc(ui.menuOpen)}">${icon("menu")}</button>
          </div>
        </div>
      </header>
      ${mobileMenuTemplate()}
    `;
  }

  function mobileMenuTemplate() {
    const ui = C.ui[state.lang];
    const links = ["about", "projects", "contact"]
      .map(
        (id, i) => `
          <a class="mobile-link" href="#${id}" data-action="close-menu-link">
            <span class="mobile-index">${pad2(i + 1)}</span>
            <span class="mobile-text">${esc(ui.nav[id])}</span>
            ${icon("arrowUpRight")}
          </a>`
      )
      .join("");

    return `
      <div class="mobile-menu" id="mobile-menu" hidden>
        <div class="container mobile-menu-inner">
          <nav class="mobile-nav" aria-label="${esc(ui.mobileNavLabel)}">${links}</nav>
          <div class="mobile-menu-foot">
            <a class="mobile-contact" href="mailto:${esc(C.site.email)}">${icon("mail")}<span>${esc(C.site.email)}</span></a>
            <a class="mobile-contact" href="${esc(C.site.github)}" target="_blank" rel="noopener noreferrer">${icon("github")}<span>@${esc(C.site.githubUser)}</span></a>
            <button class="mobile-theme-btn" type="button" data-action="toggle-theme">${icon(state.theme === "dark" ? "sun" : "moon")}<span>${esc(themeLabel())}</span></button>
          </div>
          <p class="mobile-menu-note mono">${esc(C.hero.footNote)}</p>
        </div>
      </div>`;
  }

  /* ---------- Templates: hero, ticker, about ---------- */
  function heroTemplate() {
    const s = C.site;
    const h = C.hero;
    const lang = state.lang;
    const lines = h.titleLines[lang];

    return `
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero-bg" aria-hidden="true"></div>
        <div class="container hero-inner">
          <div class="hero-copy">
            <p class="hero-eyebrow anim-rise" style="--d:40ms">
              <span class="pulse-dot" aria-hidden="true"></span>
              <span>${esc(pick(h.badge))}</span>
              <span class="eyebrow-slash" aria-hidden="true">/</span>
              <span class="hero-handle">@${esc(s.handle)}</span>
            </p>
            <h1 class="hero-title" id="hero-title" aria-label="${esc(lines.join(" "))}">
              <span class="hero-line anim-rise" style="--d:100ms" aria-hidden="true">${esc(lines[0])}</span>
              <span class="hero-line hero-line--accent anim-rise" style="--d:180ms" aria-hidden="true"><em>${esc(lines[1])}</em><span class="title-spark">${icon("sparkle")}</span></span>
              <span class="hero-line anim-rise" style="--d:260ms" aria-hidden="true">${esc(lines[2])}</span>
            </h1>
            <p class="hero-desc anim-rise" style="--d:340ms">${esc(pick(h.description))}</p>
            <div class="hero-cta anim-rise" style="--d:420ms">
              <a class="btn btn--primary" href="#projects"><span>${esc(pick(h.ctaPrimary))}</span>${icon("arrowDown")}</a>
              <a class="btn btn--ghost" href="#contact"><span>${esc(pick(h.ctaSecondary))}</span>${icon("arrowUpRight")}</a>
            </div>
            <div class="hero-now anim-rise" style="--d:500ms">
              <span class="now-label">${icon("sparkle")}<span>${esc(pick(h.nowLabel))}</span></span>
              <span class="now-value">${esc(pick(h.nowText))}</span>
            </div>
          </div>

          <div class="hero-visual anim-rise" style="--d:320ms">
            <div class="hero-card-wrap" id="hero-card-wrap">
              <div class="orbit-badge" aria-hidden="true">
                <svg viewBox="0 0 120 120" focusable="false">
                  <defs><path id="orbit-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
                  <text><textPath href="#orbit-path" startOffset="0">${esc(pick(h.badgeText))}</textPath></text>
                </svg>
                <span class="orbit-center">${icon("sparkle")}</span>
              </div>
              <div class="float-chip float-chip--a" aria-hidden="true"><span class="chip-icon">${icon("code")}</span><span>${esc(pick(h.floatA))}</span></div>
              <div class="float-chip float-chip--b" aria-hidden="true"><span class="status-dot"></span><span>${esc(pick(h.floatB))}</span></div>
              <div class="id-card">
                <div class="id-card-top">
                  <span>${esc(pick(h.cardMeta))}</span>
                  <span class="id-chip">${esc(h.cardChip)}</span>
                </div>
                <div class="id-card-photo">
                  <picture>
                    <source srcset="${esc(s.avatar)}" type="image/webp" />
                    <img src="${esc(s.avatarFallback)}" alt="${esc(pick(h.cardAlt))}" width="460" height="460" fetchpriority="high" decoding="async" />
                  </picture>
                  <div class="sound-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
                </div>
                <div class="id-card-bottom">
                  <div>
                    <span class="id-name">${esc(pick(s.name))}</span>
                    <span class="id-handle">@${esc(s.handle)}</span>
                  </div>
                  <span class="id-role">${esc(pick(h.cardRole))}</span>
                </div>
                <div class="id-note"><span>${esc(pick(h.cardNote))}</span>${icon("arrowUpRight")}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="container hero-foot">
          <a class="scroll-cue" href="#about">${icon("mouse")}<span>${esc(pick(h.scroll))}</span></a>
          <span class="hero-foot-note mono" aria-hidden="true">${esc(h.footNote)}</span>
        </div>
      </section>
    `;
  }

  function tickerTemplate() {
    const items = C.ticker
      .map((item) => `<span class="ticker-item"><span>${esc(item)}</span>${icon("sparkle")}</span>`)
      .join("");

    return `
      <div class="ticker" role="region" aria-label="${esc(pick(C.tickerLabel))}">
        <div class="ticker-track">
          <div class="ticker-group">${items}</div>
          <div class="ticker-group" aria-hidden="true">${items}</div>
        </div>
      </div>`;
  }

  function sectionLabel(index, label) {
    return `<p class="section-label reveal"><span class="label-index">${esc(index)}</span><span class="label-slash" aria-hidden="true">/</span><span>${esc(label)}</span></p>`;
  }

  function aboutTemplate() {
    const a = C.about;
    const cards = a.cards
      .map(
        (card, i) => `
          <article class="info-card reveal" style="--delay:${i * 70}ms">
            <div class="info-card-top">
              <span class="info-icon">${icon(card.icon)}</span>
              <span class="info-num mono">${pad2(i + 1)}</span>
            </div>
            <div class="info-card-body">
              <p class="info-label">${esc(pick(card.label))}</p>
              <h3 class="info-title">${esc(pick(card.title))}</h3>
              <p class="info-text">${esc(pick(card.text))}</p>
            </div>
          </article>`
      )
      .join("");

    return `
      <section class="section about" id="about" aria-labelledby="about-title">
        <div class="container">
          ${sectionLabel(a.index, pick(a.label))}
          <h2 class="section-title reveal" id="about-title">${esc(pick(a.title))} <em>${esc(pick(a.titleAccent))}</em></h2>
          <div class="about-layout">
            <div class="about-copy">
              <p class="lead reveal">${esc(pick(a.lead))}</p>
              <p class="body reveal" style="--delay:80ms">${esc(pick(a.body))}</p>
              <blockquote class="about-quote reveal" style="--delay:140ms">“${esc(pick(a.quote))}”</blockquote>
              <a class="text-link reveal" style="--delay:200ms" href="#contact"><span>${esc(pick(a.link))}</span>${icon("arrowRight")}</a>
            </div>
            <div class="about-cards">${cards}</div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- Templates: projects ---------- */
  function projectTemplate(project, index) {
    const ui = C.ui[state.lang];
    const lang = state.lang;
    const featured = Boolean(project.featured);
    const statusLabel = ui.status[project.status] || project.status;

    const highlights = project.highlights
      .map((item) => `<li>${icon("check")}<span>${esc(pick(item))}</span></li>`)
      .join("");

    const stack = project.stack.map((item) => `<span class="chip">${esc(item)}</span>`).join("");

    const stats = project.stats
      .map(
        (stat) => `
          <div class="project-stat">
            <span class="project-stat-value">${esc(stat.value)}</span>
            <span class="project-stat-label">${esc(pick(stat.label))}</span>
          </div>`
      )
      .join("");

    const links = project.links
      .map((link) => {
        const label = pick(link.label);
        const external = link.external
          ? ` target="_blank" rel="noopener noreferrer" aria-label="${esc(label)} (${esc(ui.opensInNewTab)})"`
          : "";
        const trailing = link.icon === "external" ? "" : link.primary ? "" : icon("arrowUpRight");
        return `<a class="btn ${link.primary ? "btn--primary" : "btn--outline"}" href="${esc(link.url)}"${external}>${icon(link.icon)}<span>${esc(label)}</span>${trailing}</a>`;
      })
      .join("");

    return `
      <article class="project-card ${featured ? "project-card--featured" : "project-card--compact"} reveal" data-status="${esc(project.status)}" data-project="${esc(project.id)}">
        <div class="project-media">
          ${project.sticker ? `<span class="media-sticker" aria-hidden="true">${esc(project.sticker)}</span>` : ""}
          <div class="browser-frame">
            <div class="browser-bar" aria-hidden="true">
              <span class="browser-dots"><i></i><i></i><i></i></span>
              <span class="browser-url">${esc(project.previewUrl)}</span>
              <span class="browser-tag">${esc(project.previewTag)}</span>
            </div>
            <div class="browser-body">
              <img src="${esc(project.image)}" alt="${esc(pick(project.imageAlt))}" width="1600" height="1043" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
        <div class="project-content">
          <div class="project-kicker-row">
            <span class="project-index">${pad2(index + 1)}</span>
            <span class="status-badge status-badge--${esc(project.status)}"><i aria-hidden="true"></i>${esc(statusLabel)}</span>
            <span class="project-kicker">${esc(pick(project.kicker))}</span>
            <span class="project-year">${esc(project.year)}</span>
          </div>
          <h3 class="project-title">${esc(pick(project.title))}</h3>
          <p class="project-subtitle">${esc(pick(project.subtitle))}</p>
          <p class="project-desc">${esc(pick(project.description))}</p>
          <ul class="project-highlights" aria-label="${esc(ui.highlightsLabel)}">${highlights}</ul>
          <div class="project-stack" aria-label="${esc(ui.stackLabel)}">${stack}</div>
          <div class="project-stats">${stats}</div>
          <div class="project-actions">${links}</div>
        </div>
      </article>`;
  }

  function projectsTemplate() {
    const p = C.projects;
    const ui = C.ui[state.lang];
    const counts = {
      all: C.items.length,
      ongoing: C.items.filter((item) => item.status === "ongoing").length,
      completed: C.items.filter((item) => item.status === "completed").length,
    };

    const filters = ["all", "ongoing", "completed"]
      .map(
        (key) => `
          <button class="filter-btn" type="button" data-action="filter" data-filter="${key}" aria-pressed="${state.filter === key}">
            <span>${esc(ui.filters[key])}</span><span class="filter-count" aria-hidden="true">${counts[key]}</span>
          </button>`
      )
      .join("");

    const cards = C.items.map((project, index) => projectTemplate(project, index)).join("");

    return `
      <section class="section projects" id="projects" aria-labelledby="projects-title">
        <div class="container">
          <div class="projects-head">
            <div class="projects-head-copy">
              ${sectionLabel(p.index, pick(p.label))}
              <h2 class="section-title reveal" id="projects-title">${esc(pick(p.title))} <em>${esc(pick(p.titleAccent))}</em></h2>
              <p class="section-intro reveal" style="--delay:80ms">${esc(pick(p.intro))}</p>
            </div>
            <div class="filter-bar reveal" role="group" aria-label="${esc(ui.filterLabel)}">${filters}</div>
          </div>
          <div class="projects-list" id="projects-list">${cards}</div>
          <p class="projects-empty" hidden>${esc(ui.projectsEmpty)}</p>
        </div>
      </section>`;
  }

  /* ---------- Templates: contact, footer, toast ---------- */
  function contactTemplate() {
    const c = C.contact;
    const s = C.site;
    const lang = state.lang;
    const ui = C.ui[lang];
    const subject = encodeURIComponent(ui.emailSubject);
    const mailto = `mailto:${s.email}?subject=${subject}`;

    return `
      <section class="section contact" id="contact" aria-labelledby="contact-title">
        <div class="container">
          <div class="contact-head">
            ${sectionLabel(c.index, pick(c.label))}
            <h2 class="section-title reveal" id="contact-title">${esc(pick(c.title))} <em>${esc(pick(c.titleAccent))}</em></h2>
            <p class="section-intro reveal" style="--delay:80ms">${esc(pick(c.lead))}</p>
          </div>

          <div class="contact-grid">
            <div class="contact-left">
              <article class="contact-card contact-card--email reveal">
                <div class="contact-card-head">
                  <span class="contact-icon">${icon("mail")}</span>
                  <span>${esc(c.emailLabel)}</span>
                  <span class="contact-hint">${esc(pick(c.emailHint))}</span>
                </div>
                <div class="contact-email-row">
                  <a class="contact-email" href="${mailto}">${esc(s.email)}</a>
                  <button class="copy-btn" type="button" data-action="copy-email" aria-label="${esc(pick(c.copyAria))}">${icon("copy")}<span>${esc(pick(c.copyLabel))}</span></button>
                </div>
                <a class="contact-cta" href="${mailto}"><span>${esc(pick(c.emailCta))}</span>${icon("arrowUpRight")}</a>
              </article>

              <a class="contact-card contact-card--github reveal" style="--delay:90ms" href="${esc(s.github)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(c.githubLabel)} — @${esc(s.githubUser)} (${esc(ui.opensInNewTab)})">
                <span class="contact-icon">${icon("github")}</span>
                <span class="github-info">
                  <span class="github-label mono">${esc(c.githubLabel)}</span>
                  <span class="github-name">@${esc(s.githubUser)}</span>
                  <span class="github-text">${esc(pick(c.githubText))}</span>
                </span>
                <span class="contact-arrow" aria-hidden="true">${icon("arrowUpRight")}</span>
              </a>

              <div class="contact-card contact-card--socials reveal" style="--delay:120ms" role="group" aria-label="${esc(pick(c.socialsLabel))}">
                <span class="socials-label mono">${esc(pick(c.socialsLabel))}</span>
                <div class="social-links">
                  ${(s.socials || [])
                    .map(
                      (item) => `
                  <a class="social-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(item.label)} — ${esc(item.handle)} (${esc(ui.opensInNewTab)})">
                    ${icon(item.id)}
                    <span class="social-text">
                      <span class="social-name">${esc(item.label)}</span>
                      <span class="social-handle">${esc(item.handle)}</span>
                    </span>
                  </a>`
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <aside class="qr-card reveal" style="--delay:140ms" aria-labelledby="qr-title">
              <div class="qr-card-top">
                <span class="mono">${esc(pick(c.qrLabel))}</span>
                <span class="qr-status mono"><i aria-hidden="true"></i>${esc(pick(c.qrStatus))}</span>
              </div>
              <div class="qr-frame">
                <img src="${esc(s.qrImage)}" alt="${esc(pick(c.qrAlt))}" width="230" height="230" loading="lazy" decoding="async" />
              </div>
              <div class="qr-card-body">
                <h3 id="qr-title">${esc(pick(c.qrTitle))}</h3>
                <p>${esc(pick(c.qrText))}</p>
                <span class="qr-url mono">${esc(s.displayUrl)}</span>
                <a class="btn btn--outline btn--sm" href="${esc(s.qrFile)}" download="qr-${esc(s.displayUrl.replace(/\./g, "-"))}.png" aria-label="${esc(pick(c.qrDownloadAria))}">${icon("download")}<span>${esc(pick(c.qrDownload))}</span></a>
              </div>
            </aside>
          </div>
        </div>
      </section>`;
  }

  function footerTemplate() {
    const f = C.footer;
    const ui = C.ui[state.lang];
    const s = C.site;
    const homeLabel = state.lang === "vi" ? "trang chủ" : "home";

    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-brand">
              <a class="logo" href="#top" aria-label="${esc(pick(s.name))} — ${homeLabel}">đăng<span class="logo-dot" aria-hidden="true">.</span></a>
              <p class="footer-tagline">${esc(pick(f.tagline))}</p>
            </div>
            <nav class="footer-nav" aria-label="${esc(pick(f.navLabel))}">
              <a class="footer-link" href="#about">${esc(ui.nav.about)}</a>
              <a class="footer-link" href="#projects">${esc(ui.nav.projects)}</a>
              <a class="footer-link" href="#contact">${esc(ui.nav.contact)}</a>
              <a class="footer-link" href="#top"><span>${esc(pick(f.backTop))}</span>${icon("arrowUp")}</a>
            </nav>
          </div>
          <div class="footer-bottom">
            <span>${esc(pick(f.copy))}</span>
            <span class="mono">${esc(pick(f.built))}</span>
          </div>
        </div>
      </footer>`;
  }

  function toastTemplate() {
    return '<div class="toast" id="toast" role="status" aria-live="polite" aria-atomic="true"></div>';
  }

  /* ---------- Main render ---------- */
  let revealObserver = null;
  let menuTimer = null;
  let toastTimer = null;
  let scrollTicking = false;

  function render() {
    app.innerHTML = `
      ${headerTemplate()}
      <main id="main">
        ${heroTemplate()}
        ${tickerTemplate()}
        ${aboutTemplate()}
        ${projectsTemplate()}
        ${contactTemplate()}
      </main>
      ${footerTemplate()}
      ${toastTemplate()}
    `;

    applyDocumentMeta();
    applyFilter(state.filter, { observe: false });
    initReveal();
    initTilt();
    syncMenuUI(state.menuOpen, { focus: false });
    updateScrollUI();
  }

  function setMeta(attr, key, value) {
    const el = document.querySelector(`meta[${attr}="${key}"]`);
    if (el) el.setAttribute("content", value);
  }

  function applyDocumentMeta() {
    const ui = C.ui[state.lang];
    root.lang = state.lang;
    document.title = ui.metaTitle;
    setMeta("name", "description", ui.metaDescription);
    setMeta("property", "og:title", ui.metaTitle);
    setMeta("property", "og:description", ui.metaDescription);
    setMeta("property", "og:locale", state.lang === "vi" ? "vi_VN" : "en_US");
    setMeta("name", "twitter:title", ui.metaTitle);
    setMeta("name", "twitter:description", ui.metaDescription);
    const skip = $("[data-skip]");
    if (skip) skip.textContent = ui.skip;
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    if (revealObserver) revealObserver.disconnect();
    const elements = $$(".reveal", app);

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Subtle pointer tilt on the hero ID card ---------- */
  function initTilt() {
    const visual = $(".hero-visual", app);
    const wrap = $("#hero-card-wrap", app);
    if (!visual || !wrap || prefersReducedMotion()) return;
    if (typeof window.matchMedia !== "function" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    visual.addEventListener("pointermove", (event) => {
      const rect = wrap.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.85)));
      const y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.85)));
      wrap.style.setProperty("--tx", x.toFixed(3));
      wrap.style.setProperty("--ty", y.toFixed(3));
    });

    visual.addEventListener("pointerleave", () => {
      wrap.style.setProperty("--tx", "0");
      wrap.style.setProperty("--ty", "0");
    });
  }

  /* ---------- Theme & language ---------- */
  function refreshThemeControls() {
    const label = themeLabel();
    const iconName = state.theme === "dark" ? "sun" : "moon";

    $$('[data-action="toggle-theme"]', app).forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      if (button.classList.contains("mobile-theme-btn")) {
        button.innerHTML = `${icon(iconName)}<span>${esc(label)}</span>`;
      } else {
        button.innerHTML = icon(iconName);
      }
    });
  }

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") return;
    state.theme = theme;
    root.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      /* storage disabled */
    }
    setMeta("name", "theme-color", theme === "light" ? "#f2eee4" : "#0b0c0e");
    refreshThemeControls();
  }

  function setLang(lang) {
    if ((lang !== "vi" && lang !== "en") || lang === state.lang) return;
    state.lang = lang;
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch (error) {
      /* storage disabled */
    }
    // render() keeps the mobile menu open if it was open; focus stays on the language button.
    render();
    const toggle = $(".lang-toggle", app);
    if (toggle) toggle.focus({ preventScroll: true });
  }

  /* ---------- Mobile menu ---------- */
  function syncMenuUI(open, { focus = false } = {}) {
    const menu = $("#mobile-menu", app);
    const header = $("#site-header", app);
    const toggle = $(".menu-toggle", app);
    if (!menu || !header || !toggle) return;

    const ui = C.ui[state.lang];
    clearTimeout(menuTimer);

    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? ui.menuClose : ui.menuOpen);
    toggle.innerHTML = icon(open ? "close" : "menu");

    if (open) {
      menu.hidden = false;
      window.requestAnimationFrame(() => {
        if (state.menuOpen) menu.classList.add("is-open");
      });
      if (focus) {
        menuTimer = window.setTimeout(() => {
          if (state.menuOpen) {
            const first = $(".mobile-link", menu);
            if (first) first.focus();
          }
        }, 90);
      }
      return;
    }

    menu.classList.remove("is-open");
    menuTimer = window.setTimeout(() => {
      if (!state.menuOpen) menu.hidden = true;
    }, 270);

    if (focus) {
      const menuToggle = $(".menu-toggle", app);
      if (menuToggle) menuToggle.focus({ preventScroll: true });
    }
  }

  function setMenuState(open, moveFocus = true) {
    state.menuOpen = open;
    syncMenuUI(open, { focus: moveFocus });
  }

  /* ---------- Project filter ---------- */
  function applyFilter(filter, { observe = true } = {}) {
    if (!["all", "ongoing", "completed"].includes(filter)) filter = "all";
    state.filter = filter;
    const cards = $$(".project-card", app);
    let visible = 0;

    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.status === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });

    $$(".filter-btn", app).forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });

    const empty = $(".projects-empty", app);
    if (empty) empty.hidden = visible > 0;

    if (observe && revealObserver) {
      cards.forEach((card) => {
        if (!card.hidden && !card.classList.contains("is-visible")) revealObserver.observe(card);
      });
    }
  }

  /* ---------- Copy email + toast ---------- */
  function showToast(message, duration = 2400) {
    const toast = $("#toast", app);
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), duration);
  }

  async function copyEmail(button) {
    const email = C.site.email;
    const c = C.contact;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) {
      try {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand("copy");
        helper.remove();
      } catch (error) {
        copied = false;
      }
    }

    if (!copied) {
      showToast(pick(C.ui[state.lang].copyFail), 3600);
      return;
    }

    showToast(pick(C.ui[state.lang].copied));
    if (!button) return;

    window.clearTimeout(button._copyTimer);
    button.classList.add("is-copied");
    button.innerHTML = `${icon("check")}<span>${esc(pick(c.copied))}</span>`;
    button._copyTimer = window.setTimeout(() => {
      if (!button.isConnected) return;
      button.classList.remove("is-copied");
      button.innerHTML = `${icon("copy")}<span>${esc(pick(c.copyLabel))}</span>`;
    }, 2200);
  }

  /* ---------- Scroll UI: progress bar, header state, active nav ---------- */
  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset || 0;
    const header = $("#site-header", app);
    if (header) header.classList.toggle("is-scrolled", y > 14);

    const bar = $("#scroll-progress-bar");
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const sections = ["about", "projects", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let active = "";
    const marker = y + window.innerHeight * 0.38;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) active = section.id;
    });

    $$(".nav-link", app).forEach((link) => {
      const isActive = link.dataset.nav === active;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateScrollUI();
      scrollTicking = false;
    });
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (actionTarget) {
      const action = actionTarget.dataset.action;
      if (action === "toggle-lang") {
        event.preventDefault();
        setLang(state.lang === "vi" ? "en" : "vi");
        return;
      }
      if (action === "toggle-theme") {
        event.preventDefault();
        setTheme(state.theme === "dark" ? "light" : "dark");
        return;
      }
      if (action === "toggle-menu") {
        event.preventDefault();
        setMenuState(!state.menuOpen, !state.menuOpen);
        return;
      }
      if (action === "close-menu-link") {
        setMenuState(false, false);
        return;
      }
      if (action === "filter") {
        event.preventDefault();
        applyFilter(actionTarget.dataset.filter);
        return;
      }
      if (action === "copy-email") {
        event.preventDefault();
        copyEmail(actionTarget);
        return;
      }
    }

    // Close the mobile overlay when any in-page link inside it is followed.
    const anchor = event.target.closest("a[href]");
    if (anchor && state.menuOpen) {
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("#")) setMenuState(false, false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!state.menuOpen) return;
    const menu = $("#mobile-menu", app);
    const header = $("#site-header", app);
    if (!menu || !header) return;

    if (event.key === "Escape") {
      event.preventDefault();
      setMenuState(false, true);
      return;
    }

    if (event.key === "Tab") {
      const focusable = [...$$("a[href], button", header), ...$$("a[href], button", menu)].filter(
        (el) => !el.hidden && el.offsetParent !== null && !el.disabled
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (!focusable.includes(current)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      if (state.menuOpen && window.innerWidth > 860) setMenuState(false, false);
      onScroll();
    },
    { passive: true }
  );

  /* ---------- Boot ---------- */
  root.lang = state.lang;
  render();
})();
