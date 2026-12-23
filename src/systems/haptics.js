const COOLDOWN_MS = 50

/**
 * Guarded, throttled tactile haptic feedback helper.
 * Fails silently on desktop and iOS Safari where navigator.vibrate is absent.
 */
export function createHaptics() {
  const supported = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
  let enabled = true
  let lastTriggerAt = 0

  function trigger(pattern) {
    if (!supported || !enabled) return false
    const now = performance.now()
    if (now - lastTriggerAt < COOLDOWN_MS) return false
    lastTriggerAt = now
    try {
      return navigator.vibrate(pattern)
    } catch {
      return false
    }
  }

  return {
    supported,
    isEnabled: () => enabled,
    setEnabled(value) {
      enabled = Boolean(value)
    },
    tap: () => trigger(12),
    jump: () => trigger(16),
    pickup: () => trigger([14, 28, 14]),
    hit: () => trigger(45),
    win: () => trigger([20, 40, 20, 40, 35]),
  }
}
