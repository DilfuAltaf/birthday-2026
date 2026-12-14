import type { RoseColorKind } from './roseMaterials'

/**
 * Deterministic bouquet layout: one hero rose, then three rings
 * forming a full dome (so the bouquet reads from every side when
 * the visitor rotates it). Seeded PRNG keeps the arrangement —
 * and its colour mix — identical on every load.
 */

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export type FlowerPlacement = {
  id: string
  position: readonly [number, number, number]
  /** Unit vector the rose face points along (outward + up). */
  direction: readonly [number, number, number]
  scale: number
  color: RoseColorKind
  seed: number
}

const CLUSTER_CENTER: readonly [number, number, number] = [0, 1.55, 0]

function normalize(v: readonly [number, number, number]): [number, number, number] {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

function pickColor(rand: () => number): RoseColorKind {
  const r = rand()
  if (r < 0.38) return 'deep'
  if (r < 0.68) return 'dusty'
  if (r < 0.88) return 'blush'
  return 'cream'
}

export function buildBouquetLayout(): FlowerPlacement[] {
  const rand = mulberry32(0xbeef11)
  const placements: FlowerPlacement[] = []
  let seed = 1

  const add = (
    position: readonly [number, number, number],
    scale: number,
    color?: RoseColorKind,
  ) => {
    const direction = normalize([
      position[0] * 0.85,
      position[1] - CLUSTER_CENTER[1] + 0.55,
      position[2] * 0.85,
    ])
    placements.push({
      id: `rose-${seed}`,
      position,
      direction,
      scale,
      color: color ?? pickColor(rand),
      seed: seed++,
    })
  }

  // Hero rose at the crown, facing the viewer.
  add([0, 2.28, 0.18], 1.22, 'deep')

  const rings = [
    { count: 6, radius: 0.88, y: 2.0, scale: 1.02, phase: 0.4 },
    { count: 10, radius: 1.52, y: 1.66, scale: 0.94, phase: 1.1 },
    { count: 8, radius: 1.84, y: 1.42, scale: 0.78, phase: 0.75 },
  ] as const

  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const angle =
        ring.phase + (i / ring.count) * Math.PI * 2 + (rand() - 0.5) * 0.22
      const radius = ring.radius * (0.94 + rand() * 0.12)
      add(
        [
          Math.cos(angle) * radius,
          ring.y + (rand() - 0.5) * 0.16,
          Math.sin(angle) * radius * 0.94,
        ],
        ring.scale * (0.9 + rand() * 0.22),
      )
    }
  }

  return placements
}
