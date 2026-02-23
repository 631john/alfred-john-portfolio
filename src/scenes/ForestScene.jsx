/**
 * ForestScene — Fixed Version
 * Removed broken imports (Fog from drei, EffectComposer).
 */

import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

import { Bike } from '../components/Bike'
import { ForestEnvironment, PATH_LENGTH } from '../components/ForestEnvironment'
import { ElectricLayer } from '../components/ElectricLayer'
import { useCameraRig } from '../hooks/useCameraRig'

export function ForestScene({ scrollProgress = 0, scrollVelocity = 0 }) {
  return (
    <Canvas
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
        powerPreference: 'high-performance',
      }}
      shadows
      dpr={[1, 1.5]}
      camera={{ fov: 65, near: 0.1, far: 300, position: [0, 2, -4] }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <fog attach="fog" args={['#0d1a12', 18, 65]} />
      <SceneContent scrollProgress={scrollProgress} scrollVelocity={scrollVelocity} />
    </Canvas>
  )
}

function SceneContent({ scrollProgress, scrollVelocity }) {
  const bikeRef = useRef()

  useFrame(() => {
    if (!bikeRef.current) return
    const bikeZ = scrollProgress * PATH_LENGTH
    const bikeX = Math.sin(scrollProgress * Math.PI * 1.2) * 0.8
    bikeRef.current.position.set(bikeX, 0, bikeZ)
    const angle = Math.cos(scrollProgress * Math.PI * 1.2) * 0.1
    bikeRef.current.rotation.y = angle * 0.4
  })

  useCameraRig(bikeRef)

  return (
    <>
      <group ref={bikeRef} position={[0, 0, 0]}>
        <Bike scrollProgress={scrollProgress} scrollVelocity={scrollVelocity} />
      </group>
      <ForestEnvironment scrollProgress={scrollProgress} />
      <ElectricLayer scrollProgress={scrollProgress} />
    </>
  )
}
