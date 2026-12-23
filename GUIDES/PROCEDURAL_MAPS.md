# Procedural Maps Guide (Seeds & Multi-Noise)

Use this guide whenever a game needs generated terrain, islands, caves, dungeons, forests, or endless worlds.

## 1. Why Use a Seed?

`Math.random()` gives different results every time and cannot replay a map. A **seeded PRNG** (like `createSeededRandom` in `src/utils/noise.js`) turns a seed such as `"dragon-island"` or `42` into the exact same sequence of numbers every time.

- Players can share cool world seeds with friends.
- Bugs are repeatable because the world generates the same way.
- You do not have to store huge map files on disk.

## 2. Single Noise vs Multi-Noise (fBm)

- **Single noise** looks smooth and blobby, like soft hills made of clay.
- **Multi-noise / fBm (Fractal Brownian Motion)** stacks several layers (called **octaves**) of noise together:
  - Layer 1 (low frequency, tall amplitude): big continents and valleys.
  - Layer 2 (medium frequency, medium amplitude): hills and ridges.
  - Layer 3+ (high frequency, small amplitude): bumps, rocks, and coastline detail.

```js
import { createNoise2D, fbm2D } from '../utils/noise.js'

const noise = createNoise2D('my-world-seed')
const height = fbm2D(noise, x * 0.02, z * 0.02, {
  octaves: 4,
  lacunarity: 2.0,   // How much finer each layer gets
  persistence: 0.5   // How much smaller each layer's height gets
})
```

## 3. Combining Multiple Maps (Biomes)

Pro games rarely use just one noise map. Create **two or three separate seeded noise maps**:

- **Elevation** (low = ocean, mid = plains, high = mountains, peak = snow)
- **Moisture** (dry = desert, mid = forest, wet = jungle or swamp)
- **Temperature** (cold = tundra, warm = savanna)

Match elevation + moisture together to pick a biome color, tree density, or enemy type.

## 4. Domain Warping (Optional Magic Trick)

If terrain looks slightly grid-like or repetitive, offset `(x, z)` using a second small noise value before sampling the main height. That bends straight ridges into natural rivers, canyons, and swirling cliffs.

## 5. Chunk Streaming & Unloading (60 FPS Rule)

Never generate an entire infinite world at once.

- Split the world into square **chunks** (for example `32 x 32` units each).
- Track the chunk `(cx, cz)` the player stands in.
- **Load** only chunks inside `viewDistance` (for example radius 3).
- **Unload & dispose** chunks outside `viewDistance + 1` using `disposeObject3D()` from `src/core/dispose.js`.
- **Cache cheap data** or regenerate from the seed on demand so memory stays flat.
- **Batch props** inside each chunk with `THREE.InstancedMesh` instead of adding hundreds of separate tree/rock meshes.

## 6. Quick Terms to Teach Beginners

- **Seed:** The magic word or number that locks a random world in place.
- **Octave:** One detail layer of noise (mountains -> hills -> rocks).
- **Persistence:** How strongly the tiny layers affect the final shape.
- **Biome:** A zone with its own look and rules (desert, forest, snow).
- **Chunk:** One square tile of a big world that loads when you walk close and unloads when you leave.
