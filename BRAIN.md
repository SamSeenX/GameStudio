# BRAIN.md — GameStudio by SamSeen

Architectural memory and design decisions. Update this file whenever the game architecture changes.

## Vision

Provide a clean, fast, beginner-friendly game starter powered by Vite and Three.js (with pure HTML5 Canvas as the 2D option). Teach real game development habits automatically as projects grow.

## Current Architecture

- **Bundler:** Vite (ES modules, fast HMR, production builds to `dist/`).
- **Rendering:** Three.js WebGL renderer with `ACESFilmicToneMapping`, pixel ratio capped at 2, and one directional shadow light plus hemisphere fill light.
- **Game Loop (`src/core/loop.js`):** `requestAnimationFrame` driver with fixed-step physics update (`FIXED_DT = 1 / 60`) and clamped frame delta (`MAX_DT = 0.05`).
- **Input (`src/core/input.js`):** Lightweight keyboard state tracker supporting WASD and Arrow keys plus `KeyF3` toggle handling.
- **Safety (`src/core/errorOverlay.js`):** Global `error` and `unhandledrejection` handlers showing a clean overlay.
- **Cleanup (`src/core/dispose.js`):** Recursive Three.js geometry/material/texture disposal helper to prevent GPU memory leaks.
- **Noise (`src/utils/noise.js`):** Seeded Mulberry32 PRNG, 2D value noise, and multi-octave fBm helper ready for procedural maps.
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

See `CHANGELOG.md` for chronological history and `LEARN.md` for concepts introduced.
