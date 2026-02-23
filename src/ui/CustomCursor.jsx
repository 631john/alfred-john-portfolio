/**
 * CustomCursor
 * ────────────
 * Two-layer cursor: a small dot that follows exactly,
 * and a ring that follows with lag (lerp). Gives an engineering instrument feel.
 */

import { useEffect } from 'react'
import { gsap } from 'gsap'

export function CustomCursor() {
  useEffect(() => {
    const dot = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!dot || !ring) return

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { x: pos.x, y: pos.y }
    let rafId

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      dot.style.left = `${pos.x}px`
      dot.style.top = `${pos.y}px`
    }

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.12
      ringPos.y += (pos.y - ringPos.y) * 0.12
      ring.style.left = `${ringPos.x}px`
      ring.style.top = `${ringPos.y}px`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    rafId = requestAnimationFrame(tick)

    // Expand on hover over interactive elements
    const onEnter = () => {
      gsap.to(dot, { width: 4, height: 4, duration: 0.2 })
      gsap.to(ring, { width: 44, height: 44, opacity: 0.8, duration: 0.3 })
    }
    const onLeave = () => {
      gsap.to(dot, { width: 8, height: 8, duration: 0.2 })
      gsap.to(ring, { width: 30, height: 30, opacity: 1, duration: 0.3 })
    }

    document.querySelectorAll('a, button, .project-card').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return null // Elements are in index.html via DOM
}
