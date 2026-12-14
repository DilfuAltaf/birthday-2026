/**
 * Warm cinematic lighting: soft hemisphere ambience, one shadowed
 * warm key light, and a dusty-pink rim light from behind-left so
 * the layered petals separate from the dark background. Three
 * lights total — no per-frame cost beyond the shadow pass.
 */
export function BouquetLighting() {
  return (
    <>
      <hemisphereLight args={['#E9B7C5', '#321725', 0.55]} />

      <directionalLight
        position={[4.5, 6.5, 4.5]}
        intensity={1.9}
        color="#FFDCC4"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={5}
        shadow-camera-bottom={-3}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-bias={-0.0004}
      />

      <directionalLight position={[-5, 3.5, -4.5]} intensity={1.15} color="#E9B7C5" />
      <directionalLight position={[-2, 1, 6]} intensity={0.45} color="#F3E5D5" />
    </>
  )
}
