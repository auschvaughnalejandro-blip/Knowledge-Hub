# Flare Knowledge Hub — Capstone Demo

A clickable demo of the Flare Knowledge Hub (Learn · Ask · Build), styled from the
pitch-deck brand. Static React app — no backend, no database, no live AI, per the
capstone scope ("sample LaunchPath flow — paper or demo, not yet live").

## The presentation artifact

**`dist/index.html`** — one self-contained file. Double-click it; it works offline,
no server or install needed. This is the file to present.

## Development

```
npm install
npm run dev        # live-reload dev server
npm run build      # regenerates dist/index.html (single file)
```

Smoke test (server-renders every view and checks key content):

```
npx esbuild scripts/smoke.jsx --bundle --format=esm --jsx=automatic --outfile=scripts/smoke.mjs
node scripts/smoke.mjs
```

### Live AI (dev only)

Ask (Flare Spark) can answer free-typed questions with a real Anthropic call,
grounded in the same tracker data LaunchPath uses — see `src/ai/askFlareLive.js`.
This is dev-only by design:

```
cp .env.example .env.local
# edit .env.local and set VITE_ANTHROPIC_API_KEY
npm run dev
```

Without a key set, Ask falls back to the scripted preview — including in the
built `dist/index.html`. `.env.production` (committed, holds no secret —
just an explicit blank) overrides `.env.local` for `vite build`'s default
mode, so a real key sitting in `.env.local` can't end up in the artifact you
hand out, even if you forget it's there. Calling the Anthropic API directly
from the browser (no backend) only works for local dev; it uses
`anthropic-dangerous-direct-browser-access`, which is not safe for anything
you'd actually ship, since the key would be extractable from the bundle. A
real deployment should proxy this call through a small server that
holds the key instead.

## Where things live

- `src/brand/tokens.json` — colors, type, radii, shadows, motifs sampled from the deck.
  Applied to CSS custom properties at startup by `src/brand/applyTokens.js` — edit the
  JSON to retheme the whole app.
- `src/brand/layout.json` — the slide-derived layout patterns each view composes from.
- `src/data/` — all demo content: pathway library (PATH- IDs per the Playbook),
  Flare Spark chat script, and the café/solar LaunchPath roadmaps.
- `src/views/` — Home, Learn, Ask, Build (Build = Flare LaunchPath, the flagship screen).
