const FIXED_DT = 1 / 60
const MAX_DT = 0.05

/**
 * Fixed-timestep game loop with delta clamping.
 * Keeps movement and physics consistent across fast and slow screens.
 */
export function createGameLoop({ onUpdate, onRender }) {
  let rafId = 0
  let running = false
  let lastTime = 0
  let accumulator = 0

  function frame(now) {
    if (!running) return
    const rawDt = (now - lastTime) / 1000
    lastTime = now

    const dt = Math.min(Math.max(rawDt, 0), MAX_DT)
    accumulator += dt

    while (accumulator >= FIXED_DT) {
      onUpdate(FIXED_DT)
      accumulator -= FIXED_DT
    }

    onRender(dt, rawDt * 1000)
    rafId = requestAnimationFrame(frame)
  }

  return {
    start() {
      if (running) return
      running = true
      lastTime = performance.now()
      accumulator = 0
      rafId = requestAnimationFrame(frame)
    },
    stop() {
      running = false
      cancelAnimationFrame(rafId)
    },
  }
}
