import { icon, codeBlock, jsonHighlight, copyButton, esc, highlight, links } from "../ui.mjs";
import { ui } from "../data/ui.mjs";
import { endpoints } from "../data/endpoints.mjs";

const statusBody = endpoints.find((e) => e.id === "status").responses[0].body;
const playersBody = endpoints.find((e) => e.id === "players").responses[0].body;
const healthBody = endpoints.find((e) => e.id === "server-health").responses[0].body;

const previews = {
  status: {
    path: "/api/v1/status",
    request:
      'curl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "{{BASE}}/api/v1/status"',
    body: statusBody,
  },
  players: {
    path: "/api/v1/players?limit=2",
    request:
      'curl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "{{BASE}}/api/v1/players?limit=2&offset=0"',
    body: playersBody,
  },
  health: {
    path: "/api/v1/servers/lobby/health",
    request:
      'curl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "{{BASE}}/api/v1/servers/lobby/health"',
    body: healthBody,
  },
};

const copy = {
  en: {
    rail: "Eight routes. One envelope.",
    railNote: "Every path below is GET-only.",
    consoleLabel: "netra / status",
    scroll: "Scroll to the contract",
    band: {
      kicker: "The snapshot model",
      title: ["Stop querying.", "Read the snapshot."],
      lead:
        "HTTP workers never call Paper or Velocity. They read one immutable snapshot, so a slow tick cannot stall a response and an HTTP burst cannot stall the server.",
      stats: [
        ["2", "s", "snapshot refresh"],
        ["5", "s", "before freshness turns STALE"],
        ["0", "", "write routes to secure"],
      ],
    },
    envelope: {
      kicker: "The envelope",
      title: "What every response promises.",
      lead:
        "Freshness is part of the contract. Hover a field to see where it lives in the payload.",
      fields: [
        ["observedAt", "ISO-8601 UTC", "When the platform snapshot was taken."],
        ["generatedAt", "ISO-8601 UTC", "When this HTTP response was built."],
        ["dataAgeMs", "integer", "Milliseconds between observation and response."],
        ["freshness", "FRESH | STALE", "STALE when the snapshot is older than five seconds."],
      ],
      hot: "Point at a field to trace it in the payload.",
    },
    system: {
      kicker: "The design system",
      title: "A warm system for cold JSON.",
      lead:
        "Mistral's palette, editorial display face and sober geometry carry the documentation. Cream surfaces sit beside a dark console; orange is reserved for action and attention.",
      type: ["PP Editorial Old", "84px · 1.05 · −1.5px"],
      radius: "8px buttons · 12px cards",
      palette: "fa520f · ffa110 · ffd900 · fff8e0 · 1f1f1f",
    },
    editions: {
      routeLabel: "Routes",
      read: "Open the reference",
    },
    dark: {
      kicker: "The security model",
      title: ["Read-only", "is the feature."],
      lead:
        "There is no remote administration surface to disable, because none was built. The API exposes presence, not control.",
      zero: "write routes",
      zeroNote: "No command, chat, inventory, world or permission surface.",
    },
    start: {
      kicker: "Quick start",
    },
    cta: {
      kicker: "The contract",
    },
  },
  ar: {
    rail: "ثمانية مسارات. غلاف واحد.",
    railNote: "كل مسار أدناه يقبل GET فقط.",
    consoleLabel: "netra / status",
    scroll: "انزل إلى العقد",
    band: {
      kicker: "نموذج اللقطة",
      title: ["توقّف عن الاستعلام.", "اقرأ اللقطة."],
      lead:
        "عمال HTTP لا يستدعون Paper أو Velocity أبدًا. يقرؤون لقطة واحدة غير قابلة للتغيير، فلا يعلّق بطء المنصة استجابة، ولا يعلّق اندفاع HTTP السيرفر.",
      stats: [
        ["2", "ث", "تحديث اللقطة"],
        ["5", "ث", "قبل أن تصبح الحداثة STALE"],
        ["0", "", "مسارات كتابة لتأمينها"],
      ],
    },
    envelope: {
      kicker: "الغلاف",
      title: "ما الذي تعد به كل استجابة.",
      lead:
        "الحداثة جزء من العقد. مرّر على حقل لترى موقعه في الحمولة.",
      fields: [
        ["observedAt", "ISO-8601 UTC", "وقت أخذ لقطة المنصة."],
        ["generatedAt", "ISO-8601 UTC", "وقت بناء استجابة HTTP هذه."],
        ["dataAgeMs", "integer", "المللي ثانية بين الرصد والاستجابة."],
        ["freshness", "FRESH | STALE", "تصبح STALE عندما تتجاوز اللقطة خمس ثوانٍ."],
      ],
      hot: "أشر إلى حقل لتتبعه في الحمولة.",
    },
    system: {
      kicker: "نظام التصميم",
      title: "نظام دافئ لـ JSON بارد.",
      lead:
        "تحمل لوحة Mistral والخط التحريري والهندسة الرصينة التوثيق. أسطح كريمية بجانب طرفية داكنة؛ والبرتقالي محجوز للفعل والانتباه.",
      type: ["PP Editorial Old", "84px · 1.05 · −1.5px"],
      radius: "أزرار 8px · بطاقات 12px",
      palette: "fa520f · ffa110 · ffd900 · fff8e0 · 1f1f1f",
    },
    editions: {
      routeLabel: "المسارات",
      read: "افتح المرجع",
    },
    dark: {
      kicker: "نموذج الأمان",
      title: ["القراءة فقط", "هي الميزة."],
      lead:
        "لا توجد واجهة إدارة عن بُعد لتعطيلها، لأنها لم تُبنَ. تعرض الواجهة الحضور، لا التحكم.",
      zero: "مسار كتابة",
      zeroNote: "لا أوامر ولا دردشة ولا جرد ولا عالم ولا صلاحيات.",
    },
    start: {
      kicker: "بداية سريعة",
    },
    cta: {
      kicker: "العقد",
    },
  },
};

export function homeTemplate({ lang, data, depth }) {
  const t = data;
  const c = copy[lang];
  const l = links(lang, depth);
  const asset = (p) => l.asset(p);
  const apiHref = `${l.api}#`;
  const guideHref = l.guide;

  const heroJson = jsonHighlight({
    meta: { apiVersion: "v1", freshness: "FRESH", dataAgeMs: 284 },
    data: { edition: "PAPER", serverName: "survival", onlinePlayers: 12, maxPlayers: 100 },
  });

  return `<main id="main">
  <section class="m-hero" data-hero>
    <div class="m-hero__media" aria-hidden="true">
      <img class="m-hero__img" src="${asset("img/1464822759023-fed622ff2c3b.jpg")}" width="2400" height="1600" alt="" data-parallax-bg fetchpriority="high" decoding="async">
      <div class="m-hero__grade"></div>
      <div class="m-hero__haze"></div>
      <div class="m-hero__sun"></div>
      <div class="m-hero__mist m-hero__mist--one"></div>
      <div class="m-hero__mist m-hero__mist--two"></div>
      <div class="m-hero__grain"></div>
      <div class="m-hero__fade"></div>
    </div>

    <div class="wrap m-hero__inner">
      <div class="m-hero__copy">
        <p class="m-eyebrow m-enter" style="--d:0ms"><span class="m-eyebrow__dot" aria-hidden="true"></span>${esc(t.eyebrow)}</p>
        <h1 class="m-hero__title">
          ${t.titleLines.map((line, i) => `<span class="m-hero__line"><span style="transition-delay:${i * 90}ms">${esc(line)}</span></span>`).join("")}
        </h1>
        <p class="m-hero__lead m-enter" style="--d:280ms">${esc(t.lead)}</p>
        <div class="m-hero__actions m-enter" style="--d:360ms">
          <a class="btn btn--dark" href="${guideHref}">${esc(ui[lang].actions.guide)} ${icon("arrow", "btn__arrow")}</a>
          <a class="btn btn--glass" href="${l.api}">${esc(ui[lang].actions.api)}</a>
        </div>
        <ul class="m-hero__facts m-enter" style="--d:440ms">
          ${t.facts.map((f) => `<li class="m-fact"><span class="m-fact__num" data-count="${f.n.replace(/[^0-9]/g, "")}" data-suffix="${esc(f.n.replace(/[0-9]/g, ""))}">${esc(f.n)}</span><span class="m-fact__label">${esc(f.l)}</span></li>`).join("")}
        </ul>
      </div>

      <div class="m-hero__side">
        <div class="m-hero__halo" aria-hidden="true"></div>
        <div class="m-console" data-tilt>
          <div class="m-console__bar">
            <span class="m-console__dots"><i></i><i></i><i></i></span>
            <span>${esc(c.consoleLabel)}</span>
            <span class="m-console__live"><span class="dot-live"></span>FRESH</span>
          </div>
          <div class="m-console__route"><span class="method method--get">GET</span><code dir="ltr">/api/v1/status</code><span class="m-console__ms">284 ms</span></div>
          <pre class="m-console__code" dir="ltr"><code>${heroJson}</code></pre>
          <div class="m-console__foot"><span>200 OK</span><span>application/json</span><span>no-store</span></div>
        </div>
        <div class="m-float m-float--a"><span class="dot-live"></span>${lang === "en" ? "snapshot 2 s" : "لقطة 2 ث"}</div>
        <div class="m-float m-float--b">${lang === "en" ? "0 writes" : "0 كتابة"}</div>
        <div class="m-float m-float--c">30 req/s</div>
      </div>
    </div>

    <a class="m-hero__scroll" href="#editions"><span>${esc(c.scroll)}</span><i aria-hidden="true"></i></a>
  </section>

  <div class="m-stripe" aria-hidden="true"></div>

  <section class="m-rail" aria-label="${esc(c.rail)}">
    <div class="wrap m-rail__inner">
      <div class="m-rail__label"><span class="m-rail__pulse" aria-hidden="true"></span><strong>${esc(c.rail)}</strong><span>${esc(c.railNote)}</span></div>
      <div class="m-rail__track" tabindex="0">
        ${endpoints
          .filter((e) => e.group !== "health")
          .map((e) => `<a class="m-route" href="${apiHref}${e.id}"><span class="method method--get">GET</span><code dir="ltr">${esc(e.path.replace("/api/v1", ""))}</code></a>`)
          .join("")}
      </div>
    </div>
  </section>

  <section class="m-section" id="editions">
    <div class="wrap">
      <header class="m-section__head m-reveal">
        <p class="m-kicker">${esc(t.editions.eyebrow)}</p>
        <h2 class="m-title">${esc(t.editions.title)}</h2>
        <p class="m-lead">${esc(t.editions.lead)}</p>
      </header>
      <div class="m-editions">
        ${editionCard(lang, t.editions.paper, "paper", 1, l)}
        ${editionCard(lang, t.editions.velocity, "velocity", 2, l, true)}
      </div>
    </div>
  </section>

  <section class="m-band" data-parallax-scene>
    <div class="m-band__media" aria-hidden="true"><img src="${asset("img/1470071459604-3b5ec3a7fe05.jpg")}" width="2400" height="1600" alt="" data-parallax-bg loading="lazy" decoding="async"></div>
    <div class="m-band__shade"></div>
    <div class="wrap m-band__inner">
      <div class="m-band__copy m-reveal">
        <p class="m-kicker m-kicker--light">${esc(c.band.kicker)}</p>
        <h2 class="m-band__title">${c.band.title.map((x) => `<span>${esc(x)}</span>`).join("")}</h2>
        <p class="m-band__lead">${esc(c.band.lead)}</p>
      </div>
      <div class="m-band__stats m-reveal" style="--d:120ms">
        ${c.band.stats.map(([n, unit, label]) => `<div class="m-band__stat"><span class="m-band__num"><b data-count="${n}">${n}</b><i>${esc(unit)}</i></span><span>${esc(label)}</span></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="m-section m-section--cream" id="preview">
    <div class="wrap">
      <header class="m-section__head m-reveal">
        <p class="m-kicker">${esc(t.preview.eyebrow)}</p>
        <h2 class="m-title">${esc(t.preview.title)}</h2>
        <p class="m-lead">${esc(t.preview.lead)}</p>
      </header>

      <div class="m-preview m-reveal" data-preview>
        <div class="m-preview__bar">
          <div class="m-preview__tabs" role="tablist" aria-label="${lang === "en" ? "Example routes" : "مسارات مثال"}">
            ${t.preview.tabs.map((tab, i) => `<button class="m-preview__tab" type="button" role="tab" id="preview-tab-${tab.id}" aria-controls="preview-panel-${tab.id}" aria-selected="${i === 0}" data-preview-tab="${tab.id}"><span>${esc(tab.label)}</span><code dir="ltr">${esc(tab.path)}</code></button>`).join("")}
          </div>
          <span class="m-preview__badge"><span class="dot-live"></span>${lang === "en" ? "sample payload" : "حمولة تجريبية"}</span>
        </div>
        <div class="m-preview__stage">
          ${t.preview.tabs.map((tab, i) => previewPanel(lang, tab, previews[tab.id], i === 0)).join("")}
        </div>
        <p class="m-preview__note">${esc(t.preview.note)}</p>
      </div>
    </div>
  </section>

  <section class="m-section" id="envelope">
    <div class="wrap m-split">
      <div class="m-split__copy m-reveal">
        <p class="m-kicker">${esc(c.envelope.kicker)}</p>
        <h2 class="m-title">${esc(c.envelope.title)}</h2>
        <p class="m-lead">${esc(c.envelope.lead)}</p>
        <div class="m-fields" data-fields>
          ${c.envelope.fields
            .map(
              ([name, type, desc], i) => `<button class="m-field" type="button" data-field-target="${esc(name)}" aria-describedby="field-${i}">
            <span class="m-field__key" dir="ltr">${esc(name)}</span>
            <span class="m-field__type">${esc(type)}</span>
            <span class="m-field__desc" id="field-${i}">${esc(desc)}</span>
            <span class="m-field__arrow">${icon("arrow")}</span>
          </button>`,
            )
            .join("")}
        </div>
        <p class="m-hint">${esc(c.envelope.hot)}</p>
      </div>
      <div class="m-split__code m-reveal" style="--d:120ms">
        <div class="m-terminal m-terminal--tall" data-envelope-code>
          <div class="m-terminal__bar"><span class="m-console__dots"><i></i><i></i><i></i></span><span>meta.json</span>${copyButton(lang)}</div>
          <pre dir="ltr"><code>{
  <span class="tok-key">"meta"</span><span class="tok-punc">:</span> {
    <span class="m-jsonline" data-field-line="observedAt"><span class="tok-key">"observedAt"</span><span class="tok-punc">:</span> <span class="tok-str">"2026-12-04T19:42:06.118Z"</span>,</span>
    <span class="m-jsonline" data-field-line="generatedAt"><span class="tok-key">"generatedAt"</span><span class="tok-punc">:</span> <span class="tok-str">"2026-12-04T19:42:06.402Z"</span>,</span>
    <span class="m-jsonline" data-field-line="dataAgeMs"><span class="tok-key">"dataAgeMs"</span><span class="tok-punc">:</span> <span class="tok-num">284</span>,</span>
    <span class="m-jsonline" data-field-line="freshness"><span class="tok-key">"freshness"</span><span class="tok-punc">:</span> <span class="tok-str">"FRESH"</span></span>
  },
  <span class="tok-key">"data"</span><span class="tok-punc">:</span> {
    <span class="tok-key">"edition"</span><span class="tok-punc">:</span> <span class="tok-str">"PAPER"</span>,
    <span class="tok-key">"serverName"</span><span class="tok-punc">:</span> <span class="tok-str">"survival"</span>,
    <span class="tok-key">"onlinePlayers"</span><span class="tok-punc">:</span> <span class="tok-num">12</span>,
    <span class="tok-key">"maxPlayers"</span><span class="tok-punc">:</span> <span class="tok-num">100</span>
  }
}</code></pre>
          <div class="m-terminal__foot"><span class="m-terminal__cursor" aria-hidden="true"></span><span>2 s snapshot · 5 s freshness window</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="m-dark" id="read-only" data-spotlight>
    <div class="m-dark__art" aria-hidden="true"><img src="${asset("kit/server-tower.svg")}" width="2130" height="3700" alt="" loading="lazy" decoding="async"></div>
    <div class="m-dark__topo" aria-hidden="true">
      <svg viewBox="0 0 900 520" fill="none">
        <g class="m-topo__lines" stroke="currentColor" stroke-width="1">
          <path d="M110 260 H290"/>
          <path d="M290 260 H470"/>
          <path d="M470 260 H650"/>
          <path d="M470 260 C470 190 540 150 620 150"/>
          <path d="M470 260 C470 330 540 370 620 370"/>
          <path d="M650 260 C720 260 760 210 810 180"/>
          <path d="M650 260 C720 260 760 310 810 340"/>
        </g>
        <g class="m-topo__nodes">
          <circle cx="110" cy="260" r="26"/><circle cx="290" cy="260" r="32"/><circle cx="470" cy="260" r="38"/><circle cx="650" cy="260" r="26"/>
          <circle cx="620" cy="150" r="20"/><circle cx="620" cy="370" r="20"/><circle cx="810" cy="180" r="16"/><circle cx="810" cy="340" r="16"/>
        </g>
        <g class="m-topo__labels" fill="currentColor" font-family="Inter, sans-serif" font-size="11">
          <text x="110" y="264" text-anchor="middle">HTTP</text>
          <text x="290" y="264" text-anchor="middle">SNAPSHOT</text>
          <text x="470" y="264" text-anchor="middle">SNAPSHOT</text>
          <text x="650" y="264" text-anchor="middle">READ</text>
          <text x="620" y="154" text-anchor="middle">PAPER</text>
          <text x="620" y="374" text-anchor="middle">VELOCITY</text>
          <text x="810" y="184" text-anchor="middle">PLAYERS</text>
          <text x="810" y="344" text-anchor="middle">BACKENDS</text>
        </g>
      </svg>
    </div>
    <div class="wrap m-dark__inner">
      <header class="m-dark__head m-reveal">
        <p class="m-kicker m-kicker--light">${esc(c.dark.kicker)}</p>
        <h2 class="m-dark__title">${c.dark.title.map((x, i) => `<span${i === 1 ? ' class="m-dark__title-soft"' : ""}>${esc(x)}</span>`).join("")}</h2>
        <p class="m-dark__lead">${esc(c.dark.lead)}</p>
      </header>
      <div class="m-dark__grid">
        ${t.readonly.cards
          .map(
            (card, i) => `<article class="m-dark__card m-reveal" style="--d:${i * 90}ms">
          <span class="m-dark__no">0${i + 1}</span>
          <span class="m-dark__icon">${icon(card.icon)}</span>
          <h3>${esc(card.title)}</h3>
          <p>${esc(card.text)}</p>
        </article>`,
          )
          .join("")}
      </div>
      <div class="m-zero m-reveal">
        <span class="m-zero__num" data-count="0">0</span>
        <div><strong>${esc(c.dark.zero)}</strong><p>${esc(c.dark.zeroNote)}</p></div>
        <span class="m-zero__line" aria-hidden="true"></span>
      </div>
    </div>
  </section>

  <section class="m-section" id="start">
    <div class="wrap">
      <header class="m-section__head m-reveal">
        <p class="m-kicker">${esc(c.start.kicker)}</p>
        <h2 class="m-title">${esc(t.start.title)}</h2>
        <p class="m-lead">${esc(t.start.lead)}</p>
      </header>
      <div class="m-start">
        <ol class="m-steps m-reveal">
          ${t.start.steps
            .map(
              (s, i) => `<li class="m-step">
            <span class="m-step__no">${esc(s.n)}</span>
            <span class="m-step__body"><strong>${esc(s.title)}</strong><span>${esc(s.text)}</span></span>
            <span class="m-step__mark" aria-hidden="true">${i === 0 ? "→" : i === 1 ? "⌁" : "✓"}</span>
          </li>`,
            )
            .join("")}
        </ol>
        <div class="m-start__code m-reveal" style="--d:120ms">
          ${codeBlock({ lang, label: t.start.codeLabel, code: t.start.code, codeLang: "shell" })}
        </div>
      </div>
    </div>
  </section>

  <section class="m-system" aria-labelledby="system-title">
    <div class="wrap m-system__inner">
      <header class="m-system__head m-reveal">
        <p class="m-kicker">${esc(c.system.kicker)}</p>
        <h2 class="m-title" id="system-title">${esc(c.system.title)}</h2>
        <p class="m-lead">${esc(c.system.lead)}</p>
      </header>
      <div class="m-system__grid m-reveal" style="--d:100ms">
        <div class="m-swatch m-swatch--orange" style="--c:#fa520f"><span>fa520f</span></div>
        <div class="m-swatch" style="--c:#ffa110"><span>ffa110</span></div>
        <div class="m-swatch" style="--c:#ffd900"><span>ffd900</span></div>
        <div class="m-swatch" style="--c:#fff8e0"><span>fff8e0</span></div>
        <div class="m-swatch" style="--c:#1f1f1f"><span>1f1f1f</span></div>
        <div class="m-swatch m-swatch--type"><span>${esc(c.system.type[0])}</span><small>${esc(c.system.type[1])}</small></div>
        <div class="m-swatch m-swatch--radius"><span>${esc(c.system.radius)}</span><i></i><i></i></div>
      </div>
    </div>
  </section>

  <section class="m-cta">
    <div class="wrap">
      <div class="m-cta__card m-reveal">
        <span class="m-cta__sun" aria-hidden="true"></span>
        <div class="m-cta__art" aria-hidden="true"><img src="${asset("kit/mountain.svg")}" width="3252" height="2832" alt="" loading="lazy" decoding="async"></div>
        <div class="m-cta__copy">
          <p class="m-kicker">${esc(c.cta.kicker)}</p>
          <h2 class="m-cta__title">${esc(t.banner.title)}</h2>
          <p>${esc(t.banner.text)}</p>
        </div>
        <div class="m-cta__actions">
          <a class="btn btn--primary" href="${guideHref}">${esc(t.banner.primary)} ${icon("arrow", "btn__arrow")}</a>
          <a class="btn btn--cream" href="${l.api}">${esc(t.banner.secondary)}</a>
        </div>
      </div>
    </div>
  </section>
</main>`;
}

function editionCard(lang, e, platform, n, l, cream = false) {
  return `<article class="m-edition ${cream ? "m-edition--cream" : ""} m-reveal" style="--d:${(n - 1) * 100}ms">
    <span class="m-edition__watermark" aria-hidden="true">0${n}</span>
    <div class="m-edition__top">
      <span class="m-edition__no">0${n}</span>
      <span class="m-edition__port" dir="ltr">${esc(e.port)}</span>
    </div>
    <h3 class="m-edition__name">${esc(e.name)}</h3>
    <p class="m-edition__text">${esc(e.text)}</p>
    <ul class="m-edition__routes" aria-label="${platform === "paper" ? "Paper routes" : "Velocity routes"}">
      ${e.routes.map((r) => `<li class="chip" dir="ltr">${esc(r)}</li>`).join("")}
    </ul>
    <dl class="m-edition__meta">
      ${e.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    <a class="m-edition__link" href="${l.api}?platform=${platform}">${esc(e.link)} ${icon("arrow")}</a>
  </article>`;
}

function previewPanel(lang, tab, p, active) {
  const labels =
    lang === "en"
      ? { req: "Request", res: "Response", note: "Sample payload · fixed timestamps", copy: "Copy" }
      : { req: "الطلب", res: "الاستجابة", note: "حمولة تجريبية · أوقات ثابتة", copy: "نسخ" };
  return `<div class="m-preview__panel${active ? " is-active" : ""}" id="preview-panel-${tab.id}" role="tabpanel" aria-labelledby="preview-tab-${tab.id}">
    <div class="m-preview__split">
      <div class="m-terminal" data-copy-scope>
        <div class="m-terminal__bar"><span class="m-console__dots"><i></i><i></i><i></i></span><span>${labels.req}</span>${copyButton(lang)}</div>
        <pre dir="ltr"><code>${highlight(p.request, "shell")}</code></pre>
      </div>
      <div class="m-terminal m-terminal--response" data-copy-scope>
        <div class="m-terminal__bar"><span class="m-console__dots"><i></i><i></i><i></i></span><span>${labels.res} · 200</span>${copyButton(lang)}</div>
        <pre dir="ltr"><code>${jsonHighlight(p.body)}</code></pre>
        <div class="m-terminal__foot"><span class="dot-live"></span><span>FRESH · 284 ms · no-store</span></div>
      </div>
    </div>
    <p class="m-preview__note">${labels.note}</p>
  </div>`;
}
