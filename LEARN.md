# LEARN.md — Game Dev Concepts Unlocked

Your personal log of real game development terms learned while building with GameStudio. After each milestone, ask your AI agent **"teach me"** to add a new short entry here.

## Starter Concepts (Already Built Into GameStudio)

- **Game Loop** — A repeating cycle (update math, then draw frame) that keeps the game alive about 60 times every second. (`src/core/loop.js`)
- **Delta Time (`dt`) & Fixed Timestep** — Measuring how much real time passed between frames so your player moves at the same speed on slow and fast computers.
- **FPS (Frames Per Second)** — How many pictures the game draws each second. Press `F3` to watch it live. 60 FPS feels smooth.
- **Draw Call** — One instruction sent from the CPU to the graphics card to draw something. Fewer draw calls usually means faster games.
- **Seeded Random (PRNG)** — A fake-random number generator controlled by a seed word or number. Same seed always builds the exact same world. (`src/utils/noise.js`)
- **Fog & Far Clipping** — Hiding distant objects cleanly so the graphics card does less work and the world looks atmospheric.
- **Memory Disposal (`.dispose()`)** — Throwing away unused 3D shapes and textures so the browser does not slow down or crash over time. (`src/core/dispose.js`)
- **Pointer Events & Analog Input** — One browser event system that handles touch, pen, and mouse together, plus pushing a stick halfway to walk slowly instead of snapping to full speed. (`src/ui/touchControls.js`)

## Next Concepts to Unlock

- **Frustum Culling** — Skip drawing anything outside the camera view.
- **Multi-Noise / fBm** — Layer big hills with tiny bumps to make natural terrain.
- **Chunk Loading & Unloading** — Only keep the pieces of the map near the player in memory.
- **InstancedMesh** — Draw hundreds of trees or coins in one single draw call.
- **Object Pooling** — Reuse bullets and particles instead of creating and deleting them constantly.
- **Game Juice (Hitstop & Screen Shake)** — Tiny visual pauses and shakes that make hits feel awesome.
- **Haptic Feedback (`navigator.vibrate`)** — Short, guarded phone vibrations paired with visual pops for taps, jumps, and hits.
- **Web Audio API SFX** — Building crisp jumps, chimes, and thuds with math waves in code instead of heavy MP3 downloads.
