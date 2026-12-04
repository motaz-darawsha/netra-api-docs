import { icon, codeBlock, docsHero, sidebar, tocMobile, jsonHighlight, copyButton, esc, highlight } from "../ui.mjs";
import { feedback } from "./partials.mjs";
import { ui } from "../data/ui.mjs";
import { endpoints, errorDocs } from "../data/endpoints.mjs";

const statusText = {
  200: "OK",
  400: "Bad Request",
  401: "Unauthorized",
  404: "Not Found",
  405: "Method Not Allowed",
  413: "Payload Too Large",
  429: "Too Many Requests",
  500: "Internal Server Error",
  503: "Service Unavailable",
};

const platformLabel = {
  both: { en: "Both editions", ar: "النسختان" },
  paper: { en: "Paper only", ar: "Paper فقط" },
  velocity: { en: "Velocity only", ar: "Velocity فقط" },
};

function requestCode(lang, ep, variant) {
  const auth = ep.auth !== false;
  const key = "$NETRA_KEY";
  const url = `"{{BASE}}${ep.examplePath}"`;
  if (variant === "js") {
    return `const res = await fetch(${url}, {\n  headers: {${auth ? ` Authorization: \`Bearer \${process.env.NETRA_KEY}\` ` : ""}}\n});\nif (!res.ok) throw new Error(await res.text());\nconst body = await res.json();\nconsole.log(body${ep.group === "health" ? "" : ".data"});`;
  }
  if (variant === "py") {
    return `import os\nimport requests\n\nres = requests.get(\n    f"{os.environ['NETRA_URL']}${ep.examplePath}",\n    headers={${auth ? `"Authorization": f"Bearer {os.environ['NETRA_KEY']}"` : ""}},\n    timeout=10,\n)\nres.raise_for_status()\nprint(res.json()${ep.group === "health" ? "" : '["data"]'})`;
  }
  return `curl --silent --show-error \\\n${auth ? `  --header "Authorization: Bearer ${key}" \\\n` : ""}  ${url}`;
}

function statusClass(status) {
  if (status >= 500) return "status--5xx";
  if (status >= 400) return "status--4xx";
  return "status--2xx";
}

function responsePanel(lang, ep, r) {
  const t = ui[lang];
  return `<div class="response-panel" data-copy-scope>
    <div class="response-panel__head">
      <span class="status ${statusClass(r.status)}">${r.status} ${statusText[r.status] || ""}</span>
      <span>application/json</span>
      ${copyButton(lang)}
    </div>
    <pre dir="ltr"><code>${jsonHighlight(r.body)}</code></pre>
    ${r.note ? `<div class="response-panel__note">${esc(r.note[lang])}</div>` : ""}
  </div>`;
}

function requestPanel(lang, ep) {
  const variants = [
    ["curl", "cURL"],
    ["js", "JavaScript"],
    ["py", "Python"],
  ];
  return `<div class="panel">
    <p class="panel__label"><span>${ui[lang].labels.request}</span><code dir="ltr">GET ${esc(ep.examplePath)}</code></p>
    <div class="code-tabs" role="tablist" aria-label="${ui[lang].labels.request}">
      ${variants.map(([id, label], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-req-tab="${id}" data-target="req-${ep.id}-${id}">${label}</button>`).join("")}
    </div>
    ${variants
      .map(
        ([id], i) => `<div data-req-panel="${id}" data-owner="req-${ep.id}-${id}" class="${i === 0 ? "is-active" : ""}">
      <div class="exchange" data-copy-scope>
        <div class="exchange__head"><span class="exchange__dots"><i></i><i></i><i></i></span><span class="method method--get">GET</span><span class="exchange__route" dir="ltr">${esc(ep.examplePath)}</span>${copyButton(lang)}</div>
        <div class="exchange__body"><pre class="exchange__code" dir="ltr"><code>${highlight(requestCode(lang, ep, id), id === "js" ? "js" : id === "py" ? "py" : "shell")}</code></pre></div>
      </div>
    </div>`,
      )
      .join("")}
  </div>`;
}

function paramsTable(lang, ep) {
  if (!ep.params.length) return "";
  return `<div class="params">
    <h3>${ui[lang].labels.parameters}</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>${ui[lang].labels.name}</th><th>${lang === "en" ? "In" : "الموقع"}</th><th>${ui[lang].labels.type}</th><th>${ui[lang].labels.required}</th><th>${ui[lang].labels.default}</th><th>${ui[lang].labels.description}</th></tr></thead>
      <tbody>${ep.params
        .map(
          (p) =>
            `<tr><td>${esc(p.name)}</td><td>${p.where}</td><td>${esc(p.type)}</td><td>${p.required ? (lang === "en" ? "Yes" : "نعم") : (lang === "en" ? "No" : "لا")}</td><td><code>${esc(p.def)}</code></td><td>${esc(p.desc[lang])}</td></tr>`,
        )
        .join("")}</tbody>
    </table></div>
  </div>`;
}

function fieldsTable(lang, ep) {
  if (!ep.fields.length) return "";
  return `<div class="params">
    <h3>${ui[lang].labels.fields}</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>${ui[lang].labels.name}</th><th>${ui[lang].labels.type}</th><th>${ui[lang].labels.description}</th></tr></thead>
      <tbody>${ep.fields.map((f) => `<tr><td>${esc(f.name)}</td><td><code>${esc(f.type)}</code></td><td>${esc(f.desc[lang])}</td></tr>`).join("")}</tbody>
    </table></div>
  </div>`;
}

function endpointBadges(lang, ep) {
  const platform = ep.platforms.length === 2 ? "both" : ep.platforms[0];
  const cls = platform === "both" ? "badge--cream" : platform === "paper" ? "badge--dark" : "badge--orange";
  return `<div class="endpoint__badges">
    <span class="badge ${cls}">${platformLabel[platform][lang]}</span>
    ${ep.auth === false ? `<span class="badge badge--outline">${lang === "en" ? "No auth" : "بلا مصادقة"}</span>` : `<span class="badge badge--outline">Bearer</span>`}
  </div>`;
}

function endpointCard(lang, ep) {
  const hasResponseTabs = ep.responses.length > 1;
  return `<article class="endpoint" id="${ep.id}" data-platforms="${ep.platforms.join(" ")}">
    <header class="endpoint__head">
      <span class="method method--get">GET</span>
      <div class="endpoint__titles">
        <h3 class="endpoint__path" dir="ltr">${esc(ep.path)}</h3>
        <p class="endpoint__summary">${esc(ep.summary[lang])}</p>
      </div>
      ${endpointBadges(lang, ep)}
    </header>
    <div class="endpoint__body">
      <p class="endpoint__desc">${esc(ep.desc[lang])}</p>
      ${paramsTable(lang, ep)}
      <div class="endpoint__grid">
        ${requestPanel(lang, ep)}
        <div class="panel">
          <p class="panel__label"><span>${ui[lang].labels.response}</span><span>JSON</span></p>
          ${
            hasResponseTabs
              ? `<div class="status-tabs" role="tablist" aria-label="${ui[lang].labels.status}">
            ${ep.responses
              .map(
                (r, i) =>
                  `<button class="status-tab" type="button" role="tab" aria-selected="${i === 0}" data-status-tab="${r.status}" data-owner="status-${ep.id}">${r.status}</button>`,
              )
              .join("")}
          </div>
          <div data-status-set="status-${ep.id}">
            ${ep.responses
              .map(
                (r, i) =>
                  `<div data-status-panel="${r.status}" class="${i === 0 ? "is-active" : ""}">${responsePanel(lang, ep, r)}</div>`,
              )
              .join("")}
          </div>`
              : responsePanel(lang, ep, ep.responses[0])
          }
        </div>
      </div>
      ${fieldsTable(lang, ep)}
      ${ep.notes.map((n) => `<p class="endpoint__note">${esc(n[lang])}</p>`).join("")}
    </div>
  </article>`;
}

export function apiTemplate({ lang, data, depth }) {
  const t = data;
  const prefix = "../".repeat(depth);
  const groups = [
    {
      title: lang === "en" ? "Routes" : "المسارات",
      links: [
        ["#routes", lang === "en" ? "All routes" : "كل المسارات"],
        ["#group-core", t.groups.core.title],
        ["#group-paper", t.groups.paper.title],
        ["#group-velocity", t.groups.velocity.title],
        ["#group-health", t.groups.health.title],
      ],
    },
    {
      title: lang === "en" ? "Contract" : "العقد",
      links: [
        ["#envelope", t.envelopeTitle],
        ["#errors", t.errorsTitle],
        ["#limits", t.limitsTitle],
        [`${prefix}guide/#authentication`, lang === "en" ? "Authentication" : "المصادقة"],
      ],
    },
  ];

  const note = {
    title: lang === "en" ? "Try it locally" : "جرّبها محليًا",
    text:
      lang === "en"
        ? "The API is loopback-only by default. Start a local server, then replace the base URL above."
        : "الواجهة على loopback افتراضيًا. شغّل سيرفرًا محليًا ثم استبدل عنوان الأساس أعلاه.",
  };

  const paperRoutes = endpoints.filter((e) => e.group !== "health" && e.platforms.includes("paper")).length;
  const velocityRoutes = endpoints.filter((e) => e.group !== "health" && e.platforms.includes("velocity")).length;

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
      <div class="prose" style="max-width:none">
        <h2 id="routes">${esc(t.intro.title)}</h2>
        <p>${t.intro.html}</p>
      </div>

      <div class="platform" data-api-control>
        <div class="platform__head">
          <p class="platform__label">${ui[lang].labels.platform}</p>
          <div class="pill-tabs" role="tablist" aria-label="${ui[lang].labels.platform}">
            <button class="pill-tab" type="button" role="tab" aria-selected="true" data-api-platform="paper">Paper <span class="pill-tab__count">${paperRoutes}</span></button>
            <button class="pill-tab" type="button" role="tab" aria-selected="false" data-api-platform="velocity">Velocity <span class="pill-tab__count">${velocityRoutes}</span></button>
          </div>
          <span style="font-size:12px;color:var(--steel)" data-api-count>${lang === "en" ? "Showing Paper endpoints" : "عرض نقاط Paper"}</span>
        </div>
        <div class="base-bar">
          <label for="base-url">${ui[lang].labels.baseUrl}</label>
          <input id="base-url" type="text" inputmode="url" spellcheck="false" value="http://127.0.0.1:8765" data-base-url>
          <span style="font-size:11px;color:var(--steel)">${lang === "en" ? "Used in every request example on this page." : "يُستخدم في كل أمثلة الطلبات في هذه الصفحة."}</span>
        </div>
      </div>

      <section class="m-playground" data-playground aria-labelledby="playground-title">
        <div class="m-playground__head">
          <div>
            <p class="m-kicker">${lang === "en" ? "Simulated request" : "طلب محاكى"}</p>
            <h2 class="m-playground__title" id="playground-title">${lang === "en" ? "Send a request without a server." : "أرسل طلبًا بلا سيرفر."}</h2>
          </div>
          <span class="m-playground__badge"><span class="dot-live"></span>${lang === "en" ? "local preview" : "معاينة محلية"}</span>
        </div>
        <div class="m-playground__bar">
          <span class="method method--get">GET</span>
          <label class="sr-only" for="play-route">${lang === "en" ? "Route" : "المسار"}</label>
          <select id="play-route" data-play-route></select>
          <button class="btn btn--primary" type="button" data-play-send>${lang === "en" ? "Send request" : "أرسل الطلب"}</button>
          <span class="m-playground__base" data-play-base dir="ltr">http://127.0.0.1:8765</span>
        </div>
        <div class="m-playground__grid">
          <div class="m-terminal" data-copy-scope>
            <div class="m-terminal__bar"><span class="m-console__dots"><i></i><i></i><i></i></span><span>${lang === "en" ? "Request" : "الطلب"}</span>${copyButton(lang)}</div>
            <pre dir="ltr"><code data-play-curl></code></pre>
          </div>
          <div class="m-terminal m-terminal--response" data-copy-scope>
            <div class="m-terminal__bar"><span class="m-console__dots"><i></i><i></i><i></i></span><span>${lang === "en" ? "Response" : "الاستجابة"}</span><span class="m-playground__status" data-play-status>Idle</span>${copyButton(lang)}</div>
            <pre dir="ltr"><code data-play-response>${lang === "en" ? "Press Send request to preview the payload." : "اضغط أرسل الطلب لمعاينة الحمولة."}</code></pre>
          </div>
        </div>
        <p class="m-playground__note">${lang === "en" ? "Simulated locally. Netra runs on your server; this page never calls a live API." : "محاكاة محلية. تعمل Netra على سيرفرك؛ هذه الصفحة لا تستدعي واجهة حية."}</p>
      </section>

      <script type="application/json" id="playground-data">${JSON.stringify(
        endpoints.map((e) => ({
          id: e.id,
          path: e.examplePath,
          platforms: e.platforms,
          auth: e.auth !== false,
          body: e.responses[0].body,
        })),
      ).replaceAll("</", "<\/")}</script>

      <div id="api-groups">
        ${Object.entries(t.groups)
          .map(([gid, g]) => {
            const list = endpoints.filter((e) => e.group === gid);
            return `<section class="api-group" id="group-${gid}" data-group="${gid}">
            <h2>${esc(g.title)}</h2>
            <p class="callout">${esc(g.note)}</p>
            ${list.map((e) => endpointCard(lang, e)).join("")}
          </section>`;
          })
          .join("")}
      </div>

      <section class="api-group" id="errors" data-group="errors">
        <h2>${esc(t.errorsTitle)}</h2>
        <p>${esc(t.errorsLead)}</p>
        <div class="table-wrap"><table>
          <thead><tr><th>${ui[lang].labels.name}</th><th>${ui[lang].labels.type}</th><th>${ui[lang].labels.description}</th></tr></thead>
          <tbody>${t.errorsFields.map(([n, ty, d]) => `<tr><td><code>${esc(n)}</code></td><td><code>${esc(ty)}</code></td><td>${esc(d)}</td></tr>`).join("")}</tbody>
        </table></div>
        <div class="grid grid--2" style="margin-top:24px">
          ${errorDocs
            .map(
              (e) => `<div class="card" style="padding:20px">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="status ${statusClass(e.status)}">${e.status}</span><code style="font-size:11px;color:var(--primary-deep)">${e.code}</code></div>
            <p class="card__text" style="margin-bottom:14px">${esc(e[lang])}</p>
            <div class="response-panel" data-copy-scope>
              <div class="response-panel__head"><span class="status ${statusClass(e.status)}">${e.status} ${statusText[e.status] || ""}</span>${copyButton(lang)}</div>
              <pre dir="ltr" style="max-height:180px"><code>${jsonHighlight(e.body)}</code></pre>
            </div>
          </div>`,
            )
            .join("")}
        </div>
      </section>

      <section class="api-group" id="limits" data-group="limits">
        <h2>${esc(t.limitsTitle)}</h2>
        <div class="status-grid">
          ${t.limits.map(([k, v]) => `<div class="status-item"><code>${esc(k)}</code><span>${esc(v)}</span></div>`).join("")}
        </div>
      </section>

      <section class="api-group" id="envelope" data-group="envelope">
        <h2>${esc(t.envelopeTitle)}</h2>
        <p>${esc(t.envelopeText)}</p>
        ${codeBlock({
          lang,
          label: lang === "en" ? "Success envelope" : "غلاف النجاح",
          code: JSON.stringify(
            {
              meta: {
                apiVersion: "v1",
                observedAt: "2026-12-04T19:42:06.118Z",
                generatedAt: "2026-12-04T19:42:06.402Z",
                dataAgeMs: 284,
                freshness: "FRESH",
              },
              data: { edition: "PAPER", serverName: "survival", onlinePlayers: 12, maxPlayers: 100 },
            },
            null,
            2,
          ),
          codeLang: "json",
        })}
      </section>

      ${feedback(lang)}
    </div>
  </div>
</main>`;
}
