/**
 * Lightweight Web Audio API sound effects synthesizer.
 * Zero external audio files, single shared AudioContext, unlocked on first gesture.
 */
export function createAudio() {
  let ctx = null
  let muted = false

  function getContext() {
    if (muted) return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!ctx) ctx = new AudioCtx()
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    return ctx
  }

  function unlock() {
    getContext()
  }

  function playTone({ type = 'sine', startFreq = 440, endFreq = startFreq, duration = 0.1, gainPeak = 0.12, delay = 0 }) {
    const audioCtx = getContext()
    if (!audioCtx) return

    const now = audioCtx.currentTime + delay
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(startFreq, now)
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration)
    }

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(audioCtx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  function installUnlock() {
    const onGesture = () => {
      unlock()
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
    window.addEventListener('pointerdown', onGesture, { passive: true })
    window.addEventListener('keydown', onGesture)
  }

  return {
    installUnlock,
    unlock,
    isMuted: () => muted,
    setMuted(value) {
      muted = Boolean(value)
    },
    toggleMute() {
      muted = !muted
      if (!muted) unlock()
      return muted
    },
    playTap: () => playTone({ type: 'sine', startFreq: 520, endFreq: 660, duration: 0.06, gainPeak: 0.08 }),
    playJump: () => playTone({ type: 'triangle', startFreq: 240, endFreq: 540, duration: 0.14, gainPeak: 0.12 }),
    playPickup: () => {
      playTone({ type: 'sine', startFreq: 523, duration: 0.08, gainPeak: 0.11, delay: 0 })
      playTone({ type: 'sine', startFreq: 784, duration: 0.14, gainPeak: 0.11, delay: 0.065 })
    },
    playHit: () => playTone({ type: 'sawtooth', startFreq: 180, endFreq: 48, duration: 0.16, gainPeak: 0.11 }),
    playWin: () => {
      const notes = [523, 659, 784, 1046]
      notes.forEach((freq, i) => {
        playTone({ type: 'triangle', startFreq: freq, duration: 0.16, gainPeak: 0.1, delay: i * 0.085 })
      })
    },
  }
}
