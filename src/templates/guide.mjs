import { icon, codeBlock, docsHero, sidebar, tocMobile, esc } from "../ui.mjs";
import { feedback } from "./partials.mjs";
import { ui } from "../data/ui.mjs";

function codeLangFor(code) {
  const s = code.trim();
  if (s.startsWith("{") || s.startsWith("[")) return "json";
  if (s.includes("import ") || s.includes("print(")) return "py";
  return "shell";
}

function renderBlocks(lang, blocks, sectionId) {
  return blocks
    .map((b) => {
      if (b.t === "p") return `<p>${b.html}</p>`;
      if (b.t === "h3") return `<h3>${b.html}</h3>`;
      if (b.t === "ul") return `<ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      if (b.t === "ol") return `<ol>${b.items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
      if (b.t === "table")
        return `<div class="table-wrap"><table><thead><tr>${b.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows
          .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`;
      if (b.t === "code")
        return codeBlock({ lang, label: b.label, code: b.code, codeLang: codeLangFor(b.code) });
      if (b.t === "callout")
        return `<div class="callout ${b.tone === "orange" ? "callout--orange" : b.tone === "dark" ? "callout--dark" : ""}">
          <div class="callout__title">${icon(b.tone === "dark" ? "shield" : "info")} ${esc(b.title)}</div>
          <div>${b.html}</div>
        </div>`;
      if (b.t === "platforms") {
        const tabs = [
          ["paper", "Paper", b.paper],
          ["velocity", "Velocity", b.velocity],
        ];
        return `<div class="platform" data-tabs>
          <div class="platform__head">
            <p class="platform__label">${lang === "en" ? "Choose the edition" : "اختر النسخة"}</p>
            <div class="pill-tabs" role="tablist" aria-label="${lang === "en" ? "Edition" : "النسخة"}">
              ${tabs
                .map(
                  ([id, label], i) =>
                    `<button class="pill-tab" type="button" role="tab" id="${sectionId}-tab-${id}" aria-controls="${sectionId}-panel-${id}" aria-selected="${i === 0}" data-tab="${id}">${label}</button>`,
                )
                .join("")}
            </div>
          </div>
          <div class="platform__panels">
            ${tabs
              .map(
                ([id, , inner], i) =>
                  `<div role="tabpanel" id="${sectionId}-panel-${id}" aria-labelledby="${sectionId}-tab-${id}" data-panel="${id}" class="${i === 0 ? "is-active" : ""}">${renderBlocks(lang, inner, `${sectionId}-${id}`)}</div>`,
              )
              .join("")}
          </div>
        </div>`;
      }
      return "";
    })
    .join("\n");
}

export function guideTemplate({ lang, data, depth }) {
  const t = data;
  const prefix = "../".repeat(depth);
  const groups = [
    {
      title: lang === "en" ? "Guide" : "الدليل",
      links: t.sections.map((s) => [`#${s.id}`, s.nav]),
    },
    {
      title: lang === "en" ? "Reference" : "المرجع",
      links: [
        [`${prefix}api/`, ui[lang].nav.api],
        [`${prefix}api/#errors`, lang === "en" ? "Error reference" : "مرجع الأخطاء"],
        [`${prefix}api/#envelope`, lang === "en" ? "Response envelope" : "غلاف الاستجابة"],
      ],
    },
  ];

  const note = {
    title: lang === "en" ? "Release gate" : "بوابة الإصدار",
    text:
      lang === "en"
        ? "Netra 1.0.0 is a limited preview. Do not describe it as production-ready."
        : "Netra 1.0.0 معاينة محدودة. لا تصفها بأنها جاهزة للإنتاج.",
  };

  return `<main id="main">
  ${docsHero({
    lang,
    eyebrow: t.eyebrow,
    title: t.titleText,
    lead: t.lead,
    side: t.side,
  })}
  <div class="wrap docs">
    ${sidebar({ lang, groups, note })}
    <div class="docs__main">
      ${tocMobile(groups, lang)}
      <div class="prose">
        ${t.sections
          .map(
            (s) => `<section aria-labelledby="${s.id}-title">
          <h2 id="${s.id}"><a class="anchor" href="#${s.id}" aria-hidden="true" tabindex="-1">#</a>${esc(s.title)}</h2>
          ${renderBlocks(lang, s.blocks, s.id)}
        </section>`,
          )
          .join("")}
        <hr>
        ${feedback(lang)}
        <p style="font-size:13px;color:var(--steel)">${
          lang === "en"
            ? `This guide presents the v1 behaviour of Netra 1.0.0. The normative contract is the <a href="https://github.com/motaz-darawsha/netra-api/blob/main/docs/openapi.yaml">OpenAPI 3.1 file</a>.`
            : `يعرض هذا الدليل سلوك v1 في Netra 1.0.0. العقد المعياري هو <a href="https://github.com/motaz-darawsha/netra-api/blob/main/docs/openapi.yaml">ملف OpenAPI 3.1</a>.`
        }</p>
      </div>
    </div>
  </div>
</main>`;
}
