import { useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

type GroupProps = ThreeElements['group']
import { mulberry32 } from './bouquetLayout'
import { budGeometry, petalGeometry } from './roseGeometry'
import type { RoseMaterials } from './roseMaterials'

/**
 * One procedural rose, built facing +Z: a tight inner spiral of
 * upright petals around a bud, opening through wider, flatter
 * outer rings. Petal size/tilt/rotation jitter comes from a seeded
 * PRNG so every flower differs while the bouquet stays stable
 * between renders. Geometry and materials are shared across all
 * flowers (see `roseGeometry.ts` / `roseMaterials.ts`).
 */

type PetalRing = {
  count: number
  radius: number
  z: number
  scale: number
  tilt: number
  material: 'inner' | 'outer'
}

const RINGS: readonly PetalRing[] = [
  { count: 4, radius: 0.09, z: 0.2, scale: 0.46, tilt: 1.18, material: 'inner' },
  { count: 6, radius: 0.18, z: 0.12, scale: 0.72, tilt: 0.92, material: 'inner' },
  { count: 8, radius: 0.27, z: 0.03, scale: 0.82, tilt: 0.6, material: 'outer' },
]

export type RoseFlowerProps = GroupProps & {
  seed: number
  materials: RoseMaterials
  /** Unit vector the rose face points along; the flower is built facing +Z. */
  direction: readonly [number, number, number]
}

const FACING = new THREE.Vector3(0, 0, 1)

export function RoseFlower({ seed, materials, direction, ...props }: RoseFlowerProps) {
  const rand = mulberry32(seed * 7919 + 13)
  const spin = rand() * Math.PI * 2

  const quaternion = useMemo(
    () =>
      new THREE.Quaternion().setFromUnitVectors(
        FACING,
        new THREE.Vector3(direction[0], direction[1], direction[2]).normalize(),
      ),
    [direction],
  )

  return (
    <group quaternion={quaternion} {...props}>
      {RINGS.map((ring) =>
        Array.from({ length: ring.count }, (_, i) => {
          const angle = spin + (i / ring.count) * Math.PI * 2 + (rand() - 0.5) * 0.35
          const tilt = ring.tilt + (rand() - 0.5) * 0.22
          const scale = ring.scale * (0.9 + rand() * 0.22) * 0.42
          return (
            <group
              key={`${ring.count}-${i}`}
              position={[Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, ring.z]}
              rotation={[0, 0, angle - Math.PI / 2]}
            >
              <mesh
                geometry={petalGeometry}
                material={materials[ring.material]}
                rotation={[tilt, 0, 0]}
                scale={scale}
              />
            </group>
          )
        }),
      )}

      {/* Rose heart: squashed bud sphere the inner petals wrap around. */}
      <mesh
        geometry={budGeometry}
        material={materials.bud}
        position={[0, 0, 0.16]}
        scale={[0.62, 0.62, 0.5]}
      />
    </group>
  )
}
