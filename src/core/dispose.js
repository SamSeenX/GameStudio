/**
 * Disposes a Three.js material and any attached texture maps.
 */
function disposeMaterial(material) {
  if (!material) return
  for (const key of Object.keys(material)) {
    const value = material[key]
    if (value && value.isTexture) {
      value.dispose()
    }
  }
  material.dispose()
}

/**
 * Recursively frees GPU memory for any Three.js object and its children.
 * Always call this when unloading chunks or removing objects from the scene.
 */
export function disposeObject3D(object) {
  if (!object) return
  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose()
    }
    if (Array.isArray(child.material)) {
      child.material.forEach(disposeMaterial)
    } else if (child.material) {
      disposeMaterial(child.material)
    }
  })
  if (object.parent) {
    object.parent.remove(object)
  }
}
