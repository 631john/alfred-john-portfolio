/**
 * Bike
 * ────
 * Procedural low-poly bicycle/motorbike built from primitive geometries.
 * No external GLTF required for Phase 1 — keeps the project self-contained.
 * Phase 2+ can swap this for an optimized GLTF.
 *
 * Features:
 * - Lean based on scroll velocity (subtle)
 * - Wheel rotation driven by speed
 * - Soft electric glow on headlight
 */

import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const WHEEL_RADIUS = 0.28
const BIKE_COLOR = '#1a2a1e'
const ACCENT_COLOR = '#c8873a'
const ELECTRIC_COLOR = '#4fa3c8'

export function Bike({ scrollProgress = 0, scrollVelocity = 0 }) {
  const groupRef = useRef()
  const frontWheelRef = useRef()
  const rearWheelRef = useRef()
  const headlightRef = useRef()
  const leanRef = useRef(0)

  useFrame((state, delta) => {
    if (!groupRef.current) return

    // Lean: smoothly follow velocity
    const targetLean = THREE.MathUtils.clamp(scrollVelocity * -0.0015, -0.12, 0.12)
    leanRef.current = THREE.MathUtils.lerp(leanRef.current, targetLean, 0.08)
    groupRef.current.rotation.z = leanRef.current

    // Wheel spin — speed proportional to scroll velocity
    const spin = Math.abs(scrollVelocity) * 0.04 + 0.5
    if (frontWheelRef.current) frontWheelRef.current.rotation.x -= spin * delta
    if (rearWheelRef.current) rearWheelRef.current.rotation.x -= spin * delta

    // Headlight flicker (very subtle)
    if (headlightRef.current) {
      headlightRef.current.intensity = 1.2 + Math.sin(state.clock.elapsedTime * 8) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {/* ── Frame ── */}
      <group position={[0, WHEEL_RADIUS + 0.08, 0]}>
        {/* Main body / tank */}
        <mesh position={[0, 0.22, 0.05]} castShadow>
          <boxGeometry args={[0.18, 0.18, 0.62]} />
          <meshStandardMaterial
            color={BIKE_COLOR}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>

        {/* Top tube */}
        <mesh position={[0, 0.32, 0.1]} rotation={[0.15, 0, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.55, 6]} />
          <meshStandardMaterial color="#0d1a0f" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Down tube */}
        <mesh position={[0, 0.1, 0.22]} rotation={[0.6, 0, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.52, 6]} />
          <meshStandardMaterial color="#0d1a0f" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Seat */}
        <mesh position={[0, 0.42, -0.1]}>
          <boxGeometry args={[0.16, 0.04, 0.28]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
        </mesh>

        {/* Handlebar */}
        <mesh position={[0, 0.42, 0.32]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.32, 6]} />
          <meshStandardMaterial color="#2a3a2e" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Fork (front) */}
        <mesh position={[0, -0.1, 0.3]} rotation={[0.12, 0, 0]} castShadow>
          <cylinderGeometry args={[0.022, 0.018, 0.45, 6]} />
          <meshStandardMaterial color="#2a3a2e" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Accent stripe */}
        <mesh position={[0, 0.22, 0.05]}>
          <boxGeometry args={[0.19, 0.03, 0.62]} />
          <meshStandardMaterial
            color={ACCENT_COLOR}
            emissive={ACCENT_COLOR}
            emissiveIntensity={0.3}
            roughness={0.2}
          />
        </mesh>

        {/* Exhaust */}
        <mesh position={[0.1, -0.05, -0.18]} rotation={[0.1, 0.3, 0]}>
          <cylinderGeometry args={[0.028, 0.035, 0.3, 6]} />
          <meshStandardMaterial color="#333" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* ── Front Wheel ── */}
      <group ref={frontWheelRef} position={[0, WHEEL_RADIUS, 0.55]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[WHEEL_RADIUS, 0.05, 8, 20]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
        {/* Spokes */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
            <cylinderGeometry args={[0.008, 0.008, WHEEL_RADIUS * 2, 4]} />
            <meshStandardMaterial color="#333" metalness={0.9} />
          </mesh>
        ))}
        {/* Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[WHEEL_RADIUS * 0.72, 0.018, 6, 18]} />
          <meshStandardMaterial color="#2a3a2e" metalness={0.95} />
        </mesh>
      </group>

      {/* ── Rear Wheel ── */}
      <group ref={rearWheelRef} position={[0, WHEEL_RADIUS, -0.55]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[WHEEL_RADIUS, 0.06, 8, 20]} />
          <meshStandardMaterial color="#0e0e0e" roughness={0.85} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
            <cylinderGeometry args={[0.008, 0.008, WHEEL_RADIUS * 2, 4]} />
            <meshStandardMaterial color="#333" metalness={0.9} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[WHEEL_RADIUS * 0.72, 0.018, 6, 18]} />
          <meshStandardMaterial color="#2a3a2e" metalness={0.95} />
        </mesh>
      </group>

      {/* ── Headlight ── */}
      <mesh position={[0, WHEEL_RADIUS + 0.38, 0.58]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial
          color={ELECTRIC_COLOR}
          emissive={ELECTRIC_COLOR}
          emissiveIntensity={1.5}
          roughness={0.1}
        />
      </mesh>
      <pointLight
        ref={headlightRef}
        position={[0, WHEEL_RADIUS + 0.38, 1.4]}
        color={ELECTRIC_COLOR}
        intensity={1.2}
        distance={6}
        decay={2}
      />

      {/* ── Taillight ── */}
      <mesh position={[0, WHEEL_RADIUS + 0.3, -0.72]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial
          color="#cc3322"
          emissive="#cc3322"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
      <pointLight
        position={[0, WHEEL_RADIUS + 0.3, -0.72]}
        color="#cc2222"
        intensity={0.6}
        distance={2}
        decay={2}
      />

      {/* ── Electric trail particles (procedural dots in a line) ── */}
      {Array.from({ length: 6 }).map((_, i) => (
        <TrailParticle key={i} index={i} />
      ))}
    </group>
  )
}

function TrailParticle({ index }) {
  const ref = useRef()
  const offset = useRef(Math.random() * Math.PI * 2)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const z = -(0.8 + index * 0.35)
    const y = 0.35 + Math.sin(t * 2 + offset.current + index) * 0.04
    const x = Math.sin(t * 1.5 + offset.current) * 0.04
    ref.current.position.set(x, y, z)
    ref.current.material.opacity = 0.3 - index * 0.04
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.025 - index * 0.002, 4, 4]} />
      <meshStandardMaterial
        color="#4fa3c8"
        emissive="#4fa3c8"
        emissiveIntensity={2}
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}
