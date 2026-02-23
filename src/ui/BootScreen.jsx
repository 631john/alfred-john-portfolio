/**
 * BootScreen
 * ──────────
 * Terminal-style boot sequence that plays on first load.
 * After completing, fades out and reveals the main experience.
 * Uses GSAP for precise timing.
 */

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const BOOT_LINES = [
  { text: 'Initializing journey...', delay: 0.2 },
  { text: 'Neural systems online...', delay: 0.9 },
  { text: 'Calibrating environment...', delay: 1.6 },
  { text: 'Loading assets... [████████████] 100%', delay: 2.3 },
  { text: 'Alfred John — Active.', delay: 3.0, accent: true },
]

export function BootScreen({ onComplete }) {
  const containerRef = useRef()
  const linesRef = useRef([])
  const nameRef = useRef()
  const barRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Fade out boot screen, then call onComplete
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => {
            containerRef.current.style.display = 'none'
            onComplete?.()
          },
        })
      },
    })

    // Boot lines appear one by one
    BOOT_LINES.forEach((line, i) => {
      tl.to(linesRef.current[i], {
        opacity: 1,
        duration: 0.4,
        ease: 'none',
      }, line.delay)
    })

    // Name reveal
    tl.fromTo(nameRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      3.5
    )

    // Auto-exit after 5s
    tl.to({}, { duration: 1 }, 4.5)

    return () => tl.kill()
  }, [onComplete])

  return (
    <div id="boot-screen" ref={containerRef}>
      {/* Scanline effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
        pointerEvents: 'none',
      }} />

      {/* Terminal content */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '0.4rem',
        maxWidth: '480px',
        width: '100%',
        padding: '0 2rem',
      }}>
        {/* Prompt prefix */}
        <div style={{
          fontFamily: 'var(--f-mono)',
          fontSize: '0.7rem',
          color: 'var(--c-electric)',
          letterSpacing: '0.1em',
          marginBottom: '0.6rem',
          opacity: 0.6,
        }}>
          [SYSTEM] v2.4.1 — BOOT SEQUENCE
        </div>

        {/* Lines */}
        {BOOT_LINES.map((line, i) => (
          <div
            key={i}
            ref={el => linesRef.current[i] = el}
            className="boot-line"
            style={{
              color: line.accent ? 'var(--c-dusk-amber)' : 'var(--c-electric)',
              fontWeight: line.accent ? 700 : 400,
              fontSize: line.accent ? '0.85rem' : '0.72rem',
            }}
          >
            {line.accent ? '→ ' : '> '}
            {line.text}
          </div>
        ))}

        {/* Name */}
        <div ref={nameRef} style={{ opacity: 0, marginTop: '2rem' }}>
          <div className="boot-line--name">ALFRED JOHN</div>
          <div style={{
            fontFamily: 'var(--f-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.18em',
            color: 'var(--c-dusk-gold)',
            marginTop: '0.4rem',
          }}>
            ELECTRICAL & ELECTRONICS ENGINEER
          </div>
        </div>
      </div>

      {/* Skip hint */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        right: '2rem',
        fontFamily: 'var(--f-mono)',
        fontSize: '0.6rem',
        letterSpacing: '0.12em',
        color: 'var(--c-text-sub)',
        opacity: 0.5,
      }}>
        scroll to explore
      </div>
    </div>
  )
}
