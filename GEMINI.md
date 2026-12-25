# GEMINI.md

Follow [AGENTS.md](AGENTS.md) and [docs/RULES.md](docs/RULES.md) strictly on every task in this repository.

Quick reminders:
- Start replies with a short **TLDR** (2 to 3 bullets).
- Follow the **200-line cap** per code file *from the start* while writing code (proactively split around ~180 lines — do not wait until `"save"`).
- Default to **Vite + Three.js** (pure Canvas only if user asks for 2D). Use Vite (`npm run dev` / `npm run build`) as the standard method for running, preflight testing, and deploying.
- Target **60 FPS** with culling, chunk unloading, instancing, pooling, and proper `.dispose()`.
- Use **ZenIMG** (`https://github.com/SamSeenX/ZenIMG`) for 2D graphics, icons, sprites, and textures.
- On **"start game" / "run the game"**, run `npm install` if `node_modules/` is missing, start Vite with `npm run dev` as the preferred method, try opening the URL in the browser automatically, and include the clickable URL as a fallback.
