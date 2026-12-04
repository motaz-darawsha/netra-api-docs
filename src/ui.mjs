import { ui } from "./data/ui.mjs";
import { highlight, jsonHighlight } from "./highlight.mjs";
export { highlight, jsonHighlight };

const ICONS = {
  search:
    '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  copy:
    '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>',
  check: '<path d="m5 13 4 4L19 7"/>',
  lock:
    '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  eye:
    '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/>',
  gauge:
    '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-5"/><circle cx="12" cy="18" r="1"/>',
  book:
    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16"/>',
  code: '<path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/>',
  shield:
    '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.4 7.5 9 4.3-1.6 7.5-4.5 7.5-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  github:
    '<path d="M9 19c-4 1.2-4-2.2-5.5-2.7M15 21v-3.4a3 3 0 0 0-.8-2.3c3-.3 5.8-1.5 5.8-6.4a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12 12 0 0 0-6.4 0C5.9 1.6 4.8 1.9 4.8 1.9a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 3.3 9c0 4.8 2.8 6 5.8 6.4A3 3 0 0 0 8.3 17V21"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  alert:
    '<path d="M12 3 2.5 20h19Z"/><path d="M12 9v5"/><circle cx="12" cy="17.5" r=".6"/>',
  terminal: '<path d="m5 7 4 4-4 4"/><path d="M12 17h7"/>',
  key:
    '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8"/><path d="m16 5 3 3"/><path d="m14 7 2 2"/>',
  server:
    '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
  layers:
    '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  spark:
    '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7"/>',
  top: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
};

export function icon(name, cls = "") {
  return `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

export function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function copyButton(lang, label = null) {
  const t = ui[lang];
  return `<button class="copy" type="button" data-copy aria-label="${esc(label || t.actions.copyCode)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.copy}</svg><span>${esc(t.actions.copy)}</span></button>`;
}

export function codeBlock({ lang, label, code, codeLang = "shell", cls = "" }) {
  return `<div class="codeblock ${cls}" data-copy-scope>
  <div class="codeblock__head"><span class="exchange__dots"><i></i><i></i><i></i></span><span class="codeblock__label">${esc(label)}</span>${copyButton(lang)}</div>
  <pre dir="ltr"><code>${highlight(code, codeLang)}</code></pre>
</div>`;
}

export function links(lang, depth) {
  const localDepth = lang === "en" ? depth : Math.max(0, depth - 1);
  const up = "../".repeat(localDepth);
  const assetUp = "../".repeat(depth);
  return {
    home: up || "./",
    guide: `${up}guide/`,
    api: `${up}api/`,
    security: `${up}guide/#security`,
    github: "https://github.com/motaz-darawsha/netra-api",
    asset: (p) => `${assetUp}assets/${p}`,
    page: (p) => `${up}${p}`,
  };
}

export function navHtml({ lang, depth, active, suffix = "" }) {
  const t = ui[lang];
  const l = links(lang, depth);
  const other =
    lang === "en"
      ? `${"../".repeat(depth)}ar/${suffix}`
      : `${"../".repeat(depth)}${suffix}`;
  const home = l.home;
  return `<header class="nav">
  <div class="wrap nav__inner">
    <a class="brand" href="${home}" aria-label="Netra API">
      <svg class="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2.5 16C7.2 9.2 11.7 6 16 6s8.8 3.2 13.5 10C24.8 22.8 20.3 26 16 26S7.2 22.8 2.5 16Z" stroke="currentColor" stroke-width="2.1"/><circle cx="16" cy="16" r="4.2" fill="#fa520f"/><circle cx="16" cy="16" r="1.4" fill="#fff8e0"/></svg>
      <span class="brand__word">${t.brand}<b>_</b></span>
    </a>
    <nav aria-label="${lang === "en" ? "Primary" : "التنقل الرئيسي"}">
      <ul class="nav__menu">
        <li><a class="nav__link" href="${l.guide}"${active === "guide" ? ' aria-current="page"' : ""}>${t.nav.guide}</a></li>
        <li><a class="nav__link" href="${l.api}"${active === "api" ? ' aria-current="page"' : ""}>${t.nav.api}</a></li>
        <li><a class="nav__link" href="${l.security}">${t.nav.security}</a></li>
        <li><a class="nav__link" href="${l.github}" rel="noopener">${t.nav.github}</a></li>
      </ul>
    </nav>
    <div class="nav__actions">
      <button class="nav__search" type="button" data-search-open aria-label="${t.search.title}">
        ${icon("search")}<span>${t.nav.search}</span><span class="kbd">⌘K</span>
      </button>
      <a class="nav__lang" href="${other}" hreflang="${t.otherLang}" lang="${t.otherLang}" title="${t.otherTitle}">${t.otherLabel}</a>
      <button class="nav__toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="nav-sheet" aria-label="${t.nav.menu}">
        ${icon("menu")}
      </button>
    </div>
  </div>
  <div class="nav__sheet" id="nav-sheet" data-menu-sheet>
    <ul>
      <li><a href="${l.guide}">${t.nav.guide} ${icon("arrow")}</a></li>
      <li><a href="${l.api}">${t.nav.api} ${icon("arrow")}</a></li>
      <li><a href="${l.security}">${t.nav.security} ${icon("arrow")}</a></li>
      <li><a href="${l.github}" rel="noopener">${t.nav.github} ${icon("external")}</a></li>
    </ul>
    <div class="nav__sheet-foot">
      <button class="btn btn--secondary" type="button" data-search-open>${icon("search")} ${t.nav.search}</button>
      <a class="btn btn--secondary" href="${other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a>
    </div>
  </div>
</header>`;
}

export function promoHtml(lang, depth) {
  const t = ui[lang];
  const l = links(lang, depth);
  return `<div class="promo"><div class="wrap promo__inner"><span class="promo__dot" aria-hidden="true"></span><span>${t.promo.text}</span><a href="${l.guide}#release">${t.promo.link} ${icon("arrow")}</a></div></div>`;
}

export function sunsetHtml() {
  return `<div class="sunset" aria-hidden="true"></div>`;
}

export function footerHtml(lang, depth) {
  const t = ui[lang];
  const l = links(lang, depth);
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="brand" href="${l.home}">
          <svg class="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2.5 16C7.2 9.2 11.7 6 16 6s8.8 3.2 13.5 10C24.8 22.8 20.3 26 16 26S7.2 22.8 2.5 16Z" stroke="currentColor" stroke-width="2.1"/><circle cx="16" cy="16" r="4.2" fill="#fa520f"/><circle cx="16" cy="16" r="1.4" fill="#fff8e0"/></svg>
          <span class="brand__word">${t.brand}<b>_</b></span>
        </a>
        <p class="footer__blurb">${t.footer.blurb}</p>
      </div>
      <div class="footer__col">
        <h3>${t.footer.product}</h3>
        <ul>
          <li><a href="${l.guide}">${t.footer.guide}</a></li>
          <li><a href="${l.api}">${t.footer.api}</a></li>
          <li><a href="${l.guide}#compatibility">${t.footer.compatibility}</a></li>
          <li><a href="${l.guide}#release">${t.footer.status}</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3>${t.footer.project}</h3>
        <ul>
          <li><a href="${l.github}" rel="noopener">${t.footer.source}</a></li>
          <li><a href="https://github.com/motaz-darawsha/netra-api/issues" rel="noopener">${t.footer.issues}</a></li>
          <li><a href="https://github.com/motaz-darawsha/netra-api/security/advisories" rel="noopener">${t.footer.advisories}</a></li>
          <li><a href="https://github.com/motaz-darawsha/netra-api-docs" rel="noopener">${t.footer.docsSource}</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3>${t.footer.legal}</h3>
        <ul>
          <li><a href="https://github.com/motaz-darawsha/netra-api/blob/main/LICENSE" rel="noopener">${t.footer.license}</a></li>
          <li><a href="${l.guide}#security">${t.footer.security}</a></li>
          <li><a href="https://github.com/motaz-darawsha/netra-api-docs/blob/main/DESIGN.md" rel="noopener">${lang === "en" ? "Design system" : "نظام التصميم"}</a></li>
          <li><a href="${l.api}#errors">${lang === "en" ? "Error reference" : "مرجع الأخطاء"}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2026 Netra · ${t.footer.rights}</span>
      <span>${lang === "en" ? "Photographs via Unsplash · Illustrations via" : "الصور عبر Unsplash · الرسوم عبر"} <a href="https://kitbitz.art" rel="noopener">Kitbitz</a> (CC0)</span>
      <span>${t.footer.note}</span>
      <span class="footer__license"><i aria-hidden="true"></i> Apache-2.0</span>
    </div>
  </div>
</footer>`;
}

function searchDialog(lang) {
  const t = ui[lang];
  return `<dialog class="search-dialog" data-search-dialog aria-label="${t.search.title}">
  <div class="search-dialog__box">
    ${icon("search")}
    <input class="search-dialog__input" type="search" autocomplete="off" spellcheck="false" placeholder="${t.search.placeholder}" aria-label="${t.search.title}" data-search-input>
    <button class="search-dialog__close" type="button" data-search-close>Esc</button>
  </div>
  <div class="search-dialog__results" data-search-results>
    <p class="search-dialog__hint">${t.search.empty}</p>
  </div>
  <div class="search-dialog__foot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${lang === "en" ? "to move" : "للتنقل"}</span><span><kbd>↵</kbd> ${lang === "en" ? "to open" : "للفتح"}</span><span><kbd>esc</kbd> ${lang === "en" ? "to close" : "للإغلاق"}</span></div>
</dialog>`;
}

export function layout({
  lang,
  depth,
  active,
  suffix,
  title,
  description,
  content,
  searchIndex,
  canonical,
  pageClass = "",
}) {
  const t = ui[lang];
  const l = links(lang, depth);
  const other =
    lang === "en"
      ? `${"../".repeat(depth)}ar/${suffix}`
      : `${"../".repeat(depth)}${suffix}`;
  const fontPreload =
    lang === "en"
      ? `<link rel="preload" href="${l.asset("fonts/instrument-serif-400-normal-latin.woff2")}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${l.asset("fonts/inter-400-normal-latin.woff2")}" as="font" type="font/woff2" crossorigin>`
      : `<link rel="preload" href="${l.asset("fonts/noto-naskh-arabic-400-normal-arabic.woff2")}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${l.asset("fonts/ibm-plex-sans-arabic-400-normal-arabic.woff2")}" as="font" type="font/woff2" crossorigin>`;
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}" data-theme="dark" class="${pageClass}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#141110">
  <meta name="color-scheme" content="dark">
  <link rel="canonical" href="https://motaz-darawsha.github.io/netra-api-docs/${canonical}">
  <link rel="alternate" hreflang="en" href="https://motaz-darawsha.github.io/netra-api-docs/${lang === "en" ? canonical : canonical.replace(/^ar\//, "")}">
  <link rel="alternate" hreflang="ar" href="https://motaz-darawsha.github.io/netra-api-docs/ar/${lang === "ar" ? canonical.replace(/^ar\//, "") : canonical}">
  <link rel="alternate" hreflang="x-default" href="https://motaz-darawsha.github.io/netra-api-docs/${canonical.replace(/^ar\//, "")}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="https://motaz-darawsha.github.io/netra-api-docs/${canonical}">
  <meta property="og:site_name" content="Netra API documentation">
  <meta property="og:image" content="https://motaz-darawsha.github.io/netra-api-docs/assets/brand/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="https://motaz-darawsha.github.io/netra-api-docs/assets/brand/og.png">
  <link rel="icon" href="${l.asset("brand/favicon.svg")}" type="image/svg+xml">
  ${fontPreload}
  <link rel="stylesheet" href="${l.asset("site.css")}">
  <script>document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('is-ready')},1100)</script>
  <script defer src="${l.asset("site.js")}"></script>
</head>
<body data-lang="${lang}" data-page="${active}">
  <a class="skip-link" href="#main">${t.nav.skip}</a>
  ${promoHtml(lang, depth)}
  ${navHtml({ lang, depth, active, suffix })}
  <div class="scroll-progress" aria-hidden="true"><i data-progress></i></div>
  ${content}
  ${sunsetHtml()}
  ${footerHtml(lang, depth)}
  ${searchDialog(lang)}
  <script type="application/json" id="search-data">${JSON.stringify(searchIndex).replaceAll("</", "<\\/")}</script>
  <script>window.__NETRA_LANG__=${JSON.stringify(lang)};window.__NETRA_OTHER__=${JSON.stringify(other)};window.__NETRA_BASE__=${JSON.stringify(l.asset(""))};</script>
</body>
</html>`;
}

export function docsHero({ lang, eyebrow, title, lead, side }) {
  const labels = ui[lang].labels;
  return `<section class="docs-hero"><div class="wrap docs-hero__inner">
  <div>
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(title)}</h1>
    <p class="docs-hero__lead">${esc(lead)}</p>
    <p class="docs-hero__meta"><span>v1.0.0</span><span>${lang === "en" ? "Updated 2026-12-04" : "حُدّث 2026-12-04"}</span><span>Apache-2.0</span></p>
  </div>
  <aside class="docs-hero__side" aria-label="${lang === "en" ? "At a glance" : "باختصار"}">
    ${side.map(([k, v]) => `<p><span>${esc(k)}</span><b dir="ltr">${esc(v)}</b></p>`).join("")}
  </aside>
</div></section>`;
}

export function sidebar({ lang, groups, note }) {
  const t = ui[lang];
  return `<aside class="sidebar" aria-label="${t.labels.onThisPage}">
  ${groups
    .map(
      (g) => `<div class="sidebar__group">
    <p class="sidebar__title">${esc(g.title)}</p>
    <ul>${g.links.map(([href, label, current]) => `<li><a href="${href}"${current ? ' aria-current="true"' : ""}>${esc(label)}</a></li>`).join("")}</ul>
  </div>`,
    )
    .join("")}
  ${note ? `<div class="sidebar__note"><b>${esc(note.title)}</b>${esc(note.text)}</div>` : ""}
</aside>`;
}

export function tocMobile(groups, lang) {
  const t = ui[lang];
  return `<details class="toc-mobile">
  <summary>${t.labels.onThisPage} ${icon("chevron")}</summary>
  <ul>${groups.flatMap((g) => g.links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`)).join("")}</ul>
</details>`;
}
