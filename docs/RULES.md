# RULES.md — GameStudio by SamSeen

These rules apply to every project built from this template.

## 1. Tech Stack Rules

- **Bundler:** Always use **Vite** for dev server, packing, and distribution (`npm run dev`, `npm run build`).
- **3D Default:** Build games with **Three.js** by default.
- **2D Option:** Switch to pure **HTML5 Canvas** (2D context) only when the user asks for a 2D game.
- **No Unnecessary Bloat:** Do not add heavy frameworks (React, physics engines, big UI kits) unless the game genuinely needs them and the user agrees.
- **Vanilla ES Modules:** Keep code cleanly organized in `src/core/`, `src/game/`, `src/systems/`, `src/ui/`, `src/utils/`, and `src/styles/`.
- **Mobile-Ready Controls:** Always keep on-screen touch controls (`src/ui/touchControls.js`) working alongside keyboard input, with `touch-action: none` and safe-area insets so games play cleanly on phones.
- **Tactile Haptics & Web Audio:** Pair key actions (taps, jumps, pickups, hits, wins) with guarded `navigator.vibrate()` haptics and lightweight synthesized **Web Audio API** sound effects (unlocked on first user gesture, with a mute toggle and zero audio-click pops). Always pair haptics with visual juice so iOS Safari still feels snappy. See `docs/guides/PRO_TECHNIQUES.md`.

## 2. Modular Architecture & 200-Line Rule

- **Hard Target:** Every code file (`.js`, `.ts`, `.css`, `.html`) must stay **under 200 lines**.
- **Proactive Split:** When a file reaches ~180 lines, split it into smaller single-responsibility modules before adding more code.
- **Docs Exemption:** Markdown workflow docs (`docs/*.md`, `docs/guides/*.md`, `README.md`) are exempt from the 200-line limit.
- **No Debug Clutter:** Remove temporary `console.log` lines before saving.

## 2.5 Folder Hygiene & Zero-Clutter Rule

- **Keep Root Minimal:** Root holds only `README.md`, `LICENSE`, `.gitignore`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, and root AI entrypoints (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`).
- **One Home Per File Type:**
  - Project docs & memory -> `docs/` (`BRAIN.md`, `SCOPE.md`, `CHANGELOG.md`, `RULES.md`, `LEARN.md`)
  - Learning guides -> `docs/guides/`
  - Game code -> `src/` (`core/`, `game/`, `systems/`, `ui/`, `utils/`, `styles/`)
  - Build & utility scripts -> `scripts/`
  - Static media assets -> `public/assets/`
  - Companion web pages -> `landing/`
- **Pre-Save Check:** Never leave temporary test files, loose screenshots, or stray `.md` notes in root. Remove or file them before merging to `main`.

## 3. Performance & 60 FPS Standard

- **Target:** Aim for a smooth **60 FPS** at all times on typical laptops and modern browsers.
- **Measure First:** Use the built-in `F3` overlay (FPS, frame ms, draw calls, triangles) before guessing at optimizations.
- **Mandatory Techniques (Apply Proactively):**
  - **Fixed Timestep + Clamped Delta Time:** Cap `dt` (for example `<= 0.05s`) so switching tabs never explodes physics.
  - **Pixel Ratio Cap:** Clamp `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
  - **Culling & Unloading:** Use camera frustum culling, distance fog/hiding, and chunk streaming/unloading for large or endless worlds.
  - **Dispose Everything Removed:** Always call `.dispose()` on Three.js geometries, materials, and textures via `src/core/dispose.js`.
  - **Batching & Pooling:** Use `InstancedMesh` for repeated props (trees, rocks, coins) and object pools for projectiles or particles.
  - **Light & Shadow Discipline:** Keep real-time shadow lights to a minimum (usually 1 directional light). Prefer baked/hemisphere ambient light.
- **Educate on Limits:** If a request will cause lag or is impossible in a browser (for example millions of unique high-poly meshes or real-time path tracing), pause, explain the trade-off in plain English, and propose a fast industry alternative.

## 4. Graphics, Icons & Art (ZenIMG First)

- **Default Tool:** Always use **[ZenIMG](https://github.com/SamSeenX/ZenIMG)** to generate 2D game graphics, icons, logos, HUD art, splash/OG images, sprites, and simple PNG textures.
- **No Paid Image AI by Default:** Do NOT call Nano Banana or other high-cost AI image generators unless the user explicitly demands it.
- **3D Meshes:** For Three.js 3D shapes, start with procedural low-poly geometry and primitives (fast, tiny bundle, easy to tweak). Bring in external `.glb` models only when requested.

## 5. Procedural Maps & Pro Techniques

- When a game needs maps, terrain, dungeons, or endless worlds, follow `docs/guides/PROCEDURAL_MAPS.md` (seeded PRNG + multi-noise / fBm octaves + chunk unloading).
- Even if the user does not know the words for pro techniques (coyote time, input buffering, hitstop, screen shake, state machines), apply them when they make the game feel better and briefly tell the user what you added. See `docs/guides/PRO_TECHNIQUES.md`.

## 6. Security & Error Resilience

- **Sanitize Dynamic HTML:** Run any dynamic or user-provided text through `src/utils/sanitize.js` before inserting into `.innerHTML`.
- **Global Error Overlay:** Keep `src/core/errorOverlay.js` installed so runtime errors show a helpful message instead of a blank screen.
- **No Secrets:** Never hardcode API keys or tokens in client-side code.

## 7. Git Workflow (Local-First)

- **Local by Default:** Unless the user links a GitHub remote, manage version control entirely with local Git.
- **Feature Branches:** Never build directly on `main`. Always branch off to `feature/<short-name>`.
- **Save Flow (Merge & Clean Up):**
  1. Check file lengths (under 200 lines) and run `npm run build`.
  2. Commit changes on `feature/<short-name>`.
  3. Switch to `main` and merge `feature/<short-name>` (`git merge --no-ff`).
  4. Tag major milestones with annotated tags (for example `git tag -a v0.2.0 -m "Added procedural terrain"`).
  5. Delete the merged feature branch (`git branch -d feature/<short-name>`).
- **If GitHub Remote Exists:** Push `main` and tags only when the user asks, or use a PR flow if configured.
- **Dual-Branch Deploy (Cloudflare Pages Recommended):** Keep `main` for daily saves (zero deploy builds) and use a dedicated `deploy` branch for live publishing. On **"save and deploy"**, confirm `main` is clean/tagged and `npm run build:web` passes, then fast-forward `main` into `deploy` and push `origin/deploy`. See `docs/guides/DEPLOYMENT.md`.

## 8. Web Pages & Default `/` + `/play/` Layout (`ssg.samseen.dev`)

- By default, every game ships with a **simple, cozy landing page at `/`** built with **[Vanilla SSG by SamSeen](https://ssg.samseen.dev)** (`https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen`) inside `landing/`, featuring a big **Play Now** button pointing to `/play/`.
- Keep `npm run dev` launching the game directly for fast iteration, and use `npm run build:web` to bundle the landing page into `dist/` and the game into `dist/play/` (`BUILD_TARGET=web`, `base: '/play/'`).
- Only skip or change this `/` + `/play/` structure when the user explicitly asks to change it.
- Remove `landing/.git` and keep `landing/node_modules/` and `landing/dist/` in `.gitignore`. Keep the visual tone playful, cozy, and mobile-friendly unless the user requests another mood.

## 9. Progressive Education & Communication

- **TLDR First:** Every reply starts with 2 to 3 concise bullets before details.
- **Playable First:** Build the smallest playable version first (move, goal, restart) before polishing menus, skins, or particles.
- **Check Scope & Fun First:** Do not blindly follow oversized requests (for example online multiplayer or 20 features in one go). Gently explain why a smaller version is smarter, confirm the core loop feels fun first, and propose a realistic roadmap.
- **Phased Step-by-Step Building:** Always break big requests into small numbered phases (Phase 1: core playable slice, Phase 2: rules/scoring, Phase 3: juice/audio/art). Finish, test, and save one step before moving to the next so beginners stay in control and learn steadily.
- **Teach as You Go:** Introduce 1 new game dev term per milestone and log it in `docs/LEARN.md`.
- **No Jargon Walls:** Keep explanations short, friendly, and backed by everyday analogies.
- **Auto-Open Browser on Start (Vite Only):** On **"run the game" / "start game"**, run `npm install` first if `node_modules/` is missing, then start Vite with **`npm run dev`**. **Never** use Python (`python -m http.server`) or another static server (Vite is required for bare imports like `three`). Try opening the local URL in the default browser (`open <url>` on macOS, `start <url>` on Windows, `xdg-open <url>` on Linux) and always print the clickable URL as a fallback.
