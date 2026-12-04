# Sources and credits

Verified 2026-12-04.

## Visual brief

- **Mistral AI design analysis** — `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/refs/heads/main/design-md/mistral.ai/DESIGN.md`
- Reference gallery — `https://everyonesdesign.pages.dev/companies/mistral.ai`
- The full brief is kept verbatim in [`DESIGN.md`](DESIGN.md).
- The dark palette is an original extension: the brief records dark-mode tokens as a known gap.

## Typefaces

Self-hosted from Google Fonts:

- **Instrument Serif** — display fallback for PP Editorial Old (PP Editorial Old is a commercial Pangram Pangram face and is not redistributed here).
- **Inter** — UI and body.
- **JetBrains Mono** — code and data.
- **IBM Plex Sans Arabic** — Arabic UI and body.
- **Noto Naskh Arabic** — Arabic display.

## Photography

Unsplash, used under the Unsplash License:

- Hero — `https://images.unsplash.com/photo-1464822759023-fed622ff2c3b`
- Snapshot band — `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05`
- Alternate / unused local candidate — `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429`

The images are colour-graded in CSS; no endorsement by the photographers is implied. One credit line appears in the footer.

## Illustrations — Kitbitz MCP

- Docs — `https://kitbitz.art/docs/mcp`
- Endpoint — `https://mcp.kitbitz.art` (Streamable HTTP, unauthenticated, read-only)
- Tools used: `search_illustrations`, `get_illustration`, `prepare_asset_pack`
- Licence — **CC0 1.0 Universal**, `https://creativecommons.org/publicdomain/zero/1.0/`
- Asset repository — `https://github.com/CaptExcellent/kits-library-assets` at revision `c67532ddf21cef61827de203344282cc9c2cecae`

| Asset ID | Name | Kit | Local file | Use |
| --- | --- | --- | --- | --- |
| `cyberpunk-kit:Building 1` | Industrial Server Tower | cyberpunk-kit | `src/assets/kit/server-tower.svg` | Dark security band backdrop |
| `nature-kit:Mountain 1` | Mountain | nature-kit | `src/assets/kit/mountain.svg` | Cream CTA backdrop |

The full machine-readable manifest is in [`docs/kitbitz-assets.json`](docs/kitbitz-assets.json).

## API truth

- Netra source — `https://github.com/motaz-darawsha/netra-api`
- OpenAPI 3.1 contract — `https://github.com/motaz-darawsha/netra-api/blob/main/docs/openapi.yaml`
- API notes — `docs/API.md`, `docs/SECURITY.md`, `docs/COMPATIBILITY.md`, `docs/IMPLEMENTATION-STATUS.md`
- Runtime evidence — Paper 1.21.11 build 132, Paper 26.1.2 build 74, Paper 26.3 build 272, Velocity 4.3.1 build 45
- Release gate — **NOT READY**; the docs preserve that limit rather than smoothing it over.

## Platform references

- Paper — `https://docs.papermc.io/paper/`
- Velocity — `https://docs.papermc.io/velocity/`
- Velocity forwarding — `https://docs.papermc.io/velocity/player-information-forwarding/`
- HTTP semantics — `https://www.rfc-editor.org/rfc/rfc9110`
- Bearer tokens — `https://www.rfc-editor.org/rfc/rfc6750`

## Design and motion skills

Installed under `.agents/skills` for this build (not deployed). Sources:

- `vercel-labs/skills` — `find-skills`
- `thinkui.xyz` — `thinkui`, `thinkui-anti-slop`
- `Leonxlnx/taste-skill` — `design-taste-frontend`
- `emilkowalski/skills` — 21 motion and design-engineering skills
- `nextlevelbuilder/ui-ux-pro-max-skill` — `ui-ux-pro-max`
- `outclass.design` — `outclass-design`
- `anthropics/skills` — `frontend-design`
- `pbakaus/impeccable` — `impeccable`
- `jakubkrehel/skills` — 16 interface and review skills

See [`REPORT.md`](REPORT.md) for how each one was read and applied.
