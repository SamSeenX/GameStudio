# GameStudio by SamSeen

A beginner-friendly, performance-first game-making template built for Vite, Three.js (3D default), and pure HTML5 Canvas (2D option). Designed so anyone can build real games with an AI coding agent while learning professional game development concepts step by step.

## Quick Start

1. Click **Use this template** on GitHub (or clone this folder).
2. Install packages:
   ```bash
   npm install
   ```
3. Start the game locally (or tell your AI agent **"run the game"**):
   ```bash
   npm run dev
   ```
4. Your browser opens automatically (if not, click the local link printed in your terminal).

## What You Get Out of the Box

- **3D Default Engine:** Vite + Three.js starter scene with a controllable player, fixed-timestep loop, and lighting.
- **Mobile On-Screen Controls:** Virtual analog joystick plus tappable `Sound` and `Stats` buttons with safe-area padding.
- **Haptics & Web Audio SFX:** Guarded `navigator.vibrate()` helper and zero-asset Web Audio API synthesizer (`src/systems/`).
- **2D Option:** Ask your agent for a 2D game and it switches to pure HTML5 Canvas.
- **Built-in FPS Monitor:** Press `F3` (or tap `Stats`) for FPS, frame time, draw calls, and active triangles.
- **Error Overlay:** Friendly on-screen error message instead of a silent black screen when code breaks.
- **Seeded Noise Utility:** Ready-to-use seeded random and multi-noise (fBm) helpers in `src/utils/noise.js`.
- **Cozy Pastel Landing Page:** Powered by [Vanilla SSG by SamSeen](https://ssg.samseen.dev) in `landing/` with a big **Play Now** button pointing to `/play/`.

## Plain-English Commands for Your AI Agent

| Say this | What happens |
| --- | --- |
| **"run the game"** / **"start game"** | Starts the server in the background, tries to open your browser automatically, and shows a clickable URL fallback |
| **"stop the game"** | Stops the background dev server so the port is freed |
| **"save"** | Checks folder hygiene, build, and 200-line rule, commits your `feature/<name>` branch, merges to `main`, tags milestones, and deletes the feature branch |
| **"save and deploy"** | Completes **"save"**, verifies `npm run build:web`, fast-forwards `deploy`, and pushes to trigger Cloudflare Pages |
| **"undo"** / **"go back"** | Shows recent saved versions and safely rolls back after you confirm |
| **"build it"** | Runs `npm run build` (or `npm run build:web` for `/` + `/play/`) |
| **"check speed"** | Audits FPS, draw calls, culling, disposal, and file lengths |
| **"make art"** | Uses [ZenIMG](https://github.com/SamSeenX/ZenIMG) for icons, UI graphics, sprites, and textures |
| **"make a website"** / **"landing page"** | Uses [Vanilla SSG by SamSeen](https://ssg.samseen.dev) inside `landing/` |
| **"fix it"** | Finds the bug, explains the cause in one line, fixes it, and re-tests |
| **"teach me"** | Recaps the game dev concepts used and logs one short lesson in `docs/LEARN.md` |

## Project Map (Clean Root Layout)

- `docs/` — `BRAIN.md`, `SCOPE.md`, `CHANGELOG.md`, `RULES.md`, `LEARN.md`, `PROMPT_IDEAS.md`
- `docs/guides/` — `PROCEDURAL_MAPS.md`, `PRO_TECHNIQUES.md`, `CANVAS_2D.md`, and `DEPLOYMENT.md`
- `landing/` — Cozy pastel companion website (`ssg.samseen.dev`)
- `scripts/` — Build & hygiene helpers (`build-web.js`, `check-template.js`)
- `src/` — Game code (`core/`, `game/`, `systems/`, `ui/`, `utils/`, `styles/`)

## Scripts

- `npm run dev` — Start the game directly on the local Vite dev server
- `npm run check` — Verify root folder hygiene and the 200-line per file rule
- `npm run build` — Build standalone game bundle into `dist/`
- `npm run build:web` — Build cozy landing page into `dist/` (`/`) and the game into `dist/play/` (`/play/`)
- `npm run preview` — Preview the built output locally

## License

MIT. See [LICENSE](LICENSE).
