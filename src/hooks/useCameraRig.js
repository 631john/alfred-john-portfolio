/**
 * useCameraRig
 * ────────────
 * Computes ideal camera position each frame, then lerps toward it.
 * The bike position is passed in (from scene) and the camera orbits
 * behind/above it. Mouse parallax adds subtle look-around.
 */

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const _idealPos = new THREE.Vector3()
const _idealLook = new THREE.Vector3()
const _mouse = new THREE.Vector2()

// Tuning constants
const CAM_OFFSET = new THREE.Vector3(0, 1.8, -5.5)   // behind/above bike
const LERP_POS = 0.06
const LERP_ROT = 0.05
const MOUSE_INFLUENCE = 0.4

export function useCameraRig(bikeRef) {
  const { camera, gl } = useThree()
  const mouseRef = useRef(new THREE.Vector2())

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame(() => {
    if (!bikeRef.current) return

    const bike = bikeRef.current
    const worldPos = new THREE.Vector3()
    bike.getWorldPosition(worldPos)

    // Compute ideal camera position relative to bike heading
    const bikeQuat = new THREE.Quaternion()
    bike.getWorldQuaternion(bikeQuat)

    _idealPos.copy(CAM_OFFSET)
      .applyQuaternion(bikeQuat)
      .add(worldPos)

    // Mouse parallax: subtle horizontal shift
    _idealPos.x += mouseRef.current.x * MOUSE_INFLUENCE
    _idealPos.y += mouseRef.current.y * 0.15

    // Camera looks slightly ahead of the bike
    _idealLook.copy(worldPos)
    _idealLook.y += 0.5  // look at rider height
    _idealLook.z += 2    // ahead of bike along Z

    // Apply mouse look influence
    _idealLook.x += mouseRef.current.x * 0.8

    // Smooth lerp — the key to jitter-free feel
    camera.position.lerp(_idealPos, LERP_POS)

    const currentLook = new THREE.Vector3()
    camera.getWorldDirection(currentLook)
    currentLook.add(camera.position)
    currentLook.lerp(_idealLook, LERP_ROT)
    camera.lookAt(currentLook)
  })
}
