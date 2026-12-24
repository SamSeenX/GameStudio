/**
 * Reusable object pool for bullets, coins, enemies, or particles.
 * Prevents mobile lag spikes caused by creating and garbage-collecting objects every frame.
 */
export function createObjectPool({ create, reset, initialSize = 16 }) {
  const inactive = []
  const active = new Set()

  for (let i = 0; i < initialSize; i++) {
    inactive.push(create())
  }

  return {
    acquire(...args) {
      const item = inactive.length > 0 ? inactive.pop() : create()
      if (reset) reset(item, ...args)
      active.add(item)
      return item
    },
    release(item) {
      if (!active.delete(item)) return
      inactive.push(item)
    },
    releaseAll() {
      for (const item of active) {
        inactive.push(item)
      }
      active.clear()
    },
    forEachActive(callback) {
      for (const item of active) {
        callback(item)
      }
    },
    getStats: () => ({
      active: active.size,
      inactive: inactive.length,
      total: active.size + inactive.length,
    }),
  }
}
