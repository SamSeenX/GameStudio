const MAX_RADIUS = 42

/**
 * Adds a mobile-friendly virtual analog joystick and Stats toggle button.
 * Uses Pointer Events so dragging works identically on touch, pen, and mouse.
 */
export function createTouchControls({ input, onToggleStats, audio, haptics }) {
  const layer = document.createElement('div')
  layer.className = 'touch-layer'

  const pad = document.createElement('div')
  pad.className = 'joystick'
  pad.setAttribute('aria-label', 'Move joystick')

  const knob = document.createElement('div')
  knob.className = 'joystick__knob'
  pad.appendChild(knob)

  const actions = document.createElement('div')
  actions.className = 'touch-actions'

  const soundBtn = document.createElement('button')
  soundBtn.type = 'button'
  soundBtn.className = 'touch-btn'
  soundBtn.textContent = audio && audio.isMuted() ? 'Muted' : 'Sound'
  soundBtn.setAttribute('aria-label', 'Toggle sound effects')
  soundBtn.addEventListener('click', () => {
    if (!audio) return
    const isMuted = audio.toggleMute()
    soundBtn.textContent = isMuted ? 'Muted' : 'Sound'
    if (haptics) haptics.tap()
    if (!isMuted) audio.playTap()
  })

  const statsBtn = document.createElement('button')
  statsBtn.type = 'button'
  statsBtn.className = 'touch-btn'
  statsBtn.textContent = 'Stats'
  statsBtn.setAttribute('aria-label', 'Toggle performance stats')
  statsBtn.addEventListener('click', () => {
    if (haptics) haptics.tap()
    if (audio) audio.playTap()
    if (onToggleStats) onToggleStats()
  })

  if (audio) actions.appendChild(soundBtn)
  actions.appendChild(statsBtn)
  layer.appendChild(pad)
  layer.appendChild(actions)
  document.body.appendChild(layer)

  let activePointerId = null
  let centerX = 0
  let centerY = 0

  function updateFromPointer(clientX, clientY) {
    const dx = clientX - centerX
    const dy = clientY - centerY
    const dist = Math.hypot(dx, dy)
    const clamped = Math.min(dist, MAX_RADIUS)
    const angle = dist > 0 ? Math.atan2(dy, dx) : 0
    const offsetX = Math.cos(angle) * clamped
    const offsetY = Math.sin(angle) * clamped

    knob.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`
    input.setVirtualAxes(offsetX / MAX_RADIUS, offsetY / MAX_RADIUS)
  }

  function resetStick() {
    activePointerId = null
    pad.classList.remove('joystick--active')
    knob.style.transform = 'translate3d(0, 0, 0)'
    input.setVirtualAxes(0, 0)
  }

  function onPointerDown(event) {
    if (activePointerId !== null) return
    event.preventDefault()
    activePointerId = event.pointerId
    pad.setPointerCapture(activePointerId)
    pad.classList.add('joystick--active')

    const rect = pad.getBoundingClientRect()
    centerX = rect.left + rect.width / 2
    centerY = rect.top + rect.height / 2
    updateFromPointer(event.clientX, event.clientY)
  }

  function onPointerMove(event) {
    if (event.pointerId !== activePointerId) return
    event.preventDefault()
    updateFromPointer(event.clientX, event.clientY)
  }

  function onPointerUp(event) {
    if (event.pointerId !== activePointerId) return
    resetStick()
  }

  pad.addEventListener('pointerdown', onPointerDown)
  pad.addEventListener('pointermove', onPointerMove)
  pad.addEventListener('pointerup', onPointerUp)
  pad.addEventListener('pointercancel', onPointerUp)
  window.addEventListener('blur', resetStick)

  return {
    destroy() {
      pad.removeEventListener('pointerdown', onPointerDown)
      pad.removeEventListener('pointermove', onPointerMove)
      pad.removeEventListener('pointerup', onPointerUp)
      pad.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('blur', resetStick)
      input.setVirtualAxes(0, 0)
      layer.remove()
    },
  }
}
