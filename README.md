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
4. Open the local link printed in your terminal (usually `http://localhost:5173`).

## What You Get Out of the Box

- **3D Default Engine:** Vite + Three.js starter scene with a controllable player, fixed-timestep loop, and lighting.
- **Mobile On-Screen Controls:** Virtual analog joystick and tappable `Stats` button built in with Pointer Events and safe-area padding.
- **2D Option:** Ask your agent for a 2D game and it switches to pure HTML5 Canvas.
- **Built-in FPS Monitor:** Press `F3` in-game to see FPS, frame time, draw calls, and active triangles.
- **Error Overlay:** Friendly on-screen error message instead of a silent black screen when code breaks.
- **Seeded Noise Utility:** Ready-to-use seeded random and multi-noise (fBm) helpers in `src/utils/noise.js`.
- **AI Rulebook & Guides:** `AGENTS.md`, `RULES.md`, `GUIDES/PROCEDURAL_MAPS.md`, and `GUIDES/PRO_TECHNIQUES.md`.

## Plain-English Commands for Your AI Agent

| Say this | What happens |
| --- | --- |
| **"run the game"** | Checks for an active server, starts `npm run dev` in the background, and gives you a clickable local link |
| **"stop the game"** | Stops the background dev server so the port is freed |
| **"save"** | Checks build and 200-line rule, commits your `feature/<name>` branch, merges to `main`, tags milestones, and deletes the feature branch |
| **"undo"** / **"go back"** | Shows recent saved versions and safely rolls back after you confirm |
| **"build it"** | Runs `npm run build` into `dist/` and checks for zero errors |
| **"check speed"** | Audits FPS, draw calls, culling, disposal, and file lengths |
| **"make art"** | Uses [ZenIMG](https://github.com/SamSeenX/ZenIMG) for icons, UI graphics, sprites, and textures |
| **"make a website"** / **"landing page"** | Uses [Vanilla SSG by SamSeen](https://ssg.samseen.dev) inside `landing/` for game landing or instructions pages |
| **"fix it"** | Finds the bug, explains the cause in one line, fixes it, and re-tests |
| **"teach me"** | Recaps the game dev concepts used and logs one short lesson in `LEARN.md` |

## Project Map

- `src/core/` — Engine loop, renderer, input, disposal helper, and error overlay
- `src/game/` — Player and world code
- `src/systems/` — Guarded haptics helper and Web Audio API sound effects synthesizer
- `src/ui/` — HUD, mobile controls (`Sound` / `Stats`), and `F3` performance overlay
- `src/utils/` — HTML sanitizer and seeded noise / multi-noise helpers
- `GUIDES/` — Procedural maps and pro game techniques written in plain English
- `BRAIN.md`, `SCOPE.md`, `CHANGELOG.md`, `RULES.md`, `LEARN.md` — Project memory, plan, history, rules, and learning log

## Scripts

- `npm run dev` — Start the game directly on the local Vite dev server (fast testing)
- `npm run build` — Build standalone game bundle into `dist/`
- `npm run build:web` — Build cozy landing page into `dist/` (`/`) and the game into `dist/play/` (`/play/`)
- `npm run preview` — Preview the production build locally

## License

MIT. See [LICENSE](LICENSE).
