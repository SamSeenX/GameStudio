import * as THREE from 'three'

/**
 * Creates a tuned Three.js WebGLRenderer, scene, and perspective camera.
 * Caps pixel ratio at 2 to stay smooth on high-DPI laptops and phones.
 */
export function createEngine(container) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#0f172a')
  scene.fog = new THREE.Fog('#0f172a', 26, 72)

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    80,
  )
  camera.position.set(0, 10, 13)

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  container.appendChild(renderer.domElement)

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  window.addEventListener('resize', onResize)

  return {
    scene,
    camera,
    renderer,
    destroy() {
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
