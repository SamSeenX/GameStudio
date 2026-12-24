export const GAME_STATES = Object.freeze({
  MENU: 'MENU',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
})

/**
 * Tiny finite state machine for clean Start, Play, Pause, and Restart flows.
 * Replaces tangled boolean flags like isPaused && !isDead && !isMenu.
 */
export function createGameState(initialState = GAME_STATES.MENU) {
  let current = initialState
  const listeners = new Set()

  function notify(next, prev) {
    for (const listener of listeners) {
      listener(next, prev)
    }
  }

  return {
    get: () => current,
    is: (state) => current === state,
    set(next) {
      if (!Object.values(GAME_STATES).includes(next) || next === current) {
        return current
      }
      const prev = current
      current = next
      notify(next, prev)
      return current
    },
    togglePause() {
      if (current === GAME_STATES.PLAYING) return this.set(GAME_STATES.PAUSED)
      if (current === GAME_STATES.PAUSED) return this.set(GAME_STATES.PLAYING)
      return current
    },
    onChange(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
