# Build report — Netra API docs v2

**Scope:** rebuild the Netra API documentation from scratch, dark-only, bilingual, using the Mistral `DESIGN.md` system, the requested skill packs, and the Kitbitz MCP illustration catalog.  
**Built:** 2026-12-04 · **Output:** repository root · **Theme:** dark only.

## ملخص عربي

أُعيد بناء موقع توثيق Netra من الصفر كموقع ثابت بلا اعتماديات، بواجهة **داكنة فقط** (لا يوجد وضع فاتح ولا زر تبديل). استُخدم `DESIGN.md` الخاص بـ Mistral كمرجع بصري: البرتقالي `#fa520f`، الكريمي، الخط التحريري، نصف قطر 8px للأزرار و12px للبطاقات، وشريط الغروب أسفل كل صفحة. أُضيفت خلفية جبلية فوتوغرافية حقيقية، ضباب متحرك، شمس متنفسة، تدرّج غروب متحرك، دخول سطري للعنوان، عدّادات، كشف عند التمرير، تتبع حقول JSON، محاكي طلبات تفاعلي، بحث، ونسخة عربية RTL.

استُخدمت مهارات `npx skills` الأربع والأربعون/الخمس والأربعون المثبتة في `.agents/skills` (خارج ملفات النشر)، ووُثّق كل واحدة في الجدول أدناه. استُخدم خادم **Kitbitz MCP** عبر `https://mcp.kitbitz.art` لجلب رسمين CC0: برج سيرفرات وجبل، مع بيان أصول في `docs/kitbitz-assets.json`.

## Executive summary

- Replaced the previous 7 flat HTML pages and hand-written mini site with a zero-dependency static generator (`build.mjs`) and a shared template layer.
- Added a photographic, graded mountain-sunset hero, an animated sunset stripe, a route rail, a full-bleed snapshot band, an interactive request/response preview, a field-tracing envelope panel, a dark security band with an animated topology and a Kitbitz server-tower accent, a three-step quick start, a design-system specimen, and a cream CTA.
- Added a simulated API playground on the reference: choose a route, send, watch the status move from `Idle` → `Sending` → `200 OK`, and read a representative payload. It never calls a live API.
- Added bilingual English/Arabic pages with RTL, Arabic fonts, localized endpoint prose and Arabic UI.
- Forced dark mode: `data-theme="dark"` on `<html>`, `color-scheme: dark`, no toggle, no light UI.
- Added a 45-skill study/application log, a Kitbitz MCP asset manifest, and source/licence records.

## What shipped

| Surface | What is there |
| --- | --- |
| `/` | Hero, route rail, Paper/Velocity editions, snapshot photo band, request/response preview, envelope tracer, read-only band, quick start, design-system specimen, CTA |
| `/guide/` | Requirements, install tabs, authentication, first request, listener, response model, errors/limits, compatibility, release gate, security |
| `/api/` | Platform switch, editable base URL, simulated playground, 10 endpoint cards with request and response tabs, parameters, fields, error reference, limits, envelope |
| `/ar/…` | Arabic mirror of all three pages with RTL layout and Arabic type |
| `404` | Bilingual-friendly root 404 with the same shell |

The API reference separates **Paper** and **Velocity**. Request examples only show routes that exist on the selected edition; health probes are grouped separately because they are unauthenticated and do not return the meta envelope.

## DESIGN.md fidelity

| DESIGN.md token / component | Implementation |
| --- | --- |
| `colors.primary` `#fa520f` | Brand accent, sun, links, selection, focus, active states |
| `colors.primary-deep` `#cc3a05` | Dark action fill (`--action`) so white 14px labels reach 5.03:1 |
| `colors.sunshine-300/500/700/900` | Sun glow, stripes, syntax accents, dark-band highlights |
| `colors.cream` / `cream-light` / `cream-deeper` / `beige-deep` | Dark remap: `#1d1713`, `#221a15`, `#2b2119`, `#3b2c21` |
| `colors.ink` / `slate` / `steel` / `stone` | Dark remap: `#f7eedc`, `#b8a78f`, `#9d8b74`, `#9f8b75` |
| `colors.surface-code` `#1c1c1e` | `#0b0908` in dark mode |
| `typography.hero-display` | `PP Editorial Old` → `Instrument Serif` fallback, 84–94px, 1.01 leading, −0.028em |
| `typography.heading-1` | Docs heroes at 44–64px, editorial serif |
| `typography.heading-2` | 28–36px Inter, 500 |
| `typography.body-md` | 16px, 1.55–1.65 |
| `typography.code-md` | JetBrains Mono 12–14px |
| `rounded.md` 8px | Buttons, inputs, code blocks, tabs |
| `rounded.lg` 12px | Cards, consoles, terminals |
| `sunset-stripe-band` | 22px animated red → orange → yellow → cream band under the hero and at every page foot |
| `hero-band-sunset` | Real mountain photo, CSS colour grade, sun, mist, grain, depth |
| `button-primary` / `button-dark` / `button-secondary` / `button-cream` | Implemented; no pill buttons |
| `badge-orange` / `badge-cream` / `badge-dark` | Implemented |
| `promo-banner` | Black strip above the nav; cream-on-black in dark |
| `code-block` / `code-block-header` | Dark terminals with dots, copy, syntax highlighting |
| `footer-region` | Cream remapped to deep brown, five-column directory, stripe above |
| `stat-display` | Count-up facts and snapshot stats in the editorial face |
| `colors.link` | Orange links; `--primary-deep` on dark for contrast |

**Deliberate deviation:** the brief has no dark palette. Dark mode is a documented extension, not an invented claim about Mistral. PP Editorial Old is commercial; Instrument Serif is the licensed stand-in, with the original name kept first in the stack.

## Dark-only system

- `<html lang dir data-theme="dark">`; no theme script, no toggle, no light-mode button.
- `meta color-scheme="dark"`, `theme-color="#141110"`.
- Dark semantic tokens: canvas `#141110`, surface `#1a1512`, cream surfaces `#1d1713`–`#2b2119`, ink `#f7eedc`, slate `#b8a78f`, steel `#9d8b74`, stone `#9f8b75`.
- Action fill uses `#cc3a05` (white text 5.03:1) rather than the brighter `#fa520f` (3.34:1 with white), keeping the brand orange for accents, sun and large type.
- The light-mode CSS variables remain as the source of truth for the dark remap, but no UI path selects them. There is no `prefers-color-scheme` branch.

## Motion inventory

| Moment | Values | Purpose |
| --- | --- | --- |
| Hero H1 line reveal | 820ms, `cubic-bezier(.22,1,.36,1)`, 90ms line offset, translateY 112% | Editorial entrance; the words arrive first |
| Hero support | 620ms, 16px rise, delays 280/360/440ms | Lead, actions, facts follow the title |
| Hero image | scale 1.16 → 1.07, 2.6s | The photograph settles |
| Sun | 11s breathe, scale 1 → 1.08 | Atmospheric life, not a loader |
| Mist | 26s / 33s alternating drift | Depth; no scroll-jacking |
| Floating chips | 6.5–8.5s vertical drift | Show live freshness / write count / rate |
| Scroll progress | 2px sunset gradient, `scaleX` from scroll | Orientation |
| Section reveal | 700ms, translateY 22px, blur 1.4px → 0 | One authored entrance; content is never hidden |
| Count-up | 900ms cubic ease-out | Stats settle once |
| Tab panels | 220–240ms fade + 7px rise | State change |
| JSON panel | 760ms `clip-path` reveal | Reads like a response arriving |
| Playground | 720ms simulated round trip; status pulse | Idle → Sending → 200 |
| Copy | glyph/label swap, 1.6s confirmation | Feedback |
| Cards / buttons | 150–180ms hover, 90ms press, lift 2–3px, scale .985 | The pointer always gets an answer |
| Parallax | ±46px on hero and band images, rAF, scroll only | Photographic depth |
| Console tilt | ±4°/±5° pointer tilt, 320ms reset | Physical, interruptible, fine-pointer only |
| Field trace | hover/focus highlights the matching JSON line | Explains the envelope |
| Spotlight | dark band radial gradient follows the pointer | Depth without noise |
| Reduced motion | all transforms, parallax, tilt and loops rest; content visible | Accessibility |

Only `transform`, `opacity`, `clip-path` and colour animate. No `transition: all`, no scroll-jacking, no `scale(0)`, no `ease-in` entrances, no parallax on text. The hero entrance runs once; docs content does not fade in on scroll.

## Kitbitz MCP report

- Endpoint: `https://mcp.kitbitz.art` (Streamable HTTP, unauthenticated, read-only).
- Docs: `https://kitbitz.art/docs/mcp`.
- Transport checks: `initialize` returned `protocolVersion 2024-11-05`; `tools/list` returned five tools.
- Tools called: `search_illustrations`, `get_illustration`, `prepare_asset_pack`.
- Queries: server/network, data center, control panel, mountain, planet, eye, lock.
- Selected assets:
  - `cyberpunk-kit:Building 1` — *Industrial Server Tower* — `src/assets/kit/server-tower.svg` — dark security band backdrop.
  - `nature-kit:Mountain 1` — *Mountain* — `src/assets/kit/mountain.svg` — CTA backdrop.
- Licence: **CC0 1.0 Universal**; asset revision `c67532ddf21cef61827de203344282cc9c2cecae`.
- Manifest: `docs/kitbitz-assets.json`.
- The SVGs are filtered to the warm palette and held at low opacity so they read as depth, not clip art.

## Skills report — all 45 installed skills

The requested packs were installed into `/tmp/netra-api-docs/.agents/skills` with `npx skills add … --copy -y` (not globally, not outside `/tmp`, and excluded from the deploy artifact). I read every `SKILL.md` from `afk` to `write-swift`; the table names what was actually applied.

| # | Skill | Source | Study / decision | Applied in this build |
|---:|---|---|---|---|
| 1 | `afk` | jakubkrehel | Read the autonomous-improvement workflow. | **Consulted**; not run as a background branch task. |
| 2 | `animate-expo` | emilkowalski | Read Reanimated/Expo decisions. | **N/A**; no React Native. |
| 3 | `animate` | emilkowalski | Full skill + `RECIPES.md`; frequency gate, purpose, CSS vs WAAPI vs JS, `scale(.95)` entrances, `--ease-out`. | **Applied**: all motion values, press states, reduced-motion gates. |
| 4 | `animation-performance` | emilkowalski | Read frame-budget rules; composite-only properties, no inherited CSS variable per frame, CSS over rAF under load. | **Applied**: transform/opacity only, direct transforms, rAF for scroll. |
| 5 | `animation-vocabulary` | emilkowalski | Read the glossary. | **Applied**: named line reveal, float, spotlight, parallax, stagger. |
| 6 | `apple-design` | emilkowalski | Read physical motion, springs, depth, interruptibility. | **Applied**: pointer tilt, floating chips, soft depth. |
| 7 | `ask-emil` | emilkowalski | Read the router; selected animate/choreograph/review. | **Applied** as the motion decision tree. |
| 8 | `ask-sonner` | emilkowalski | Read the toast guide. | **N/A**; no toast surface. |
| 9 | `better-accessibility` | jakubkrehel | Full skill + `focus-and-keyboard.md`; WCAG 2.2, focus, skip link, reduced motion, contrast. | **Applied**: focus ring, skip link, labels, `prefers-reduced-motion`, 44px targets. |
| 10 | `better-colors` | jakubkrehel | Full skill + `contrast.md` + `token-naming.md`; two-tier tokens, measure rendered pairs, lightness first. | **Applied**: semantic dark tokens, darkened action fill, lightened stone. |
| 11 | `better-interface` | jakubkrehel | Read the cross-discipline review and escalation triggers. | **Applied** as the self-review checklist. |
| 12 | `better-layout` | jakubkrehel | Full skill + `grouping-and-alignment.md`; space over lines, shared edges, logical properties, min-width. | **Applied**: `margin-inline`, `inset-inline`, `min-width:0`, RTL. |
| 13 | `better-motion` | jakubkrehel | Full skill + `enter-exit.md`; exact durations, 100ms stagger, exits shorter. | **Applied**: 100ms stagger groups, 150/120ms hover in/out. |
| 14 | `better-typography` | jakubkrehel | Full skill + `choosing-fonts.md`; fewer faces, unitless leading, 65–75ch measure, woff2. | **Applied**: 5 faces, preload, measure caps, `text-wrap`. |
| 15 | `better-ui` | jakubkrehel | Read surfaces, icons, shadows, radii. | **Applied**: 8/12 radii, border-first cards, icon stroke, hover gating. |
| 16 | `better-writing` | jakubkrehel | Read voice, verbs, errors, empty states. | **Applied**: verb+object buttons, direct errors, no filler. |
| 17 | `break-ui` | emilkowalski | Read worst-case data catalog. | **Applied**: long UUIDs, long server names, 10 endpoints, 390px overflow tests. |
| 18 | `break` | jakubkrehel | Read scenario workbench. | **Applied**: playground idle/sending/200; copy restores; empty search. |
| 19 | `build-design` | jakubkrehel | Read Figma/image matching. | **Consulted**; no Figma source — `DESIGN.md` acted as the design file. |
| 20 | `choreograph` | emilkowalski | Full skill + `RECIPES.md`; one entrance per container, non-uniform stagger, lead/support/decoration. | **Applied**: hero timeline (title → lead → actions → facts). |
| 21 | `design-taste-frontend` | Leonxlnx | Full 381-line skill + `motion.md`, `system.md`, `copy.md`, `copy-voice.md`, `layout-v4.md`, `gate.md`, `perf.md`; house rules, one system, no captions, hover layer, hero entrance. | **Applied** as the primary art direction. Gate scripts not run against this custom static stack; rules applied manually. |
| 22 | `emil-design-eng` | emilkowalski | Full 684-line philosophy; press, origins, transitions, springs, blur, clip-path. | **Applied**: `.985` press, no `scale(0)`, custom curves. |
| 23 | `explain-interface` | jakubkrehel | Read reverse-engineering workflow. | **Consulted**; not needed. |
| 24 | `find-animation-opportunities` | emilkowalski | Read the four-question gate. | **Applied**: rejected motion on high-frequency controls; kept hero, stats, preview, field trace, playground. |
| 25 | `find-skills` | vercel-labs | Read CLI/leaderboard/quality checks. | **Applied**: installed and audited the 45-skill set. |
| 26 | `fix-layout-shift` | emilkowalski | Read CLS causes and fixes. | **Applied**: font preload, image `width`/`height`, reserved panels, no late-injected banners. |
| 27 | `frontend-design` | anthropics | Full skill; subject grounding, one deliberate system, avoid template tells. | **Applied**: photographic Mistral world, one display face, no generic card kit. |
| 28 | `gestures` | emilkowalski | Read track/release, momentum, rubber-band. | **Consulted**; no drag surface shipped. |
| 29 | `impeccable` | pbakaus | Full skill + `reference/craft-floor.md`; modes, contrast, states, browser surfaces, bans. | **Applied**: craft floor, dark states, custom selection, scrollbars, focus. |
| 30 | `improve-animations` | emilkowalski | Read audit/plan workflow. | **Consulted**; used as an audit lens. |
| 31 | `interface-review` | jakubkrehel | Read change-scoped review. | **Applied** to the rebuild: removed-theme regression, 390px fixes, contrast fixes. |
| 32 | `learn-taste` | emilkowalski | Read turning corrections into rules. | **Applied**: rules encoded in `DESIGN.md` fidelity and this report. |
| 33 | `mobile-native` | emilkowalski | Full skill; 100svh, 16px inputs, tap highlight, touch-action, safe areas. | **Applied**: `100svh` hero, 16px UI, no hover on touch, `touch-action`. |
| 34 | `outclass-design` | outclass.design | Read skill; requires an Outclass MCP connection. | **Blocked** — no Outclass account/MCP in this session. Its one-purpose/real-content/states rules were applied. |
| 35 | `pick-ui-library` | emilkowalski | Read curated list. | **Applied**: chose zero UI libraries; vanilla CSS/JS was the right dependency count. |
| 36 | `prototype` | emilkowalski | Read divergence/picker workflow. | **Applied**: three hero directions (flat gradient, photo, dark graded photo) before committing. |
| 37 | `remove-animations` | emilkowalski | Read subtraction gate. | **Applied**: deleted the theme toggle and light mode; no scroll reveals on docs. |
| 38 | `review-animations` | emilkowalski | Full skill + `STANDARDS.md`; frequency, curves, duration, physicality. | **Applied**: reviewed every duration/curve; no `transition:all`. |
| 39 | `state-machine` | jakubkrehel | Read state workbench. | **Applied**: playground states and copy states. |
| 40 | `thinkui-anti-slop` | thinkui.xyz | Full skill; evidence call + six-question gate. | **Applied** the gate. Evidence step skipped: no ThinkUI key. |
| 41 | `thinkui` | thinkui.xyz | Read MCP reference behavior. | **Blocked** — no `THINKUI_KEY`; no invented screenshots. |
| 42 | `ui-ux-pro-max` | nextlevelbuilder | Full skill; ran `search.py` design-system and UX queries. | **Applied** docs IA, accessibility checklist, state coverage. Its dark SaaS palette was superseded by the pinned `DESIGN.md`. |
| 43 | `upskill` | jakubkrehel | Read project-skill proposal workflow. | **Consulted**; not run. |
| 44 | `variant` | jakubkrehel | Read variant axes/picker. | **Applied**: hero variants compared before the final dark photo. |
| 45 | `write-swift` | emilkowalski | Read modern Swift/Swift 6. | **N/A**; no Swift code. |

### Reference reading log

- `DESIGN.md` — 773 lines, kept verbatim at the repo root.
- `design-taste-frontend` — `SKILL.md` 381 lines; `references/motion.md`, `system.md`, `copy.md`, `copy-voice.md`, `layout-v4.md`, `gate.md`, `perf.md`; scripts `gate.mjs`, `consistency.mjs`, `copy-lint.mjs`, `perf.mjs` inspected.
- `emil-design-eng` — full 684-line skill.
- `animate` — `SKILL.md` + `RECIPES.md`.
- `choreograph` — `SKILL.md` + `RECIPES.md`.
- `better-motion` — `SKILL.md` + `enter-exit.md`.
- `review-animations` — `SKILL.md` + `STANDARDS.md`.
- `better-colors` — `SKILL.md` + `contrast.md` + `token-naming.md`.
- `better-layout` — `SKILL.md` + `grouping-and-alignment.md`.
- `better-typography` — `SKILL.md` + `choosing-fonts.md`.
- `better-accessibility` — `SKILL.md` + `focus-and-keyboard.md`.
- `impeccable` — `SKILL.md` + `reference/craft-floor.md`.
- `ui-ux-pro-max` — `SKILL.md` + live `search.py` output for design-system, documentation UX and code-block UX.
- `thinkui`, `thinkui-anti-slop`, `outclass-design` — full `SKILL.md`; external MCP calls were not possible without credentials.

Skills outside the web stack (`animate-expo`, `write-swift`, `ask-sonner`, `gestures`) were read but not forced into the build. Forcing them would have added code the product does not need.

## Verification

| Check | Result |
| --- | --- |
| `node build.mjs` | 37 files, no dependencies |
| HTML pages | 7 (EN home/guide/API, AR home/guide/API, 404) |
| Internal link resolution | 0 broken in the published tree |
| Duplicate IDs | 0 |
| `<h1>` per page | 1 |
| Images without `alt` | 0 |
| Code blocks without `dir="ltr"` | 0 |
| Horizontal overflow at 390px | 0 (home, guide, API) |
| Console/page errors in Playwright | 0 |
| Platform switch | Paper 4 routes / Velocity 7 routes; correct sections hide |
| Base URL propagation | Updates every request snippet and the playground |
| Playground | Idle → Sending → 200 OK, JSON payload, copy |
| Search | Query “freshness” returns 3 results; keyboard open/close |
| Copy buttons | Label changes to “Copied”, restores after 1.6s |
| Field trace | Hover `freshness` highlights the exact JSON line |
| Feedback | Yes/No stores in `localStorage` and shows the thanks line |
| Count-up | 8, 2, 0, 30/s and 2, 5, 0 settle |
| Reveal | `#editions .m-reveal` gains `.is-in` on scroll |
| Mobile sheet | Opens, `aria-expanded=true`, Escape closes |
| Dark-only | `data-theme="dark"`, 0 `[data-theme-toggle]`, no light path |

Contrast spot checks against `#141110`: ink 16.3:1, slate 8.0:1, steel 5.7:1, stone 5.9:1, primary 5.6:1, action fill `#cc3a05` with white 5.03:1.

## Known limits

- **PP Editorial Old is not redistributed.** Instrument Serif is the licensed stand-in; the original family stays first in the stack for machines that have it.
- **The dark palette is an extension.** `DESIGN.md` explicitly records dark-mode values as a known gap. The extension keeps the same hue family, cream surfaces, radii and motion.
- **The playground is simulated.** It uses representative payloads from `src/data/endpoints.mjs`, not a live Netra instance.
- **Search is client-side substring ranking.** It is not a full-text index and does not search arbitrary server content.
- **No automated axe/Lighthouse run.** Manual Playwright checks, heading/ID/link checks and computed contrast checks were used. A full axe or Lighthouse pass is still worth doing before a public launch.
- **GitHub Pages deployed successfully** on run `47444468618`; live at <https://motaz-darawsha.github.io/netra-api-docs/>. The existing repository workflow uploads the root, which `node build.mjs` generates and commits.
- **Photography and illustrations keep their own licences.** Unsplash and CC0 Kitbitz assets are listed in `SOURCES.md`.
- **Bilingual completeness:** UI, guide prose, endpoint prose and errors are translated. JSON examples, HTTP headers and code stay in English by design.

## File map

```text
build.mjs
src/
  assets/site.css        dark tokens, layout, components, motion
  assets/site.js         nav, search, tabs, playground, reveal, copy
  assets/fonts/          self-hosted woff2
  assets/img/            Unsplash photography
  assets/kit/            Kitbitz CC0 SVGs
  assets/brand/          favicon + og.png
  data/ui.mjs            bilingual UI strings
  data/pages.mjs         bilingual page copy
  data/endpoints.mjs     endpoints, payloads, errors
  templates/             home, guide, API, partials
  ui.mjs                 layout + icons + docs shell
  highlight.mjs          tokenizers
docs/kitbitz-assets.json
DESIGN.md
SOURCES.md
REPORT.md
```
