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

## Clean Code & Reliability

- **State Machine:** Track clear game states (`MENU`, `PLAYING`, `PAUSED`, `GAME_OVER`) instead of tangled booleans like `isDead && !isMenu && !isPaused`.
- **Single Source of Truth:** Keep constants (speed, gravity, colors, chunk size) in one place so tuning feels effortless.
- **Zero-Asset Prototype First:** Build the playable loop with clean low-poly primitives first, then upgrade visuals with [ZenIMG](https://github.com/SamSeenX/ZenIMG) icons, HUD art, and textures.
- **Memory Disposal:** Every removed scene, chunk, or temporary geometry must run through `disposeObject3D()`.

## Reality Check Rule (Educate First)

When a request would hurt performance (for example thousands of dynamic shadow-casting lights, real-time water reflections on every surface, or loading 500MB of textures), tell the user immediately:
1. Why it slows down a browser or laptop.
2. What pro games actually use to fake the same look fast (baked lighting, hemisphere light, fog, instancing, low-poly textures).
3. Offer to build the fast version right away.
