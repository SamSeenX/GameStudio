import { sanitizeHTML } from '../utils/sanitize.js'

/**
 * Toggleable performance overlay (press F3).
 * Shows live FPS, frame time, draw calls, and triangle count.
 */
export function createPerfOverlay(renderer) {
  const el = document.createElement('div')
  el.className = 'perf-overlay'
  el.hidden = true
  document.body.appendChild(el)

  let visible = false
  let frameCount = 0
  let elapsedMs = 0
  let fps = 60

  function renderText(frameMs) {
    const info = renderer.info.render
    el.innerHTML =
      `<div>FPS: ${sanitizeHTML(fps)}</div>` +
      `<div>Frame: ${sanitizeHTML(frameMs.toFixed(1))} ms</div>` +
      `<div>Calls: ${sanitizeHTML(info.calls)}</div>` +
      `<div>Tris: ${sanitizeHTML(info.triangles)}</div>`
  }

  return {
    toggle() {
      visible = !visible
      el.hidden = !visible
    },
    tick(frameMs) {
      frameCount += 1
      elapsedMs += frameMs
      if (elapsedMs >= 250) {
        fps = Math.round((frameCount * 1000) / elapsedMs)
        frameCount = 0
        elapsedMs = 0
        if (visible) renderText(frameMs)
      }
    },
  }
}
