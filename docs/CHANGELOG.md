# CHANGELOG.md — GameStudio by SamSeen

Chronological record of milestones and changes.

## [1.3.0] — iOS Coming Soon & Cloudflare Pages Publishing Guide

### Added
- Dedicated `/items/setup-ios-ipad/` **Coming Soon** page explaining the iOS/iPadOS roadmap honestly for beginners
- Dedicated `/items/publish-cloudflare-pages/` step-by-step beginner guide for free Cloudflare Pages deployment using GitHub and the `deploy` branch
- Added both guide cards to the landing page (`landing/index.html`)

## [1.2.0] — Linux, Termux & tmux Cheat Sheet

### Added
- Dedicated `/items/linux-tmux-cheatsheet/` reference page with copy-paste cards for `ls`, `cd`, `mkdir`, `cp`, `mv`, `rm`, `npm`, and `tmux`
- Linked the cheat sheet at the bottom of all 3 mobile/tablet setup guides (Antigravity, Claude Code, OpenCode)

## [1.1.0] — Mobile & Tablet Agent Setup Guides (SEO Pages)

### Added
- 3 dedicated, SEO-indexed setup guide pages in `landing/content/items/`:
  - `/items/setup-antigravity-mobile/` — Antigravity CLI with Termux & tmux
  - `/items/setup-claude-code-mobile/` — Claude Code CLI with Termux & tmux
  - `/items/setup-opencode-mobile/` — OpenCode CLI with Termux & tmux
- Added `Guides` link in `landing/src/core/templates/nav.js` and a **Mobile & Tablet Setup Guides** section on `landing/index.html`

## [1.0.0] — Complete GameStudio Template Kit

### Added
- `src/core/gameState.js` — Clean `MENU` / `PLAYING` / `PAUSED` / `GAME_OVER` state machine with transition listeners
- `src/systems/pool.js` — Reusable object pool helper for bullets, coins, enemies, and particles
- `docs/PROMPT_IDEAS.md` — 10 fun copy-paste starter prompts (5 for 3D Three.js, 5 for 2D Canvas)
- `docs/guides/CANVAS_2D.md` — High-DPI 2D HTML5 Canvas guide with fast collision checks and module reuse
- `scripts/check-template.js` and `npm run check` — Automated root hygiene and 200-line rule verifier

## [0.11.0] — Scope Checks & Step-by-Step Phases

### Added
- **Check Scope & Fun First** rule in `AGENTS.md`, `docs/RULES.md`, and `docs/guides/PRO_TECHNIQUES.md` so AI agents gently push back on oversized or impractical requests instead of blindly building them
- **Phased Step-by-Step Building** rule requiring agents to split big games and features into small playable steps built and tested one at a time

## [0.10.2] — Live Domain (`gamestudio.samseen.dev`)

### Changed
- Updated `landing/scripts/site-config.js` to `https://gamestudio.samseen.dev` so canonical URLs, `og:image`, `sitemap.xml`, `robots.txt`, and `feed.xml` point to the live domain

## [0.10.1] — Shorter One-Click Starter Prompt

### Changed
- Trimmed duplicated technical rules from `STARTER_PROMPT` in `landing/src/main.js` so `AGENTS.md` and `docs/RULES.md` stay the single source of truth

## [0.10.0] — One-Click AI Starter Prompt Button

### Changed
- Converted the landing hero **"Use this template"** button into a one-click copy button that copies an experienced-game-developer starter prompt referencing `gamestudio.samseen.dev`
- Added mobile-safe clipboard fallback (`textarea` + `execCommand`) and `"Copied! Paste in AI"` feedback in `landing/src/main.js`

## [0.9.0] — Cozy Pastel Favicon & OpenGraph Thumbnail

### Added
- Custom cozy pastel GameStudio gamepad favicon (`favicon.svg`, `favicon.png`, `apple-touch-icon.png`) for both landing (`/`) and game (`/play/`)
- Custom `1200 x 630` OpenGraph social preview thumbnail (`landing/public/og-thumbnail.svg`, `og-thumbnail.png`, `og-image.png`)
- Wired favicon and `og:image` / `twitter:card` meta tags in `index.html` and `landing/index.html`

## [0.8.0] — Dual-Branch Deployment Guide (`save and deploy`)

### Added
- `docs/guides/DEPLOYMENT.md` — Dual-branch (`main` + `deploy`) Cloudflare Pages setup guide (recommended), plus Netlify and Vercel alternatives
- Added **"save and deploy"** command workflow to `AGENTS.md`, `docs/RULES.md`, and `README.md`

## [0.7.0] — Clean Root Layout & Auto-Open Browser Rule

### Changed
- Moved `BRAIN.md`, `SCOPE.md`, `CHANGELOG.md`, `RULES.md`, and `LEARN.md` into `docs/`
- Moved `GUIDES/*.md` into `docs/guides/` and removed the empty `GUIDES/` folder
- Updated all links in `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `README.md`, and `docs/RULES.md`

### Added
- **Folder Hygiene & Zero-Clutter Rule** in `docs/RULES.md` and `AGENTS.md`
- **Auto-open browser** instruction for `"start game"` / `"run the game"` with clickable URL fallback

## [0.6.0] — Starter Haptics & Web Audio SFX Helpers

### Added
- `src/systems/haptics.js` — Feature-detected, cooldown-throttled `navigator.vibrate()` helper with `tap`, `jump`, `pickup`, `hit`, and `win` presets
- `src/systems/audio.js` — Zero-asset Web Audio API synthesizer with first-gesture unlock, anti-click gain ramps, mute toggle, and `playTap`, `playJump`, `playPickup`, `playHit`, and `playWin` presets
- Added tappable `Sound` / `Muted` toggle button and tactile button feedback in `src/ui/touchControls.js`

## [0.5.0] — Tactile Haptics & Web Audio SFX Instructions

### Added
- Tactile haptic feedback guidelines (`navigator.vibrate`, cooldown throttling, iOS Safari visual fallback) in `GUIDES/PRO_TECHNIQUES.md`
- Web Audio API sound effect synthesis guidelines (first-gesture unlock, single shared `AudioContext`, anti-click gain ramps, mute toggle) in `GUIDES/PRO_TECHNIQUES.md`
- Updated `RULES.md`, `AGENTS.md`, `SCOPE.md`, and `LEARN.md` to enforce and teach haptics and procedural SFX

## [0.4.0] — Default `/` Landing + `/play/` Game Route

### Added
- Cross-platform `scripts/build-web.js` and `npm run build:web` script placing landing at `dist/` (`/`) and the game at `dist/play/` (`/play/`)
- `BUILD_TARGET=web` support in `vite.config.js` (`base: '/play/'`, `outDir: 'dist/play'`)
- Prominent **▶ Play Now** button pointing to `/play/` in the landing hero (`landing/index.html`)
- Updated `RULES.md`, `AGENTS.md`, `README.md`, `BRAIN.md`, and `SCOPE.md` to establish `/` + `/play/` as the default web layout

## [0.3.0] — Cozy Pastel Landing Page & SSG Instructions

### Added
- Companion static landing page in `landing/` built with [Vanilla SSG by SamSeen](https://ssg.samseen.dev)
- Playful cozy pastel palette (Peach Cream default, Mint Matcha, and Lavender Cloud) with rounded `Fredoka` + `Nunito` typography
- Instructions in `RULES.md`, `AGENTS.md`, and `README.md` to use `ssg.samseen.dev` for any game landing, instructions, or companion web pages

## [0.2.0] — Mobile On-Screen Controls

### Added
- Virtual analog joystick (`src/ui/touchControls.js`) using Pointer Events for multi-touch mobile play and desktop mouse testing
- Tappable `Stats` button to toggle the performance overlay without needing `F3`
- Dedicated mobile control styles (`src/styles/touch.css`) with safe-area insets and `touch-action: none`
- Blended virtual axis support in `src/core/input.js` and true analog speed scaling in `src/game/player.js`
- `viewport-fit=cover` in `index.html` for notched phones

## [0.1.0] — Initial Template

### Added
- Vite + Three.js modular starter under the 200-line per file rule
- Core engine modules: fixed-timestep loop, renderer, input, error overlay, and disposal helper
- Demo world and player movement (WASD / Arrow keys) with camera follow
- Toggleable `F3` performance monitor (FPS, frame time, draw calls, triangles)
- Utilities: HTML micro-sanitizer and seeded PRNG + 2D multi-noise (fBm) helper
- Full rulebook and AI entrypoints (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `RULES.md`, `BRAIN.md`, `SCOPE.md`, `LEARN.md`)
- Learning guides: `GUIDES/PROCEDURAL_MAPS.md` and `GUIDES/PRO_TECHNIQUES.md`
- MIT `LICENSE` and `.gitignore`
