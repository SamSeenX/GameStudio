import './styles/main.css'
import './styles/touch.css'
import { installErrorOverlay } from './core/errorOverlay.js'
import { createEngine } from './core/renderer.js'
import { createInput } from './core/input.js'
import { createGameLoop } from './core/loop.js'
import { createWorld } from './game/world.js'
import { createPlayer } from './game/player.js'
import { createHUD } from './ui/hud.js'
import { createPerfOverlay } from './ui/perfOverlay.js'
import { createTouchControls } from './ui/touchControls.js'

installErrorOverlay()

const container = document.getElementById('app')
const engine = createEngine(container)
const input = createInput()
const perfOverlay = createPerfOverlay(engine.renderer)

createHUD('GameStudio by SamSeen')
createWorld(engine.scene)
const player = createPlayer(engine.scene)
createTouchControls({
  input,
  onToggleStats: () => perfOverlay.toggle(),
})

input.onPress('F3', () => perfOverlay.toggle())

const loop = createGameLoop({
  onUpdate(dt) {
    player.update(dt, input, engine.camera)
  },
  onRender(_dt, frameMs) {
    engine.renderer.render(engine.scene, engine.camera)
    perfOverlay.tick(frameMs)
  },
})

loop.start()
