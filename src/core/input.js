/**
 * Tracks currently pressed keys and supports single-press toggle callbacks.
 */
export function createInput() {
  const keys = new Set()
  const keyDownHandlers = new Map()
  let virtualX = 0
  let virtualZ = 0

  function onKeyDown(event) {
    const code = event.code
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'F3'].includes(code)) {
      event.preventDefault()
    }
    if (!keys.has(code)) {
      const handler = keyDownHandlers.get(code)
      if (handler) handler()
    }
    keys.add(code)
  }

  function onKeyUp(event) {
    keys.delete(event.code)
  }

  function onBlur() {
    keys.clear()
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onBlur)

  return {
    isPressed(code) {
      return keys.has(code)
    },
    setVirtualAxes(x, z) {
      virtualX = Math.max(-1, Math.min(1, x))
      virtualZ = Math.max(-1, Math.min(1, z))
    },
    getMoveAxes() {
      const keyX =
        (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
        (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0)
      const keyZ =
        (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) -
        (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0)
      const x = keyX !== 0 ? keyX : virtualX
      const z = keyZ !== 0 ? keyZ : virtualZ
      return { x, z }
    },
    onPress(code, handler) {
      keyDownHandlers.set(code, handler)
    },
    destroy() {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      keys.clear()
      keyDownHandlers.clear()
    },
  }
}
