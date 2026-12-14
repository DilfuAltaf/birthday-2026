import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { mulberry32, type FlowerPlacement } from './bouquetLayout'
import { petalGeometry } from './roseGeometry'

const LEAVES_PER_FLOWER = 3

/**
 * Leaves tucked around every flower base, as a single instanced
 * mesh reusing the shared petal geometry (stretched long and thin)
 * — one draw call for the whole leaf layer. Matrices are baked at
 * creation time inside the memo factory.
 */
export function BouquetLeaves({ placements }: { placements: readonly FlowerPlacement[] }) {
  const instancedLeaves = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: '#55684a',
      roughness: 0.85,
      metalness: 0,
      side: THREE.DoubleSide,
    })
    const mesh = new THREE.InstancedMesh(
      petalGeometry,
      material,
      placements.length * LEAVES_PER_FLOWER,
    )

    const dummy = new THREE.Object3D()
    const up = new THREE.Vector3(0, 1, 0)
    let slot = 0

    placements.forEach((flower, flowerIndex) => {
      const rand = mulberry32(flower.seed * 31 + 7)
      const [fx, fy, fz] = flower.position
      const outwardAngle = Math.atan2(fz, fx) + (flowerIndex === 0 ? rand() * Math.PI * 2 : 0)

      for (let i = 0; i < LEAVES_PER_FLOWER; i++) {
        const angle = outwardAngle + (i - 1) * 0.85 + (rand() - 0.5) * 0.4
        const leafDir = new THREE.Vector3(
          Math.cos(angle),
          -0.68 - rand() * 0.25,
          Math.sin(angle),
        ).normalize()

        dummy.position.set(
          fx + Math.cos(angle) * 0.16,
          fy - 0.1,
          fz + Math.sin(angle) * 0.16,
        )
        dummy.quaternion.setFromUnitVectors(up, leafDir)
        dummy.rotateY((rand() - 0.5) * 0.8)
        dummy.scale.set(0.26, 0.5 + rand() * 0.22, 0.26).multiplyScalar(flower.scale)
        dummy.updateMatrix()
        mesh.setMatrixAt(slot++, dummy.matrix)
      }
    })

    mesh.instanceMatrix.needsUpdate = true
    return mesh
  }, [placements])

  useEffect(
    () => () => {
      instancedLeaves.material.dispose()
      instancedLeaves.dispose()
    },
    [instancedLeaves],
  )

  return <primitive object={instancedLeaves} />
}
