/**
 * HudWidget
 * ─────────
 * Subtle "system monitor" overlay that gives the site an engineering character.
 * Updates live values (grid load, signal, scroll depth) to feel alive.
 * Disappears at boot, fades in after scroll begins.
 */

import React, { useState, useEffect, useRef } from 'react'

function lerp(a, b, t) {
  return a + (b - a) * t
}

export function HudWidget({ scrollProgress = 0, visible = false }) {
  const [gridLoad, setGridLoad] = useState(76)
  const [signal, setSignal] = useState('Stable')
  const [depth, setDepth] = useState(0)
  const animRef = useRef(null)
  const targetLoadRef = useRef(76)
  const currentLoadRef = useRef(76)

  useEffect(() => {
    // Vary grid load subtly over time
    const interval = setInterval(() => {
      targetLoadRef.current = 70 + Math.random() * 18
    }, 2800)

    const tick = () => {
      currentLoadRef.current = lerp(currentLoadRef.current, targetLoadRef.current, 0.03)
      setGridLoad(Math.round(currentLoadRef.current))
      animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)

    return () => {
      clearInterval(interval)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  useEffect(() => {
    setDepth(Math.round(scrollProgress * 100))
    // Signal status based on section
    if (scrollProgress < 0.1) setSignal('Initializing')
    else if (scrollProgress < 0.5) setSignal('Stable')
    else if (scrollProgress < 0.8) setSignal('Strong')
    else setSignal('Peak')
  }, [scrollProgress])

  const bars = Math.round(gridLoad / 25) // 0-4 bars
  const barStr = '█'.repeat(bars) + '░'.repeat(4 - bars)

  return (
    <div className={`hud-widget ${visible ? 'visible' : ''}`}>
      <div className="hud-widget__row">
        <span className="hud-widget__label">System</span>
        <span className="hud-widget__value">Active</span>
      </div>
      <div className="hud-widget__row">
        <span className="hud-widget__label">Grid Load</span>
        <span className="hud-widget__value">{barStr} {gridLoad}%</span>
      </div>
      <div className="hud-widget__row">
        <span className="hud-widget__label">Signal</span>
        <span className="hud-widget__value">{signal}</span>
      </div>
      <div className="hud-widget__row">
        <span className="hud-widget__label">Journey</span>
        <span className="hud-widget__value">{depth}%</span>
      </div>
    </div>
  )
}
