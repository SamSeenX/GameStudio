# Pro Game Techniques (Silent Upgrades)

Even when a player or beginner never asks for these by name, AI agents should apply them whenever they fit, then mention the one new concept added.

## Performance & Architecture

- **Frustum Culling:** Skip rendering objects outside the camera view. Three.js enables this automatically for meshes, and you should verify bounding spheres stay accurate when modifying geometry.
- **Occlusion & Distance Hiding:** Use fog matched to the camera `far` plane so distant props fade smoothly and disappear cleanly instead of drawing forever.
- **InstancedMesh:** When repeating the same shape many times (trees, grass, coins, bullets), render all copies in **one draw call** instead of hundreds.
- **Object Pooling:** Instead of creating and destroying bullets, sparks, or floating coins every frame, keep a reusable array (pool) and flip them active/inactive. Zero stutter from garbage collection.
- **Spatial Partitioning (Grid / Quadtree):** When checking collisions among many objects, only check neighbors inside the same grid cell instead of testing every object against every other object.
- **LOD (Level of Detail):** Show detailed models close up and simpler shapes far away.
- **Fixed Timestep + Delta Clamping:** Run movement/physics at a steady rate (`1/60s`) and cap frame delta (`<= 0.05s`) so games behave identically across 60Hz, 120Hz, and slow laptops.

## Game Feel ("Juice")

- **Coyote Time:** Allow a player to jump for ~0.1 seconds *after* walking off a ledge. Players feel like the controls are fair and crisp.
- **Input Buffering:** If a player presses jump slightly *before* touching the ground, remember it and jump the instant they land.
- **Hitstop (Impact Freeze):** Pause movement for 2 to 4 frames on a big hit or score burst to make impacts feel weighty.
- **Screen Shake:** Add a tiny decaying camera offset on explosions, landings, or damage.
- **Easing & Lerp:** Smoothly glide cameras, UI bars, and doors toward their targets instead of snapping abruptly.
- **Telegraphing:** Flash an enemy or play a short wind-up cue before an attack so players can react skillfully.

## Tactile Haptic Feedback (Mobile Feel)

Tiny vibrations make buttons, jumps, pickups, and hits feel physical on phones.

- **Use `navigator.vibrate()` safely:** Always guard with `if ('vibrate' in navigator)` so desktop browsers and iOS Safari (which ignores Vibration API) fail silently with zero errors.
- **Short crisp pulses:** Keep normal taps tiny (`10` to `20 ms`), pickups bright (`[15, 30, 15]`), and heavy hits firm (`40` to `60 ms`). Never buzz continuously during movement.
- **Throttle triggers:** Enforce a small cooldown (for example `>= 50 ms`) so rapid collisions do not turn the phone into a buzzer.
- **Respect player comfort:** Add a toggle or honor mute/haptics preference when building a settings menu.
- **Pair with visuals:** Because iOS Safari does not vibrate on web pages, always combine haptics with visual juice (tiny scale pop, color flash, or hitstop) so every phone feels responsive.

## Web Audio API Sound Effects (Zero Asset Bloat)

Instead of loading dozens of heavy MP3 files, synthesize playful sound effects right in the browser using the **Web Audio API**.

- **Unlock on first gesture:** Browsers block audio until the player taps, clicks, or presses a key. Lazily create and call `audioCtx.resume()` inside the first pointer or keyboard event.
- **Keep one shared `AudioContext`:** Reuse a single context for the whole game so you never hit browser audio context limits.
- **Use simple building blocks:**
  - **Jump / Pop:** Short sine or triangle oscillator ramping pitch up quickly over `0.08` to `0.15 s`.
  - **Coin / Pickup:** Two-note rising chime (for example `523 Hz` then `784 Hz`) with a fast fade-out.
  - **Hit / Thud:** Low square or sawtooth drop (`180 Hz` down to `45 Hz`) with a short gain envelope.
  - **Win Jingle:** Three or four bright arpeggio notes spaced `~90 ms` apart.
- **Prevent clicking pops:** Always ramp gain down to near zero (`exponentialRampToValueAtTime(0.0001, end)`) instead of cutting oscillators off abruptly.
- **Include a Mute toggle:** Keep a simple `muted` flag so players can turn sound on/off easily on mobile and desktop.

## Clean Code & Reliability

- **State Machine:** Track clear game states (`MENU`, `PLAYING`, `PAUSED`, `GAME_OVER`) instead of tangled booleans like `isDead && !isMenu && !isPaused`.
- **Single Source of Truth:** Keep constants (speed, gravity, colors, chunk size) in one place so tuning feels effortless.
- **Zero-Asset Prototype First:** Build the playable loop with clean low-poly primitives first, then upgrade visuals with [ZenIMG](https://github.com/SamSeenX/ZenIMG) icons, HUD art, and textures.
- **Memory Disposal:** Every removed scene, chunk, or temporary geometry must run through `disposeObject3D()`.

## Reality Check Rule (Educate First)

When a request would hurt performance or feel overwhelming (for example thousands of dynamic shadow-casting lights, real-time water reflections on every surface, 500MB of textures, or jumping straight into online multiplayer):
1. Explain plainly why it slows down a browser or makes the project hard to finish.
2. Share what pro games actually use to get the same result fast (baked lighting, hemisphere light, fog, instancing, or a small single-player vertical slice first).
3. Break the better path into 2 to 4 tiny steps and offer to build **Step 1** right away.
