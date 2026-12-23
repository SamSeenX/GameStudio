import * as THREE from 'three'

const SPEED = 9
const ARENA_LIMIT = 36
const CAMERA_OFFSET = new THREE.Vector3(0, 10, 12)

/**
 * Creates the starter player cube and updates movement + smooth camera follow.
 */
export function createPlayer(scene) {
  const geo = new THREE.BoxGeometry(1.1, 1.1, 1.1)
  const mat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    roughness: 0.3,
    metalness: 0.2,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(0, 0.55, 0)
  mesh.castShadow = true
  scene.add(mesh)

  const targetCamPos = new THREE.Vector3()
  const moveDir = new THREE.Vector3()
  let bobTime = 0

  function update(dt, input, camera) {
    const { x, z } = input.getMoveAxes()
    moveDir.set(x, 0, z)
    if (moveDir.lengthSq() > 0) {
      if (moveDir.lengthSq() > 1) moveDir.normalize()
      mesh.position.x += moveDir.x * SPEED * dt
      mesh.position.z += moveDir.z * SPEED * dt
      mesh.rotation.y = Math.atan2(moveDir.x, moveDir.z)
      bobTime += dt * 10 * moveDir.length()
    }

    mesh.position.x = THREE.MathUtils.clamp(mesh.position.x, -ARENA_LIMIT, ARENA_LIMIT)
    mesh.position.z = THREE.MathUtils.clamp(mesh.position.z, -ARENA_LIMIT, ARENA_LIMIT)
    mesh.position.y = 0.55 + (moveDir.lengthSq() > 0 ? Math.abs(Math.sin(bobTime)) * 0.14 : 0)

    targetCamPos.copy(mesh.position).add(CAMERA_OFFSET)
    camera.position.lerp(targetCamPos, 1 - Math.exp(-8 * dt))
    camera.lookAt(mesh.position.x, 0.6, mesh.position.z)
  }

  return { mesh, update }
}
