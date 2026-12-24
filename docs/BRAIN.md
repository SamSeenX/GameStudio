# BRAIN.md — GameStudio by SamSeen

Architectural memory and design decisions. Update this file whenever the game architecture changes.

## Vision

Provide a clean, fast, beginner-friendly game starter powered by Vite and Three.js (with pure HTML5 Canvas as the 2D option). Teach real game development habits automatically as projects grow.

## Current Architecture

- **Bundler:** Vite (ES modules, fast HMR, production builds to `dist/`).
- **Rendering:** Three.js WebGL renderer with `ACESFilmicToneMapping`, pixel ratio capped at 2, and one directional shadow light plus hemisphere fill light.
- **Game Loop (`src/core/loop.js`):** `requestAnimationFrame` driver with fixed-step physics update (`FIXED_DT = 1 / 60`) and clamped frame delta (`MAX_DT = 0.05`).
- **Input (`src/core/input.js`):** Lightweight keyboard + virtual joystick input mixer supporting WASD, Arrow keys, touch dragging, and `F3` toggle handling.
- **Mobile Controls (`src/ui/touchControls.js`):** Pointer-event virtual analog joystick and tappable `Stats` button with safe-area padding and `touch-action: none`.
- **Companion Landing Page (`landing/`):** Built with [Vanilla SSG by SamSeen](https://ssg.samseen.dev) using a cozy, playful pastel palette (Peach Cream default, Mint Matcha, and Lavender Cloud).
- **Default Web Publishing Layout (`scripts/build-web.js`):** `npm run build:web` puts the landing page (with a big **Play Now -> `/play/`** hero button) at `dist/` and the game at `dist/play/` (`base: '/play/'`). `npm run dev` still launches the game directly for fast iteration.
- **Safety (`src/core/errorOverlay.js`):** Global `error` and `unhandledrejection` handlers showing a clean overlay.
- **Cleanup (`src/core/dispose.js`):** Recursive Three.js geometry/material/texture disposal helper to prevent GPU memory leaks.
- **Noise (`src/utils/noise.js`):** Seeded Mulberry32 PRNG, 2D value noise, and multi-octave fBm helper ready for procedural maps.
- **Haptics & Audio (`src/systems/haptics.js`, `src/systems/audio.js`):** Guarded, throttled `navigator.vibrate()` helper and zero-asset Web Audio API synthesizer unlocked on first gesture with a mobile mute toggle.
- **State Machine & Object Pool (`src/core/gameState.js`, `src/systems/pool.js`):** Reusable `MENU` / `PLAYING` / `PAUSED` / `GAME_OVER` switcher and zero-GC object pool for projectiles, coins, and particles.
- **Hygiene Check (`scripts/check-template.js`):** Automated `npm run check` verifying clean root and the 200-line limit across `src/` and `scripts/`.
- **UI (`src/ui/hud.js`, `src/ui/perfOverlay.js`):** Minimal title/controls HUD and toggleable `F3` FPS/draw-call monitor.

## Key Decisions

| Decision | Why |
| --- | --- |
| Three.js default, Canvas 2D option | Gives rich 3D starter power while keeping 2D games simple and fast |
| 200-line cap per code file | Easier to read, debug, and keep AI context clean |
| Local-first Git branching | Kids and beginners get safe checkpoints without needing a GitHub account first |
| ZenIMG default for 2D art | Keeps graphics fast, consistent, and free of unapproved paid AI image costs |
| Seeded multi-noise helper built in | Makes reproducible procedural worlds easy from day one |

## Change Log Pointer

See `docs/CHANGELOG.md` for chronological history and `docs/LEARN.md` for concepts introduced.
