import * as THREE from 'three'

/**
 * Shared petal materials for the whole bouquet — one inner/outer/bud
 * material per rose colour, created once and reused by every petal
 * mesh instead of allocating a material per flower.
 */

export type RoseColorKind = 'deep' | 'dusty' | 'blush' | 'cream'

const COLOR_SPECS: Record<
  RoseColorKind,
  { outer: string; inner: string; bud: string }
> = {
  deep: { outer: '#a63a55', inner: '#86294a', bud: '#711d3e' },
  dusty: { outer: '#c9899e', inner: '#b86f83', bud: '#a35f73' },
  blush: { outer: '#eec3d2', inner: '#e2a8bf', bud: '#cf8faa' },
  cream: { outer: '#f6e8d4', inner: '#eeddc0', bud: '#dec39c' },
}

export type RoseMaterials = {
  outer: THREE.MeshStandardMaterial
  inner: THREE.MeshStandardMaterial
  bud: THREE.MeshStandardMaterial
}

export type RoseMaterialSet = Record<RoseColorKind, RoseMaterials>

function petalMaterial(color: string): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.62,
    metalness: 0,
    side: THREE.DoubleSide,
  })
}

export function createRoseMaterials(): RoseMaterialSet {
  return Object.fromEntries(
    Object.entries(COLOR_SPECS).map(([kind, spec]) => [
      kind,
      {
        outer: petalMaterial(spec.outer),
        inner: petalMaterial(spec.inner),
        bud: petalMaterial(spec.bud),
      },
    ]),
  ) as RoseMaterialSet
}

export function disposeRoseMaterials(set: RoseMaterialSet): void {
  Object.values(set).forEach((materials) => {
    materials.outer.dispose()
    materials.inner.dispose()
    materials.bud.dispose()
  })
}
