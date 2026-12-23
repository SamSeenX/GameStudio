/**
 * Converts a string or number seed into a stable 32-bit integer.
 */
function hashSeed(seed) {
  const str = String(seed)
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * Deterministic seeded random generator (Mulberry32).
 * Same seed always produces the exact same sequence of numbers in [0, 1).
 */
export function createSeededRandom(seed = 'gamestudio') {
  let state = hashSeed(seed)
  return function nextRandom() {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function fade(t) {
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

/**
 * Builds a fast, seeded 2D value noise sampler returning values in [0, 1].
 */
export function createNoise2D(seed = 'gamestudio') {
  const seedHash = hashSeed(seed)

  function hash2D(ix, iy) {
    let h = seedHash ^ Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263)
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296
  }

  return function sampleNoise(x, y) {
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    const fx = fade(x - ix)
    const fy = fade(y - iy)

    const a = hash2D(ix, iy)
    const b = hash2D(ix + 1, iy)
    const c = hash2D(ix, iy + 1)
    const d = hash2D(ix + 1, iy + 1)

    return lerp(lerp(a, b, fx), lerp(c, d, fx), fy)
  }
}

/**
 * Multi-noise (Fractal Brownian Motion / fBm).
 * Combines several detail layers (octaves) for natural terrain heightmaps.
 */
export function fbm2D(noise2D, x, y, options = {}) {
  const octaves = options.octaves ?? 4
  const lacunarity = options.lacunarity ?? 2.0
  const persistence = options.persistence ?? 0.5

  let total = 0
  let frequency = 1
  let amplitude = 1
  let maxAmplitude = 0

  for (let i = 0; i < octaves; i++) {
    total += noise2D(x * frequency, y * frequency) * amplitude
    maxAmplitude += amplitude
    amplitude *= persistence
    frequency *= lacunarity
  }

  return maxAmplitude > 0 ? total / maxAmplitude : 0
}
