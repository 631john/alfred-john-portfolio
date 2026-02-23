/**
 * useScrollEngine
 * ───────────────
 * Drives the entire experience. GSAP ScrollTrigger maps scroll progress
 * to a normalized [0, 1] journey value. Everything else — camera, bike
 * position, section visibility — reads from this single source of truth.
 *
 * Why not use scroll events directly?
 * ScrollTrigger scrubs animations against scroll position with frame-
 * accurate timing, preventing the jitter of raw event listeners.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Total scroll height multiplier — more = slower travel per section
export const SCROLL_TOTAL_VH = 700

export function useScrollEngine(onProgress) {
  const progressRef = useRef(0)
  const velocityRef = useRef(0)
  const lastScrollY = useRef(0)
  const rafId = useRef(null)

  useEffect(() => {
    // Set document scroll height
    const scrollContainer = document.getElementById('scroll-container')
    if (scrollContainer) {
      scrollContainer.style.height = `${SCROLL_TOTAL_VH}vh`
    }

    // Main scroll progress tracker
    const st = ScrollTrigger.create({
      trigger: '#scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0,        // 0 = frame-perfect scrub
      onUpdate: (self) => {
        const progress = self.progress
        progressRef.current = progress

        // Velocity: how fast user is scrolling (used for bike lean effect)
        const currentY = window.scrollY
        velocityRef.current = currentY - lastScrollY.current
        lastScrollY.current = currentY

        // Update progress bar
        const bar = document.getElementById('progress-bar')
        if (bar) bar.style.width = `${progress * 100}%`

        // Fire callback for scene updates
        onProgress?.(progress, velocityRef.current)
      },
    })

    // Smooth velocity decay via RAF
    const tick = () => {
      velocityRef.current *= 0.88 // decay factor
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)

    return () => {
      st.kill()
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [onProgress])

  return { progressRef, velocityRef }
}
