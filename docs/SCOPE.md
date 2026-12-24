# SCOPE.md — GameStudio by SamSeen

Defines what belongs in this project right now, what comes next, and what stays out of scope.

## In Scope (Starter Template v0.1.0)

- Vite dev server and production build setup
- Three.js 3D starter scene (ground, sky/fog, player cube, goal ring/beacon, lighting)
- Fixed-timestep game loop with clamped delta time
- Keyboard input handler (WASD / Arrow keys + `F3` stats toggle)
- Mobile on-screen controls (virtual analog joystick + tappable `Stats` and `Sound` buttons)
- Guarded haptics helper (`src/systems/haptics.js`) and Web Audio API SFX synthesizer (`src/systems/audio.js`)
- State machine (`src/core/gameState.js`), object pool (`src/systems/pool.js`), and hygiene checker (`scripts/check-template.js`)
- Beginner game prompt gallery (`docs/PROMPT_IDEAS.md`) and 2D Canvas mini-guide (`docs/guides/CANVAS_2D.md`)
- Cozy pastel landing page in `landing/` powered by [Vanilla SSG by SamSeen](https://ssg.samseen.dev) with a big **Play Now -> `/play/`** hero button
- Combined web publishing build (`npm run build:web`) placing landing at `/` and game at `/play/`
- On-screen FPS, frame time, draw call, and triangle counter (`F3`)
- Global error overlay and HTML sanitizer helper
- Recursive Three.js `.dispose()` helper
- Seeded PRNG + 2D multi-noise (fBm) utility
- Core docs (`README.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `docs/*.md`)
- Practical guides (`docs/guides/PROCEDURAL_MAPS.md`, `docs/guides/PRO_TECHNIQUES.md`, `docs/guides/DEPLOYMENT.md`)

## Backlog (Ideas to Pick From Next)

- Chunk-based procedural terrain demo using `src/utils/noise.js`
- Web Audio API sound effects module (jump, pickup, win) and guarded haptics helper (`navigator.vibrate`)
- Pause / Start / Game Over screen template
- Object pooling example for particles or projectiles
- Optional pure Canvas 2D starter branch or preset
- Companion ZenIMG asset generation script for icons and textures

## Out of Scope (Keep It Lean)

- Paid AI image generation by default (use ZenIMG instead)
- Heavy frameworks or physics engines unless a specific game needs them
- Cloud backend, accounts, or multiplayer servers in the base template
