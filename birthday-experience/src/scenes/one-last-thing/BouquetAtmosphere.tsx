import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { mulberry32 } from './bouquetLayout'
import { petalGeometry } from './roseGeometry'

type DriftingPetal = {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  driftSpeed: number
  bobPhase: number
  tumbleSpeed: number
  tone: string
}

const PETAL_TONES = ['#B86F83', '#E9B7C5', '#C98AA0'] as const

/**
 * Atmosphere inside the 3D scene: drei sparkles like tiny glowing
 * dust motes, plus a handful of soft rose petals bobbing and
 * tumbling slowly around the bouquet. Animation is a single
 * useFrame mutating mesh transforms — no React state per frame.
 * With reduced motion the petals park still and sparkles stop.
 */
export function BouquetAtmosphere({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const petals = useMemo<DriftingPetal[]>(() => {
    const rand = mulberry32(0x9e7a1)
    return Array.from({ length: 10 }, (_, i) => {
      const angle = rand() * Math.PI * 2
      const radius = 2.6 + rand() * 1.6
      return {
        position: [
          Math.cos(angle) * radius,
          -1.6 + rand() * 4.6,
          Math.sin(angle) * radius - 0.6,
        ],
        rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
        scale: 0.09 + rand() * 0.07,
        driftSpeed: 0.25 + rand() * 0.35,
        bobPhase: rand() * Math.PI * 2,
        tumbleSpeed: 0.3 + rand() * 0.5,
        tone: PETAL_TONES[i % PETAL_TONES.length],
      }
    })
  }, [])

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.children.forEach((child, i) => {
      const petal = petals[i]
      child.position.y = petal.position[1] + Math.sin(t * petal.driftSpeed + petal.bobPhase) * 0.22
      child.rotation.x += 0.0035 * petal.tumbleSpeed * 8 * 0.016
      child.rotation.z += 0.0022 * petal.tumbleSpeed * 8 * 0.016
    })
  })

  return (
    <group>
      <Sparkles
        count={reducedMotion ? 0 : 70}
        scale={[9, 6.5, 9]}
        position={[0, 0.7, -1]}
        size={2.4}
        speed={reducedMotion ? 0 : 0.45}
        color="#E9B7C5"
        opacity={0.55}
      />
      <group ref={groupRef}>
        {petals.map((petal, i) => (
          <mesh
            key={i}
            geometry={petalGeometry}
            position={petal.position}
            rotation={petal.rotation}
            scale={petal.scale}
          >
            <meshStandardMaterial color={petal.tone} roughness={0.7} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
