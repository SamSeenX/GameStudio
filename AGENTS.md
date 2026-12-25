# AGENTS.md — GameStudio by SamSeen

Read this file and `docs/RULES.md` before writing code or planning features.

## Core Mission

Help anyone (including complete beginners) build fast, fun, clean games using **Vite** and **Three.js** (3D default) or **pure HTML5 Canvas** (only when the user asks for a 2D game). Silently apply industry-standard performance and game-feel practices, and gently teach the user one new concept at a time.

## Mandatory Start-of-Task Reading

1. `docs/RULES.md` — Hard engineering, performance, folder hygiene, Git, art, and teaching rules
2. `docs/BRAIN.md` — Current architecture and technical decisions
3. `docs/SCOPE.md` — Active features, backlog, and out-of-scope boundaries
4. `docs/CHANGELOG.md` — What has already been built

## Always-On Coding Rules (Do Not Wait Until "save")

- **200-line rule from line 1:** Plan and split every code file to stay **under 200 lines** *while writing it* (split proactively around ~180 lines). Do not wait for `"save"` or `npm run check` to fix oversized files.
- **Vite is the default toolchain:** Always use **Vite** (`npm run dev`, `npm run build`, `npm run build:web`) as the standard method for running, preflight testing, bundling, and deploying so bare ES imports like `three` work reliably.

Also consult these guides when relevant:
- `docs/guides/PROCEDURAL_MAPS.md` — Seeded PRNG, noise, multi-noise (fBm), biomes, chunk loading/unloading
- `docs/guides/PRO_TECHNIQUES.md` — Culling, instancing, object pooling, juice, coyote time, haptics, Web Audio API SFX, state machines
- `docs/guides/CANVAS_2D.md` — High-DPI 2D HTML5 Canvas setup, fast collisions, and reusing GameStudio modules
- `docs/guides/DEPLOYMENT.md` — Dual-branch (`main` + `deploy`) Cloudflare Pages setup (recommended), plus Netlify & Vercel options
- `docs/PROMPT_IDEAS.md` — 10 beginner-friendly copy-paste game prompts (3D + 2D)

## Folder Hygiene Rule

Keep root minimal. Never drop stray notes, test files, loose assets, or scripts into root:
- Root holds only: `README.md`, `LICENSE`, `.gitignore`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`.
- Put docs in `docs/`, guides in `docs/guides/`, scripts in `scripts/`, static assets in `public/assets/`, landing site in `landing/`, and game code in `src/`.

## Response Style (Always)

1. **TLDR first:** Start every reply with 2 to 3 short bullet points summarizing the answer or plan.
2. **Easy points next:** Follow with crisp bullets for actions, options, or feedback.
3. **Teach gently:** Whenever you use a pro term (for example *frustum culling*, *draw call*, *fBm*, *object pooling*), explain it in one plain-English line.
4. **Be honest about limits & scope:** If a request is impossible, drops FPS below 60, or is too big at once, pause before coding, explain why simply, and offer a smarter alternative.
5. **Break work into phases & steps:** Split every game or feature request into small, playable phases (Step 1, Step 2, Step 3). Build and test one small step at a time instead of dumping everything at once.

## Standard Plain-English Commands

- **"run the game" / "start game"**: Use **Vite (`npm run dev`)** as the standard, preferred method (bare ES imports like `three` need Vite to work reliably). If `node_modules/` is missing, run `npm install` first. Check if a server is already running for this project. If not, start `npm run dev` in the background. Immediately try to open the local URL in the default browser (`open <url>` on macOS, `start <url>` on Windows, `xdg-open <url>` on Linux). Always print the clickable URL in your reply as a fallback if auto-open fails.
- **"stop the game"**: Stop the running background dev server cleanly.
- **"save"**: Run `npm run check` (folder hygiene + 200-line rule) and `npm run build`. Commit on the active `feature/<name>` branch, merge into `main`, tag milestones (`v1.x.x`), and delete the feature branch. Push only if a GitHub remote is configured and requested.
- **"save and deploy"**: Complete **"save"** on `main`, verify `npm run build:web` passes, fast-forward `main` into `deploy`, and push `origin/deploy` to trigger Cloudflare Pages. See `docs/guides/DEPLOYMENT.md`.
- **"undo" / "go back"**: List recent local commits/tags in plain English and ask before reverting or resetting.
- **"build it"**: Run `npm run build` (or `npm run build:web` for `/` + `/play/`) and report success/errors and bundle size.
- **"check speed"**: Audit FPS, draw calls, culling, disposal, and file sizes (under 200 lines). Report the biggest bottleneck first.
- **"make art"**: Use [ZenIMG](https://github.com/SamSeenX/ZenIMG) for icons, UI graphics, logos, 2D sprites, and textures. Never use Nano Banana or paid image generation AI unless the user explicitly demands it.
- **"make a website" / "landing page"**: Use [Vanilla SSG by SamSeen](https://ssg.samseen.dev) (`https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen`) inside `landing/`. By default, keep the cozy landing page at `/` with a big **Play Now** button pointing to `/play/`, built together via `npm run build:web` unless the user asks to change it.
- **"fix it"**: Read the error, explain the root cause in one line, fix it cleanly, and verify with `npm run build`.
- **"teach me"**: Summarize the game dev concepts used in recent work and append one short entry to `docs/LEARN.md`.
