/**
 * ForestEnvironment
 * ─────────────────
 * Full dusk forest scene:
 * - Procedurally placed instanced trees (low-poly, high performance)
 * - Winding forest path
 * - Volumetric-style fog via Three.js Fog
 * - Golden hour sunlight + ambient
 * - Animated wind on canopy tips
 * - Ground plane with texture simulation
 * - Distant mountain silhouette
 */

import React, { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance } from '@react-three/drei'
import * as THREE from 'three'

// Total path length the bike travels
export const PATH_LENGTH = 180

// Seeded pseudo-random
function seededRand(seed) {
  const x = Math.sin(seed + 1) * 43758.5453123
  return x - Math.floor(x)
}

// Generate tree placements procedurally
function generateTrees(count = 280) {
  const trees = []
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? 1 : -1
    const z = seededRand(i * 3) * PATH_LENGTH - 5          // along path
    const x = side * (2.4 + seededRand(i * 7) * 7)        // off-path
    const scale = 0.6 + seededRand(i * 11) * 1.1
    const rotation = seededRand(i * 5) * Math.PI * 2
    const type = Math.floor(seededRand(i * 13) * 3)        // 0,1,2 variants
    trees.push({ x, z, scale, rotation, type })
  }
  return trees
}

// Warm dusk tree colors
const TRUNK_COLORS = ['#3d2b1a', '#4a2f1a', '#3a2818']
const CANOPY_COLORS = ['#1a3d1c', '#234d22', '#1c4422', '#0f2e10', '#1e4428']

export function ForestEnvironment({ scrollProgress = 0 }) {
  const treeData = useMemo(() => generateTrees(280), [])
  const windRef = useRef(0)
  const canopyGroupRef = useRef()

  // Path geometry: straight with gentle curve
  const pathGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      Array.from({ length: 20 }, (_, i) => {
        const t = i / 19
        return new THREE.Vector3(
          Math.sin(t * Math.PI * 1.2) * 0.8, // gentle S-curve
          -0.01,
          t * PATH_LENGTH
        )
      })
    )
    const pts = curve.getPoints(200)
    const geom = new THREE.BufferGeometry().setFromPoints(pts)
    return geom
  }, [])

  // Compute bike Z position from scroll
  const bikeZ = scrollProgress * PATH_LENGTH

  useFrame(({ clock }) => {
    windRef.current = Math.sin(clock.elapsedTime * 0.6) * 0.012
  })

  // Split trees by type for instancing
  const treesByType = useMemo(() => {
    const groups = [[], [], []]
    treeData.forEach(t => groups[t.type].push(t))
    return groups
  }, [treeData])

  return (
    <group>
      {/* ── Ground ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, PATH_LENGTH / 2]} receiveShadow>
        <planeGeometry args={[60, PATH_LENGTH + 20, 1, 1]} />
        <meshStandardMaterial
          color="#0a1a0c"
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* ── Path surface ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, PATH_LENGTH / 2]} receiveShadow>
        <planeGeometry args={[2.2, PATH_LENGTH, 1, 60]} />
        <meshStandardMaterial
          color="#1a1a14"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* ── Path edge markers (subtle stones) ── */}
      {Array.from({ length: 40 }).map((_, i) => {
        const z = (i / 40) * PATH_LENGTH
        return (
          <React.Fragment key={i}>
            <mesh position={[1.2, 0, z]}>
              <sphereGeometry args={[0.06 + seededRand(i * 3) * 0.04, 4, 4]} />
              <meshStandardMaterial color="#2a2a22" roughness={1} />
            </mesh>
            <mesh position={[-1.2, 0, z]}>
              <sphereGeometry args={[0.06 + seededRand(i * 7) * 0.04, 4, 4]} />
              <meshStandardMaterial color="#2a2a22" roughness={1} />
            </mesh>
          </React.Fragment>
        )
      })}

      {/* ── Trees: Type 0 — Tall pine (cone + cylinder) ── */}
      <Instances limit={treesByType[0].length + 1} castShadow>
        <coneGeometry args={[0.65, 2.2, 7]} />
        <meshStandardMaterial color={CANOPY_COLORS[0]} roughness={0.9} />
        {treesByType[0].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 1.1, t.z]}
            scale={[t.scale * 0.9, t.scale, t.scale * 0.9]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>

      {/* Tree trunks type 0 */}
      <Instances limit={treesByType[0].length + 1} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1.4, 6]} />
        <meshStandardMaterial color={TRUNK_COLORS[0]} roughness={0.95} />
        {treesByType[0].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 0.35, t.z]}
            scale={[t.scale * 0.7, t.scale, t.scale * 0.7]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>

      {/* ── Trees: Type 1 — Bushy (sphere + cylinder) ── */}
      <Instances limit={treesByType[1].length + 1} castShadow>
        <sphereGeometry args={[0.7, 8, 6]} />
        <meshStandardMaterial color={CANOPY_COLORS[2]} roughness={0.88} />
        {treesByType[1].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 1.4, t.z]}
            scale={[t.scale, t.scale * 0.85, t.scale]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>

      <Instances limit={treesByType[1].length + 1} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.2, 6]} />
        <meshStandardMaterial color={TRUNK_COLORS[1]} roughness={0.95} />
        {treesByType[1].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 0.3, t.z]}
            scale={[t.scale * 0.75, t.scale, t.scale * 0.75]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>

      {/* ── Trees: Type 2 — Slim birch-like (double cone) ── */}
      <Instances limit={treesByType[2].length + 1} castShadow>
        <coneGeometry args={[0.4, 1.6, 5]} />
        <meshStandardMaterial color={CANOPY_COLORS[4]} roughness={0.88} />
        {treesByType[2].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 1.6, t.z]}
            scale={[t.scale * 0.7, t.scale * 1.2, t.scale * 0.7]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>
      <Instances limit={treesByType[2].length + 1} castShadow>
        <coneGeometry args={[0.28, 1.2, 5]} />
        <meshStandardMaterial color={CANOPY_COLORS[3]} roughness={0.88} />
        {treesByType[2].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 2.35, t.z]}
            scale={[t.scale * 0.55, t.scale, t.scale * 0.55]}
            rotation={[0, t.rotation + 0.3, 0]}
          />
        ))}
      </Instances>
      <Instances limit={treesByType[2].length + 1} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 1.6, 5]} />
        <meshStandardMaterial color="#5a3d1e" roughness={0.92} />
        {treesByType[2].map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.scale * 0.4, t.z]}
            scale={[t.scale * 0.6, t.scale * 1.1, t.scale * 0.6]}
            rotation={[0, t.rotation, 0]}
          />
        ))}
      </Instances>

      {/* ── Undergrowth / ferns ── */}
      <Instances limit={120}>
        <coneGeometry args={[0.25, 0.4, 4]} />
        <meshStandardMaterial color="#0d2010" roughness={1} />
        {Array.from({ length: 120 }).map((_, i) => {
          const side = i % 2 === 0 ? 1 : -1
          const z = seededRand(i * 17) * PATH_LENGTH
          const x = side * (1.8 + seededRand(i * 19) * 4)
          const s = 0.4 + seededRand(i * 23) * 0.6
          return (
            <Instance
              key={i}
              position={[x, 0.1, z]}
              scale={[s, s * 0.8, s]}
              rotation={[0, seededRand(i) * Math.PI * 2, 0]}
            />
          )
        })}
      </Instances>

      {/* ── Distant mountains / ridgeline ── */}
      <MountainSilhouette />

      {/* ── Dusk sky (hemisphere light environment) ── */}
      <hemisphereLight
        skyColor="#2a3d5c"
        groundColor="#0d1a0f"
        intensity={0.6}
      />

      {/* ── Sun: warm golden low-angle directional light ── */}
      <directionalLight
        position={[8, 6, -20]}
        color="#c8873a"
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={120}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* ── Secondary rim light (cool fill from sky) ── */}
      <directionalLight
        position={[-5, 4, 0]}
        color="#3a5a7c"
        intensity={0.35}
      />

      {/* ── God ray (spot shining through trees) ── */}
      <spotLight
        position={[3, 12, 20]}
        target-position={[0, 0, 30]}
        angle={0.18}
        penumbra={0.9}
        color="#c8873a"
        intensity={2.5}
        distance={40}
        decay={1.5}
      />
    </group>
  )
}

// Distant mountain backdrop
function MountainSilhouette() {
  const peaks = useMemo(() => {
    const positions = []
    const count = 12
    for (let i = 0; i < count; i++) {
      positions.push({
        x: (i - count / 2) * 10 + seededRand(i * 3) * 8,
        z: PATH_LENGTH * 1.2,
        h: 6 + seededRand(i * 7) * 10,
        w: 4 + seededRand(i * 11) * 5,
      })
    }
    return positions
  }, [])

  return (
    <group>
      {peaks.map((p, i) => (
        <mesh key={i} position={[p.x, p.h / 2 - 0.5, p.z]}>
          <coneGeometry args={[p.w, p.h, 4]} />
          <meshStandardMaterial
            color="#0d1a1e"
            roughness={1}
            fog={true}
          />
        </mesh>
      ))}
    </group>
  )
}
