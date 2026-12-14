import {
  Component,
  useEffect,
  useRef,
  useState,
  type ComponentRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { BouquetAtmosphere } from './BouquetAtmosphere'
import { BouquetFallback } from './BouquetFallback'
import { BouquetLighting } from './BouquetLighting'
import { RoseBouquet } from './RoseBouquet'

const TARGET = new THREE.Vector3(0, 0.55, 0)
const MIN_POLAR = Math.PI * 0.2
const MAX_POLAR = Math.PI * 0.62
const MIN_DISTANCE = 4.2
const MAX_DISTANCE = 17

type ControlsRef = ComponentRef<typeof OrbitControls>
type ResetHandler = () => void

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function isWebGLSupported(): boolean {
  // `?no-webgl` is a manual testing hook for the fallback path.
  if (new URLSearchParams(window.location.search).has('no-webgl')) return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function distanceForAspect(aspect: number): number {
  if (aspect >= 1.15) return 8
  if (aspect >= 0.65) return 10
  return 12.5
}

/** Keeps the whole bouquet framed at any canvas aspect + owns reset-view. */
function CameraRig({
  controlsRef,
  registerReset,
}: {
  controlsRef: React.RefObject<ControlsRef | null>
  registerReset: (handler: ResetHandler) => void
}) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const initialAngles = useRef<{ theta: number; phi: number } | null>(null)

  useEffect(() => {
    const offset = camera.position.clone().sub(TARGET)
    const spherical = new THREE.Spherical().setFromVector3(offset)
    if (!initialAngles.current) {
      initialAngles.current = { theta: spherical.theta, phi: spherical.phi }
    }
    spherical.radius = distanceForAspect(size.width / Math.max(size.height, 1))
    spherical.phi = THREE.MathUtils.clamp(spherical.phi, MIN_POLAR, MAX_POLAR)
    const next = new THREE.Vector3().setFromSpherical(spherical).add(TARGET)
    camera.position.copy(next)
    camera.lookAt(TARGET)
  }, [camera, size.width, size.height])

  useEffect(() => {
    registerReset(() => {
      const initial = initialAngles.current
      const controls = controlsRef.current
      if (!initial) return
      const spherical = new THREE.Spherical(
        distanceForAspect(size.width / Math.max(size.height, 1)),
        initial.phi,
        initial.theta,
      )
      camera.position.copy(new THREE.Vector3().setFromSpherical(spherical).add(TARGET))
      camera.lookAt(TARGET)
      controls?.update()
    })
  }, [camera, controlsRef, registerReset, size.width, size.height])

  return null
}

export type BouquetCanvasProps = {
  /** Registered once the 3D view is ready; restores the opening framing. */
  onRegisterReset?: (handler: ResetHandler) => void
}

/**
 * The 3D viewport: bouquet + lighting + atmosphere, with damped
 * orbit controls (drag rotate, polar limits so it never flips,
 * distance limits, idle auto-rotate that pauses while dragging
 * and with reduced motion). Falls back to a static SVG bouquet
 * when WebGL is unavailable or canvas initialisation fails.
 * The wrapper is keyboard-focusable: arrow keys orbit, +/- zoom.
 */
export function BouquetCanvas({ onRegisterReset }: BouquetCanvasProps) {
  const controlsRef = useRef<ControlsRef>(null)
  const resetRef = useRef<ResetHandler | null>(null)
  const resumeTimer = useRef<number | undefined>(undefined)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [webglSupported] = useState(isWebGLSupported)
  const [autoRotate, setAutoRotate] = useState(!reducedMotion)

  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  const registerReset: (handler: ResetHandler) => void = (handler) => {
    resetRef.current = handler
    onRegisterReset?.(() => resetRef.current?.())
  }

  const rotateBy = (dTheta: number, dPhi: number, scaleRadius = 1) => {
    const controls = controlsRef.current
    if (!controls) return
    const offset = controls.object.position.clone().sub(controls.target)
    const spherical = new THREE.Spherical().setFromVector3(offset)
    spherical.theta += dTheta
    spherical.phi = THREE.MathUtils.clamp(spherical.phi + dPhi, MIN_POLAR, MAX_POLAR)
    spherical.radius = THREE.MathUtils.clamp(
      spherical.radius * scaleRadius,
      MIN_DISTANCE,
      MAX_DISTANCE,
    )
    controls.object.position
      .copy(new THREE.Vector3().setFromSpherical(spherical).add(controls.target))
    controls.update()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = 0.18
    switch (event.key) {
      case 'ArrowLeft':
        rotateBy(step, 0)
        break
      case 'ArrowRight':
        rotateBy(-step, 0)
        break
      case 'ArrowUp':
        rotateBy(0, -step)
        break
      case 'ArrowDown':
        rotateBy(0, step)
        break
      case '+':
      case '=':
        rotateBy(0, 0, 0.9)
        break
      case '-':
      case '_':
        rotateBy(0, 0, 1.1)
        break
      case '0':
        resetRef.current?.()
        break
      default:
        return
    }
    event.preventDefault()
  }

  if (!webglSupported) {
    return <BouquetFallback />
  }

  return (
    <div
      tabIndex={0}
      role="application"
      aria-label="3D rose bouquet. Drag or use the arrow keys to look around it, plus and minus to zoom, 0 to reset the view."
      onKeyDown={handleKeyDown}
      className="relative h-full w-full touch-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
    >
      <CanvasErrorBoundary fallback={<BouquetFallback />}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [3.1, 1.75, 7.1], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <CameraRig controlsRef={controlsRef} registerReset={registerReset} />
          <BouquetLighting />
          <RoseBouquet />
          <BouquetAtmosphere reducedMotion={reducedMotion} />
          <OrbitControls
            ref={controlsRef}
            makeDefault
            target={[TARGET.x, TARGET.y, TARGET.z]}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.55}
            minDistance={MIN_DISTANCE}
            maxDistance={MAX_DISTANCE}
            minPolarAngle={MIN_POLAR}
            maxPolarAngle={MAX_POLAR}
            autoRotate={autoRotate}
            autoRotateSpeed={0.55}
            onStart={() => {
              window.clearTimeout(resumeTimer.current)
              setAutoRotate(false)
            }}
            onEnd={() => {
              if (reducedMotion) return
              window.clearTimeout(resumeTimer.current)
              resumeTimer.current = window.setTimeout(() => setAutoRotate(true), 3000)
            }}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
