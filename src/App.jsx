import React, { useState, useCallback } from 'react'
import { ForestScene } from './scenes/ForestScene'
import { BootScreen } from './ui/BootScreen'
import { HudWidget } from './ui/HudWidget'
import { CustomCursor } from './ui/CustomCursor'
import { useScrollEngine } from './hooks/useScrollEngine'
import {
  HeroSection,
  CurrentWorkSection,
  ProjectsSection,
  InternshipsSection,
  AchievementsSection,
  CreativeSection,
  ContactSection,
} from './ui/Sections'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrollVelocity, setScrollVelocity] = useState(0)
  const [hudVisible, setHudVisible] = useState(false)

  const handleProgress = useCallback((progress, velocity) => {
    setScrollProgress(progress)
    setScrollVelocity(velocity)
    if (progress > 0.02) setHudVisible(true)
  }, [])

  useScrollEngine(booted ? handleProgress : null)

  const handleBootComplete = useCallback(() => {
    setBooted(true)
  }, [])

  return (
    <>
      <div id="progress-bar" />
      <div id="cursor" />
      <div id="cursor-ring" />
      <CustomCursor />

      <BootScreen onComplete={handleBootComplete} />

      {/* Fixed full-screen 3D canvas */}
      <div
        id="canvas-root"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
        }}
      >
        <ForestScene
          scrollProgress={scrollProgress}
          scrollVelocity={scrollVelocity}
        />
      </div>

      {/* HUD overlay */}
      <div id="hud-root" style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        <HudWidget scrollProgress={scrollProgress} visible={hudVisible} />
      </div>

      {/* Scrollable content container */}
      <div id="scroll-container" style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <CurrentWorkSection />
        <ProjectsSection />
        <InternshipsSection />
        <AchievementsSection />
        <CreativeSection />
        <ContactSection />
      </div>

      {!hudVisible && (
        <div className="scroll-indicator">
          <div className="scroll-indicator__line" />
          scroll
        </div>
      )}
    </>
  )
}
