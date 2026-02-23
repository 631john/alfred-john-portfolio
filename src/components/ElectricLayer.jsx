/**
 * ElectricLayer
 * ─────────────
 * Subtle floating blue particles scattered through the forest path.
 * These visually communicate "electrical intelligence" without being flashy.
 * Mouse proximity subtly repels particles (Phase 3 enhancement).
 */

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PATH_LENGTH } from './ForestEnvironment'

const PARTICLE_COUNT = 180

export function ElectricLayer({ scrollProgress = 0 }) {
  const pointsRef = useRef()

  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const speeds = new Float32Array(PARTICLE_COUNT)
    const phases = new Float32Array(PARTICLE_COUNT)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const rand = (s) => {
        const x = Math.sin(s + i) * 43758.5
        return x - Math.floor(x)
      }

      positions[i * 3 + 0] = (rand(i * 3) - 0.5) * 9    // x: spread across forest
      positions[i * 3 + 1] = 0.3 + rand(i * 7) * 3.5     // y: float low-mid
      positions[i * 3 + 2] = rand(i * 11) * PATH_LENGTH   // z: along path

      speeds[i] = 0.3 + rand(i * 13) * 0.7
      phases[i] = rand(i * 17) * Math.PI * 2
    }

    return { positions, speeds, phases }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return geo
  }, [positions])

  const material = useMemo(() => new THREE.PointsMaterial({
    color: new THREE.Color('#4fa3c8'),
    size: 0.04,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  }), [])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.elapsedTime
    const pos = pointsRef.current.geometry.attributes.position

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phase = phases[i]
      const speed = speeds[i]

      // Original base position
      const baseY = 0.3 + ((i * 7.3) % 3.5)

      // Gentle float up/down + horizontal drift
      pos.array[i * 3 + 1] = baseY + Math.sin(t * speed + phase) * 0.18
      pos.array[i * 3 + 0] = positions[i * 3] + Math.cos(t * speed * 0.5 + phase) * 0.06
    }

    pos.needsUpdate = true
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}
