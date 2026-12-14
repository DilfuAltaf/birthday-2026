import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { BouquetLeaves } from './BouquetLeaves'
import { BouquetRibbon } from './BouquetRibbon'
import { BouquetWrapping } from './BouquetWrapping'
import { mulberry32, buildBouquetLayout } from './bouquetLayout'
import { RoseFlower } from './RoseFlower'
import { createRoseMaterials, disposeRoseMaterials } from './roseMaterials'

const stemGeometry = new THREE.CylinderGeometry(0.032, 0.048, 1, 6)
const stemMaterial = new THREE.MeshStandardMaterial({ color: '#44543a', roughness: 0.9 })
const GATHER_POINT = new THREE.Vector3(0, -1.05, 0)
const FILLER_COUNT = 60
const FILLER_TONES = ['#F3E5D5', '#E9B7C5', '#C98AA0', '#FFF8F2'] as const

type StemTransform = {
  position: THREE.Vector3
  quaternion: THREE.Quaternion
  length: number
}

/**
 * The full bouquet composition: 25 procedurally built roses in a
 * dome (hero + 3 rings), stems converging into the wrap, instanced
 * leaves and baby's-breath filler, the layered lathe wrapping,
 * and the ribbon. Petal geometry/materials are shared across all
 * flowers; leaf/filler/stem layers are single instanced draws.
 */
export function RoseBouquet() {
  const placements = useMemo(() => buildBouquetLayout(), [])
  const materials = useMemo(() => createRoseMaterials(), [])
  useEffect(() => () => disposeRoseMaterials(materials), [materials])

  const stems = useMemo<StemTransform[]>(
    () =>
      placements.map((flower) => {
        const from = new THREE.Vector3(...flower.position)
        const direction = new THREE.Vector3(
          flower.direction[0],
          flower.direction[1],
          flower.direction[2],
        )
        const start = from.clone().addScaledVector(direction, -0.25)
        const axis = GATHER_POINT.clone().sub(start)
        const length = axis.length()
        return {
          position: start.clone().addScaledVector(axis, 0.5),
          quaternion: new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            axis.normalize(),
          ),
          length,
        }
      }),
    [placements],
  )

  const fillerMesh = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(0.065, 1)
    const material = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0 })
    const mesh = new THREE.InstancedMesh(geometry, material, FILLER_COUNT)

    const rand = mulberry32(0xf111e5)
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    for (let i = 0; i < FILLER_COUNT; i++) {
      const x = (rand() - 0.5) * 3.6
      const z = (rand() - 0.5) * 3.0
      const dome = Math.max(0.25, 1 - (x * x) / 5.2 - (z * z) / 3.4)
      dummy.position.set(x, 1.28 + rand() * 1.6 * dome, z)
      const s = 0.45 + rand() * 0.7
      dummy.scale.set(s, s * (0.7 + rand() * 0.5), s)
      dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, 0)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, color.set(FILLER_TONES[i % FILLER_TONES.length]))
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    return mesh
  }, [])

  useEffect(
    () => () => {
      fillerMesh.geometry.dispose()
      fillerMesh.dispose()
    },
    [fillerMesh],
  )

  return (
    <group position={[0, -0.32, 0]}>
      {/* Stems converging into the gathered wrap. */}
      {stems.map((stem, i) => (
        <mesh
          key={placements[i].id}
          geometry={stemGeometry}
          material={stemMaterial}
          position={stem.position}
          quaternion={stem.quaternion}
          scale={[1, stem.length, 1]}
        />
      ))}

      <BouquetWrapping />
      <BouquetLeaves placements={placements} />
      <primitive object={fillerMesh} />

      {placements.map((flower) => (
        <RoseFlower
          key={flower.id}
          seed={flower.seed}
          materials={materials[flower.color]}
          direction={flower.direction}
          position={[flower.position[0], flower.position[1], flower.position[2]]}
          scale={flower.scale}
        />
      ))}

      <BouquetRibbon />
    </group>
  )
}
