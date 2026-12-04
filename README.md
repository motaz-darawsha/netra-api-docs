# Netra API docs

Dark-only, bilingual documentation for the **Netra** read-only REST API for Paper and Velocity Minecraft servers.

[English](https://motaz-darawsha.github.io/netra-api-docs/) · [العربية](https://motaz-darawsha.github.io/netra-api-docs/ar/) · [Source](https://github.com/motaz-darawsha/netra-api)

![Netra API documentation hero](docs/hero.jpg)

## What is here

- **Guide** — install the right artifact, read the generated key, keep the listener on loopback, understand the response envelope, errors, compatibility and the release gate.
- **API reference** — every v1 route separated by edition, with request examples (cURL, JavaScript, Python), exact response payloads, status-code tabs, parameters, fields and limits.
- **Paper vs Velocity** — a platform switch filters the reference and every request example. Routes that return 404 on the other edition are labelled.
- **Simulated playground** — choose a route, send a request locally, and inspect a representative payload without a server. It never calls a live API.
- **Bilingual** — English at `/`, Arabic at `/ar/`, with RTL layout, Arabic type and translated documentation.
- **Dark only** — there is no light theme. The palette is an extension of the Mistral design system for a dark reading environment.

## Design

The visual system follows [`DESIGN.md`](DESIGN.md), the Mistral AI analysis from `VoltAgent/awesome-design-md`:

| Token | Implementation |
| --- | --- |
| `colors.primary` / `primary-deep` | `#fa520f` / `#cc3a05`; actions use the deeper token in dark mode for contrast |
| `colors.cream` / `cream-light` / `beige-deep` | `#1d1713` / `#221a15` / `#3b2c21` in the dark palette |
| `typography.hero-display` | `PP Editorial Old` with `Instrument Serif` as the licensed fallback, 84–94px, tight leading |
| `typography.body-md` | Inter 16px, 1.55 |
| `typography.code-md` | JetBrains Mono 12–14px |
| `rounded.md` / `rounded.lg` | 8px buttons, 12px cards |
| `sunset-stripe-band` | A full-width red → orange → yellow → cream gradient at the foot of every page, plus an animated stripe under the hero |
| `hero-band-sunset` | A real mountain-sunset photograph, graded in CSS, with a large sun glow, drifting mist, grain and layered depth |
| `footer-region` | Dark cream footer with a five-column directory and the sunset stripe above it |

The dark palette is documented in `src/assets/site.css`. The brief is dark-only: `html` ships with `data-theme="dark"` and `color-scheme: dark`; there is no toggle and no light mode.

## Build

The site is a zero-dependency static build. Node 22+ is enough; there is no package install.

```sh
node build.mjs
# output: the repository root (the Pages workflow uploads it)
```

Preview it:

```sh
python3 -m http.server 8899
# http://127.0.0.1:8899/
```

`npm run build` and `npm run preview` are aliases for the same commands.

## Structure

```text
build.mjs                 static site generator
src/
  assets/
    site.css              design system + dark theme + motion
    site.js               search, tabs, playground, reveals, copy, menu
    fonts/                self-hosted Instrument Serif, Inter, JetBrains Mono,
                          IBM Plex Sans Arabic, Noto Naskh Arabic
    img/                  graded mountain photography (Unsplash)
    kit/                  Kitbitz CC0 illustrations (server tower, mountain)
    brand/                favicon and Open Graph image
  data/
    ui.mjs                navigation, labels, search strings
    pages.mjs             full English and Arabic page copy
    endpoints.mjs         typed endpoint data, payloads, errors
  templates/              home, guide, API, shared partials
  ui.mjs                  layout, icons, code highlighting, docs shell
  highlight.mjs           JSON/shell/JS/Python tokenizer
docs/
  kitbitz-assets.json     MCP asset manifest and licence
  hero.jpg / api.jpg      preview captures
.github/workflows/pages.yml
```

The build writes English at `/`, Arabic under `/ar/`, and a bilingual 404. Assets are copied to `assets/` at the repository root. `src/` stays the source of truth.

## Content sources

- The normative contract is the Netra repository’s [`docs/openapi.yaml`](https://github.com/motaz-darawsha/netra-api/blob/main/docs/openapi.yaml).
- Installation, security and compatibility details come from the Netra repository’s `docs/` and source.
- The visual brief is [`DESIGN.md`](DESIGN.md), adapted for a dark documentation surface.
- Mountain photography is from Unsplash; illustrations are from Kitbitz under CC0 1.0. See [`SOURCES.md`](SOURCES.md).

## Verification

- `node build.mjs` builds 37 files with no runtime dependencies.
- Playwright checks at 1440×950 and 390×844: no console errors, no horizontal overflow, one `<h1>` per page, no duplicate IDs, internal links resolve.
- Interactions checked: platform filter, base URL propagation, route tabs, status tabs, request-language tabs, copy buttons, search dialog, mobile sheet, field tracing, feedback, reveal/count-up, simulated playground.
- See [`REPORT.md`](REPORT.md) for the full design, motion, skill and MCP report.

## License

Apache-2.0 for the code and documentation. Netra is not affiliated with PaperMC, Velocity or Mojang. Photography and illustrations retain their own licences as listed in `SOURCES.md`.
