import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Satin ribbon tied around the gathered wrapping: a flat band hugging
 * the paper gather, a knot at the front, two soft loops folded back
 * from the knot, and two hanging tails of different lengths with
 * forked (V-notched) ends. Loops sit slightly uneven — one higher and
 * more open than the other — so the bow reads as hand-tied rather
 * than stamped out.
 *
 * The bow faces +Z (the opening camera side), offset a touch toward
 * +X where the camera rests.
 */

type TailSpec = {
  length: number
  width: number
  bend: number
  twist: number
  position: readonly [number, number, number]
  rotation: readonly [number, number, number]
  color: string
}

/** Ribbon tail strip: gentle backward bend + twist, forked bottom tip. */
function createTailGeometry(length: number, width: number, bend: number, twist: number): THREE.BufferGeometry {
  const COLS = [-width / 2, 0, width / 2]
  const ROWS = 10
  const NOTCH = 0.09
  const positions: number[] = []
  const indices: number[] = []

  for (let row = 0; row <= ROWS; row++) {
    const v = row / ROWS // 0 at the knot, 1 at the free tip
    for (let col = 0; col < COLS.length; col++) {
      const x = COLS[col]
      let y = -length * v
      // Forked tip: the centre column stops short, leaving a V notch.
      if (row === ROWS && col === 1) y += NOTCH
      const z = -bend * v * v
      // Twist around the hanging axis increases toward the tip.
      const angle = twist * v
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const twistedX = x * cos - z * sin * 0.4
      const twistedZ = x * sin + z
      positions.push(twistedX, y, twistedZ)
    }
  }

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS.length - 1; col++) {
      const a = row * COLS.length + col
      const b = a + 1
      const c = a + COLS.length
      const d = c + 1
      indices.push(a, b, c, b, d, c)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

const TAILS: readonly TailSpec[] = [
  {
    length: 0.92,
    width: 0.2,
    bend: 0.16,
    twist: 0.18,
    position: [-0.04, -0.76, 0.68],
    rotation: [0.16, -0.15, 0.3],
    color: '#C9899E',
  },
  {
    length: 1.12,
    width: 0.21,
    bend: 0.21,
    twist: -0.22,
    position: [0.18, -0.77, 0.66],
    rotation: [0.2, 0.18, -0.26],
    color: '#B86F83',
  },
]

/**
 * One bow loop: a flattened almond of folded ribbon. The sphere's
 * poles are turned along +X, the knot end is pinched in, and the
 * outer fold bends back toward the bunch. Origin sits at the pinched
 * inner pole so the mesh can be positioned right at the knot and
 * aimed outward by rotation.
 */
function createLoopGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(0.19, 28, 20)
  geometry.rotateZ(Math.PI / 2)
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const y = position.getY(i)
    const z = position.getZ(i)
    const xn = x / 0.19
    const pinch = xn < 0 ? 0.38 + 0.62 * (xn + 1) : 1
    const bendZ = -0.22 * Math.pow(Math.max(0, xn), 2)
    position.setXYZ(i, x, y * pinch, z * pinch + bendZ)
  }
  geometry.scale(1.7, 0.92, 0.38)
  geometry.translate(0.19 * 1.7, 0, 0)
  geometry.computeVertexNormals()
  return geometry
}

const BAND_COLOR = '#A35F73'
const LOOP_COLOR = '#C9899E'
const SHADE_COLOR = '#8E4A63'

export function BouquetRibbon() {
  const tailGeometries = useMemo(
    () => TAILS.map((tail) => createTailGeometry(tail.length, tail.width, tail.bend, tail.twist)),
    [],
  )
  const loopGeometry = useMemo(() => createLoopGeometry(), [])
  useEffect(
    () => () => {
      tailGeometries.forEach((geometry) => geometry.dispose())
      loopGeometry.dispose()
    },
    [tailGeometries, loopGeometry],
  )

  return (
    // Turned so the bow faces the opening camera angle.
    <group rotation={[0, 0.38, 0]}>
      {/* Flat band hugging the gathered paper (not a torus ring). */}
      <mesh position={[0, -0.67, 0]} rotation={[0.03, 0, 0.035]} castShadow>
        <cylinderGeometry args={[0.7, 0.64, 0.22, 48, 1, true]} />
        <meshStandardMaterial color={BAND_COLOR} roughness={0.42} metalness={0.08} side={THREE.DoubleSide} />
      </mesh>
      {/* Slim darker piping along the band's top edge. */}
      <mesh position={[0.004, -0.575, 0]} rotation={[Math.PI / 2 + 0.03, 0, 0.035]} castShadow>
        <torusGeometry args={[0.693, 0.02, 8, 48]} />
        <meshStandardMaterial color={SHADE_COLOR} roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Bow loops: folded ribbon almonds aiming up-left (higher) and
          drooping slightly right (lower) for a hand-tied feel. */}
      <mesh
        geometry={loopGeometry}
        position={[-0.02, -0.68, 0.68]}
        rotation={[0.08, 0.3, 2.62]}
        castShadow
      >
        <meshStandardMaterial color={LOOP_COLOR} roughness={0.45} metalness={0.06} />
      </mesh>
      <mesh
        geometry={loopGeometry}
        position={[0.13, -0.7, 0.68]}
        rotation={[-0.05, -0.32, -0.3]}
        scale={[0.92, 0.95, 1]}
        castShadow
      >
        <meshStandardMaterial color={LOOP_COLOR} roughness={0.45} metalness={0.06} />
      </mesh>

      {/* Knot where the loops and tails meet. */}
      <mesh position={[0.07, -0.7, 0.72]} rotation={[0, 0, -0.18]} scale={[1.2, 0.78, 0.62]} castShadow>
        <sphereGeometry args={[0.13, 20, 14]} />
        <meshStandardMaterial color={BAND_COLOR} roughness={0.45} metalness={0.06} />
      </mesh>

      {/* Hanging forked tails, deliberately uneven. */}
      {TAILS.map((tail, i) => (
        <mesh
          key={i}
          geometry={tailGeometries[i]}
          position={tail.position}
          rotation={tail.rotation}
          castShadow
        >
          <meshStandardMaterial color={tail.color} roughness={0.45} metalness={0.06} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}
