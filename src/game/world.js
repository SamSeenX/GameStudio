import * as THREE from 'three'
import { createSeededRandom } from '../utils/noise.js'

/**
 * Builds the starter world: sky/ground lighting, arena floor,
 * and instanced pillars (all drawn in a single draw call).
 */
export function createWorld(scene) {
  const hemiLight = new THREE.HemisphereLight('#bae6fd', '#1e293b', 0.9)
  scene.add(hemiLight)

  const sunLight = new THREE.DirectionalLight('#fff7ed', 1.4)
  sunLight.position.set(16, 26, 12)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.set(1024, 1024)
  sunLight.shadow.camera.near = 1
  sunLight.shadow.camera.far = 70
  const d = 22
  sunLight.shadow.camera.left = -d
  sunLight.shadow.camera.right = d
  sunLight.shadow.camera.top = d
  sunLight.shadow.camera.bottom = -d
  scene.add(sunLight)

  const floorGeo = new THREE.PlaneGeometry(80, 80)
  const floorMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.9,
    metalness: 0.05,
  })
  const floor = new THREE.Mesh(floorGeo, floorMat)
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const grid = new THREE.GridHelper(80, 40, '#334155', '#1f2d42')
  grid.position.y = 0.01
  scene.add(grid)

  // InstancedMesh renders all 24 props in 1 draw call instead of 24.
  const propCount = 24
  const propGeo = new THREE.BoxGeometry(1, 1, 1)
  const propMat = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.7,
  })
  const pillars = new THREE.InstancedMesh(propGeo, propMat, propCount)
  pillars.castShadow = true
  pillars.receiveShadow = true

  const rand = createSeededRandom('gamestudio-starter')
  const dummy = new THREE.Object3D()
  for (let i = 0; i < propCount; i++) {
    const angle = (i / propCount) * Math.PI * 2 + rand() * 0.25
    const radius = 10 + rand() * 14
    const h = 1.2 + rand() * 3.8
    dummy.position.set(Math.cos(angle) * radius, h / 2, Math.sin(angle) * radius)
    dummy.scale.set(1 + rand() * 0.8, h, 1 + rand() * 0.8)
    dummy.updateMatrix()
    pillars.setMatrixAt(i, dummy.matrix)
  }
  pillars.instanceMatrix.needsUpdate = true
  scene.add(pillars)

  return { pillars }
}
