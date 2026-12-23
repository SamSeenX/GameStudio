import { sanitizeHTML } from '../utils/sanitize.js'

/**
 * Renders a compact, beginner-friendly HUD with controls.
 */
export function createHUD(title = 'GameStudio by SamSeen') {
  const el = document.createElement('div')
  el.className = 'hud'
  el.innerHTML =
    `<div class="hud__title">${sanitizeHTML(title)}</div>` +
    `<div class="hud__subtitle">Starter 3D sandbox running on Vite + Three.js</div>` +
    `<div class="hud__keys"><strong>Move:</strong> Stick / WASD &nbsp;|&nbsp; <strong>Stats:</strong> F3 or Btn</div>`
  document.body.appendChild(el)
  return el
}
