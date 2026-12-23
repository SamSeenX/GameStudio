import { sanitizeHTML } from '../utils/sanitize.js'

let overlayEl = null

function showError(title, message) {
  if (!overlayEl) {
    overlayEl = document.createElement('div')
    overlayEl.className = 'error-overlay'
    document.body.appendChild(overlayEl)
  }
  overlayEl.innerHTML =
    `<h2>${sanitizeHTML(title)}</h2>` +
    `<p>${sanitizeHTML(message)}</p>`
}

/**
 * Registers global handlers so runtime bugs show a readable overlay
 * instead of leaving the player with a silent blank screen.
 */
export function installErrorOverlay() {
  window.addEventListener('error', (event) => {
    const detail = event.message || 'Unknown runtime error.'
    showError('Game hit a bump', detail)
  })

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason instanceof Error
      ? event.reason.message
      : String(event.reason)
    showError('Async task failed', reason)
  })
}
