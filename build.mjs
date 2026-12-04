import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages } from "./src/data/pages.mjs";
import { ui } from "./src/data/ui.mjs";
import { endpoints, errorDocs } from "./src/data/endpoints.mjs";
import { homeTemplate } from "./src/templates/home.mjs";
import { guideTemplate } from "./src/templates/guide.mjs";
import { apiTemplate } from "./src/templates/api.mjs";
import { layout } from "./src/ui.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = __dirname;
const GENERATED = ["index.html", "404.html", "robots.txt", "sitemap.xml", ".nojekyll", "guide", "api", "ar", "assets"];

function write(rel, content) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function searchIndex(lang, depth) {
  const localDepth = lang === "en" ? depth : depth - 1;
  const up = "../".repeat(Math.max(0, localDepth));
  const labels = ui[lang].search.pages;
  const out = [];
  const add = (page, title, desc, hash, keywords = "") => {
    const base = page === "home" ? "index.html" : `${page}/`;
    out.push({
      p: labels[page],
      t: title,
      d: desc,
      h: `${up}${base}${hash}`,
      k: keywords,
    });
  };

  const h = pages[lang].home;
  add("home", h.titleLines.join(" "), h.lead, "#top", "overview api rest paper velocity json");
  add("home", h.editions.title, h.editions.lead, "#editions", "paper velocity editions port 8765 8766");
  add("home", h.preview.title, h.preview.lead, "#preview", "request response status players health json");
  add("home", h.promise.title, h.promise.lead, "#envelope", "meta observedAt generatedAt dataAgeMs freshness stale");
  add("home", h.readonly.title, h.readonly.lead, "#read-only", "security read-only bearer ip write");
  add("home", h.start.title, h.start.lead, "#start", "install quick start curl key bearer");

  const g = pages[lang].guide;
  add("guide", g.titleText, g.lead, "#", "install guide authentication key listener");
  for (const s of g.sections) {
    const firstP = s.blocks.find((b) => b.t === "p");
    const text = firstP ? firstP.html.replace(/<[^>]+>/g, "") : s.title;
    add("guide", s.title, text, `#${s.id}`, s.nav);
  }

  const a = pages[lang].api;
  add("api", a.titleText, a.lead, "#", "api reference routes fields");
  for (const e of endpoints) {
    add("api", `GET ${e.path}`, e.summary[lang], `#${e.id}`, `${e.path} ${e.group} ${e.platforms.join(" ")}`);
  }
  add("api", a.errorsTitle, a.errorsLead, "#errors", "errors status 401 404 429 500 503");
  add("api", a.limitsTitle, a.limits.map(([k, v]) => `${k}: ${v}`).join(" · "), "#limits", "limits rate pagination");
  add("api", a.envelopeTitle, a.envelopeText, "#envelope", "meta envelope freshness");

  return out;
}

function page({ lang, depth, active, suffix, file, title, description, content }) {
  const canonical = (lang === "ar" ? "ar/" : "") + file;
  write(
    path.posix.join(lang === "ar" ? "ar" : "", file),
    layout({
      lang,
      depth,
      active,
      suffix,
      title,
      description,
      content,
      canonical,
      searchIndex: searchIndex(lang, depth),
    }),
  );
}

function buildPageSet(lang) {
  const depthBase = lang === "ar" ? 1 : 0;
  const home = pages[lang].home;
  page({
    lang,
    depth: depthBase,
    active: "home",
    suffix: "",
    file: "index.html",
    title: home.title,
    description: home.description,
    content: homeTemplate({ lang, data: home, depth: depthBase }),
  });
  const guide = pages[lang].guide;
  page({
    lang,
    depth: depthBase + 1,
    active: "guide",
    suffix: "guide/",
    file: "guide/index.html",
    title: guide.title,
    description: guide.description,
    content: guideTemplate({ lang, data: guide, depth: depthBase + 1 }),
  });
  const api = pages[lang].api;
  page({
    lang,
    depth: depthBase + 1,
    active: "api",
    suffix: "api/",
    file: "api/index.html",
    title: api.title,
    description: api.description,
    content: apiTemplate({ lang, data: api, depth: depthBase + 1 }),
  });
}

function notFound() {
  const lang = "en";
  const content = `<main id="main"><section class="docs-hero"><div class="wrap docs-hero__inner"><div><p class="eyebrow">404</p><h1>This route does not exist.</h1><p class="docs-hero__lead">The path you requested is not part of this documentation. The API itself returns a JSON error with a request ID; this page does not.</p></div><aside class="docs-hero__side"><p><span>Status</span><b>404</b></p><p><span>Shape</span><b>NOT_FOUND</b></p><p><span>Next</span><b>Guide</b></p></aside></div></section><section class="section"><div class="wrap"><div class="btn-row"><a class="btn btn--primary" href="index.html">Open the overview</a><a class="btn btn--secondary" href="guide/">Read the guide</a><a class="btn btn--secondary" href="api/">Open API reference</a></div></div></section></main>`;
  write(
    "404.html",
    layout({
      lang,
      depth: 0,
      active: "",
      suffix: "",
      title: "404 — route not found | Netra API",
      description: "This documentation route does not exist.",
      content,
      canonical: "404.html",
      searchIndex: searchIndex("en", 0),
    }),
  );
}

function sitemap() {
  const base = "https://motaz-darawsha.github.io/netra-api-docs/";
  const urls = [
    "",
    "guide/",
    "api/",
    "ar/",
    "ar/guide/",
    "ar/api/",
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${base}${u}</loc><changefreq>weekly</changefreq><priority>${u === "" ? "1.0" : "0.8"}</priority></url>`)
    .join("\n")}\n</urlset>\n`;
}

for (const name of GENERATED) fs.rmSync(path.join(DIST, name), { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

buildPageSet("en");
buildPageSet("ar");
notFound();

fs.cpSync(path.join(__dirname, "src/assets"), path.join(DIST, "assets"), { recursive: true });
fs.writeFileSync(path.join(DIST, ".nojekyll"), "");
fs.writeFileSync(
  path.join(DIST, "robots.txt"),
  "User-agent: *\nAllow: /\nSitemap: https://motaz-darawsha.github.io/netra-api-docs/sitemap.xml\n",
);
fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap());

const count = endpoints.length;
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else files.push(path.relative(DIST, p));
  }
}
for (const name of ["index.html", "404.html", "guide", "api", "ar", "assets", "robots.txt", "sitemap.xml"]) {
  const p = path.join(DIST, name);
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) walk(p);
  else if (fs.existsSync(p)) files.push(name);
}
console.log(`Built ${files.length} files at the repository root.`);
console.log(`Pages: 6 · endpoints: ${count} · errors: ${errorDocs.length}`);
console.log(files.filter((f) => f.endsWith(".html")).sort().join("\n"));
