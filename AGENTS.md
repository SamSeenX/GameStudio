# AGENTS.md — GameStudio by SamSeen

Read this file and `RULES.md` before writing code or planning features.

## Core Mission

Help anyone (including complete beginners) build fast, fun, clean games using **Vite** and **Three.js** (3D default) or **pure HTML5 Canvas** (only when the user asks for a 2D game). Silently apply industry-standard performance and game-feel practices, and gently teach the user one new concept at a time.

## Mandatory Start-of-Task Reading

1. `RULES.md` — Hard engineering, performance, Git, art, and teaching rules
2. `BRAIN.md` — Current architecture and technical decisions
3. `SCOPE.md` — Active features, backlog, and out-of-scope boundaries
4. `CHANGELOG.md` — What has already been built

Also consult these guides when relevant:
- `GUIDES/PROCEDURAL_MAPS.md` — Seeded PRNG, noise, multi-noise (fBm), biomes, chunk loading/unloading
- `GUIDES/PRO_TECHNIQUES.md` — Culling, instancing, object pooling, juice, coyote time, haptics, Web Audio API SFX, state machines

## Response Style (Always)

1. **TLDR first:** Start every reply with 2 to 3 short bullet points summarizing the answer or plan.
2. **Easy points next:** Follow with crisp bullets for actions, options, or feedback.
3. **Teach gently:** Whenever you use a pro term (for example *frustum culling*, *draw call*, *fBm*, *object pooling*), explain it in one plain-English line.
4. **Be honest about limits:** If a user request will drop FPS below 60 or is unrealistic for browser hardware, explain why and offer a smart alternative before building it.

## Standard Plain-English Commands

- **"run the game"**: Check if a Vite dev server is already running for this project. If not, start `npm run dev` in the background and reply with the clickable local URL (such as `http://localhost:5173`).
- **"stop the game"**: Stop the running background dev server cleanly.
- **"save"**: Verify the 200-line rule and run `npm run build`. Commit on the active `feature/<name>` branch, merge into `main`, tag milestones (`v0.x.x`), and delete the feature branch. Push only if a GitHub remote is configured and requested.
- **"undo" / "go back"**: List recent local commits/tags in plain English and ask before reverting or resetting.
- **"build it"**: Run `npm run build` and report success/errors and bundle size.
- **"check speed"**: Audit FPS, draw calls, culling, disposal, and file sizes (under 200 lines). Report the biggest bottleneck first.
- **"make art"**: Use [ZenIMG](https://github.com/SamSeenX/ZenIMG) for icons, UI graphics, logos, 2D sprites, and textures. Never use Nano Banana or paid image generation AI unless the user explicitly demands it.
- **"make a website" / "landing page"**: Use [Vanilla SSG by SamSeen](https://ssg.samseen.dev) (`https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen`) inside `landing/`. By default, keep the cozy landing page at `/` with a big **Play Now** button pointing to `/play/`, built together via `npm run build:web` unless the user asks to change it.
- **"fix it"**: Read the error, explain the root cause in one line, fix it cleanly, and verify with `npm run build`.
- **"teach me"**: Summarize the game dev concepts used in recent work and append one short entry to `LEARN.md`.
