import * as THREE from 'three'

/**
 * The one shared petal geometry every rose (and leaf) reuses.
 *
 * Built from a subdivided plane anchored at its base, extending
 * along +Y. Vertices are shaped into a petal: narrowed at the base,
 * widest mid-blade, edges cupped toward the viewer (+Z), and the
 * tip curling away (−Z) — enough to read as a soft layered petal
 * from the front, side, and back.
 */
function createPetalGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(1, 1.3, 6, 8)
  geometry.translate(0, 0.65, 0)

  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const y = position.getY(i)
    const v = y / 1.3 // 0 at base, 1 at tip

    const widthFactor = Math.pow(Math.sin(Math.PI * (0.15 + 0.7 * v)), 0.75)
    const taperedX = x * widthFactor
    const edgeCup = Math.pow(Math.abs(x) * 2, 2) * 0.2 * (0.35 + 0.65 * v)
    const tipCurl = -0.26 * Math.pow(v, 3)
    const ridge = Math.sin(v * Math.PI) * 0.05

    position.setXYZ(i, taperedX, y, edgeCup + tipCurl + ridge)
  }

  geometry.computeVertexNormals()
  return geometry
}

export const petalGeometry: THREE.BufferGeometry = createPetalGeometry()

export const budGeometry: THREE.SphereGeometry = new THREE.SphereGeometry(0.3, 14, 10)
