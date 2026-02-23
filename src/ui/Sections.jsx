/**
 * Sections
 * ────────
 * All content panels that appear overlaid on the 3D forest scene.
 * Each section uses GSAP ScrollTrigger for entrance animations.
 * Sections are positioned in the scroll container at specific scroll %s.
 *
 * Layout philosophy:
 * - Panels never cover the full screen — the forest is always visible
 * - Left-aligned panels alternate with right-aligned for visual rhythm
 * - Glass material keeps all panels cohesive
 */

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Helper: animate panel in on scroll entry
function useSectionReveal(ref) {
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current

    gsap.fromTo(
      el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 40%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    // Stagger children
    const children = el.querySelectorAll('[data-reveal]')
    if (children.length > 0) {
      gsap.fromTo(
        children,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
          },
        }
      )
    }
  }, [])
}

// ── SECTION 1: HERO ──────────────────────────────────────────────
export function HeroSection() {
  const ref = useRef()
  useSectionReveal(ref)

  return (
    <section
      className="section"
      style={{
        minHeight: '100vh',
        alignItems: 'flex-end',
        paddingBottom: 'clamp(3rem, 6vh, 6rem)',
      }}
    >
      <div ref={ref} className="glass-panel" style={{ opacity: 0 }}>
        {/* Portrait + name row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', marginBottom: '1.2rem' }}>
          <div className="portrait-frame" data-reveal>
            {/* Placeholder initials — replace with actual photo */}
            <div style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1a3d1c 0%, #0d1a12 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--f-display)',
              fontWeight: 800,
              fontSize: '1.5rem',
              color: 'var(--c-dusk-amber)',
              letterSpacing: '-0.02em',
            }}>AJ</div>
          </div>
          <div>
            <div className="label" data-reveal>Engineer · System Thinker</div>
            <div className="display-name" data-reveal>
              Alfred<br /><em>John</em>
            </div>
          </div>
        </div>

        <div className="tagline" data-reveal>
          IoT &nbsp;·&nbsp; Renewable Energy &nbsp;·&nbsp; AI Systems
        </div>

        <div className="line-sep" data-reveal />

        <p className="body-text" data-reveal>
          Engineer focused on designing intelligent infrastructure systems —
          integrating IoT, renewable energy concepts, and AI-based grid simulation
          with real-world industrial exposure.
        </p>
      </div>
    </section>
  )
}

// ── SECTION 2: CURRENT WORK ──────────────────────────────────────
export function CurrentWorkSection() {
  const ref = useRef()
  useSectionReveal(ref)

  const items = [
    'IoT-Based Oil Storage Tank Monitoring & Dispensing System',
    'AI-Enhanced Smart Grid Simulation',
    'Industrial Worker Safety Proximity Alert System',
    'Embedded System Prototyping',
  ]

  return (
    <section
      className="section"
      style={{ alignItems: 'center', justifyContent: 'flex-end', paddingRight: 'var(--page-pad)' }}
    >
      <div ref={ref} className="glass-panel" style={{ opacity: 0 }}>
        <div className="section-subheading" data-reveal>Currently Building</div>
        <h2 className="section-heading" data-reveal>Active Work</h2>
        <div className="line-sep" data-reveal />

        <div style={{ marginTop: '0.8rem' }}>
          {items.map((item, i) => (
            <div key={i} className="project-card" data-reveal>
              <div className="project-card__title">{item}</div>
              <div className="project-card__desc">In development</div>
            </div>
          ))}
        </div>

        {/* Live system status panel */}
        <div style={{
          marginTop: '1.4rem',
          padding: '0.8rem 1rem',
          background: 'rgba(10, 25, 14, 0.8)',
          border: '1px solid var(--c-electric-dim)',
          borderRadius: '1px',
          fontFamily: 'var(--f-mono)',
          fontSize: '0.64rem',
          letterSpacing: '0.1em',
          color: 'var(--c-electric)',
        }} data-reveal>
          <StatusRow label="System Status" value="Active" />
          <StatusRow label="Grid Load" value="76%" />
          <StatusRow label="Signal" value="Stable" />
        </div>
      </div>
    </section>
  )
}

function StatusRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      borderBottom: '1px solid rgba(79,163,200,0.1)',
      padding: '0.25rem 0',
    }}>
      <span style={{ opacity: 0.5 }}>{label}</span>
      <span style={{ color: 'var(--c-dusk-amber)' }}>{value}</span>
    </div>
  )
}

// ── SECTION 3: PROJECTS ──────────────────────────────────────────
const PROJECTS = {
  IoT: [
    {
      title: 'Oil Monitoring & Dispensing System',
      desc: 'Real-time tank level monitoring with automated dispensing control via IoT sensors.',
      tags: ['IoT', 'Embedded', 'Sensors'],
    },
    {
      title: 'RFID Currency Recognition Pen',
      desc: 'Assistive device using RFID tagging for currency identification for the visually impaired.',
      tags: ['RFID', 'Embedded', 'Accessibility'],
    },
    {
      title: 'IR-Based Currency Recognition Pen',
      desc: 'Infrared sensing approach for currency denomination recognition.',
      tags: ['IR Sensing', 'Hardware'],
    },
    {
      title: 'Wireless Quiz Buzzer System',
      desc: 'Multi-unit synchronized buzzer system with wireless communication.',
      tags: ['Wireless', 'Real-time'],
    },
  ],
  Renewable: [
    {
      title: 'TrackWind – Vehicle Airflow Energy Harvesting',
      desc: 'Concept system capturing kinetic energy from vehicle-induced airflow using micro wind turbines.',
      tags: ['Renewable', 'Energy Harvesting', 'Concept'],
    },
    {
      title: 'Pipe-Based Micro Turbine Concept',
      desc: 'Micro-hydro turbine design utilizing pipe flow for low-power generation.',
      tags: ['Micro-hydro', 'Mechanical'],
    },
    {
      title: 'Mechanical Traveler Charging System',
      desc: 'Kinetic energy recovery system converting traveler movement to electrical charge.',
      tags: ['Kinetic', 'Portable Energy'],
    },
  ],
  AI: [
    {
      title: 'AI-Enhanced Resilient Grid Simulation',
      desc: 'Simulation environment for testing AI-based grid fault detection and recovery algorithms.',
      tags: ['AI', 'Grid', 'Simulation'],
    },
    {
      title: 'L&T Smart Grid Safety — Top 30 All India',
      desc: 'National-level hackathon finalist. Intelligent safety monitoring system for smart grid infrastructure.',
      tags: ['Hackathon', 'Top 30', 'Grid Safety'],
      highlight: true,
    },
    {
      title: 'Prompt-Driven App Development',
      desc: 'Rapid prototyping of functional applications using LLM-assisted development workflows.',
      tags: ['LLM', 'Rapid Dev'],
    },
  ],
}

export function ProjectsSection() {
  const ref = useRef()
  useSectionReveal(ref)

  return (
    <section className="section" style={{ alignItems: 'flex-start', paddingTop: '8rem' }}>
      <div ref={ref} className="glass-panel" style={{ opacity: 0, maxWidth: '700px' }}>
        <div className="section-subheading" data-reveal>Portfolio</div>
        <h2 className="section-heading" data-reveal>Projects</h2>
        <div className="line-sep" data-reveal />

        {Object.entries(PROJECTS).map(([category, projects]) => (
          <div key={category} style={{ marginBottom: '1.4rem' }} data-reveal>
            <div style={{
              fontFamily: 'var(--f-mono)',
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--c-dusk-gold)',
              marginBottom: '0.7rem',
              marginTop: '1rem',
            }}>
              {category === 'AI' ? 'Artificial Intelligence' :
               category === 'IoT' ? 'IoT & Embedded' : 'Renewable Energy'}
            </div>
            {projects.map((p, i) => (
              <div
                key={i}
                className="project-card"
                style={p.highlight ? { borderColor: 'var(--c-dusk-amber)' } : {}}
              >
                <div className="project-card__title">
                  {p.highlight && (
                    <span style={{
                      fontFamily: 'var(--f-mono)',
                      fontSize: '0.58rem',
                      color: 'var(--c-dusk-amber)',
                      marginRight: '0.5rem',
                      letterSpacing: '0.1em',
                    }}>★ FINALIST</span>
                  )}
                  {p.title}
                </div>
                <div className="project-card__desc">{p.desc}</div>
                <div>
                  {p.tags.map(t => (
                    <span key={t} className="project-card__tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

// ── SECTION 4: INTERNSHIPS ───────────────────────────────────────
const INTERNSHIPS = [
  {
    company: 'Multi Tech Industrial Automation',
    duration: '2 Months',
    desc: 'Hands-on exposure to industrial automation systems, PLC programming, and control panel wiring in a live manufacturing environment.',
    focus: ['PLC', 'Industrial Automation', 'Control Systems'],
  },
  {
    company: 'Integral Coach Factory (ICF)',
    duration: '2 Months',
    desc: 'Government railway manufacturing facility. Observed large-scale electrical systems, coach assembly processes, and quality control protocols.',
    focus: ['Railway Systems', 'Manufacturing', 'Quality Control'],
  },
  {
    company: 'Thrive Industrial Solutions',
    duration: '2 Months',
    desc: 'Industrial solutions firm focused on energy management, system integration, and field installation of electrical control systems.',
    focus: ['Energy Management', 'Field Installation', 'Integration'],
  },
]

export function InternshipsSection() {
  const ref = useRef()
  useSectionReveal(ref)

  return (
    <section
      className="section"
      style={{ justifyContent: 'flex-end', alignItems: 'center', paddingRight: 'var(--page-pad)' }}
    >
      <div ref={ref} style={{ position: 'relative', opacity: 0 }}>
        {/* Blueprint grid overlay */}
        <div className="blueprint-overlay" style={{ borderRadius: '2px' }} />

        <div className="glass-panel">
          <div className="section-subheading" data-reveal>Field Experience</div>
          <h2 className="section-heading" data-reveal>Industrial Internships</h2>
          <div className="line-sep" data-reveal />
          <p className="body-text" data-reveal style={{ marginBottom: '1.2rem' }}>
            6 months of industrial exposure across automation, rail infrastructure, and energy management sectors.
          </p>

          {INTERNSHIPS.map((intern, i) => (
            <div key={i} style={{
              borderLeft: '2px solid var(--c-electric-dim)',
              paddingLeft: '1rem',
              marginBottom: '1.2rem',
              position: 'relative',
            }} data-reveal>
              {/* Left accent dot */}
              <div style={{
                position: 'absolute',
                left: '-5px',
                top: '0.3rem',
                width: '8px',
                height: '8px',
                background: 'var(--c-electric)',
                borderRadius: '50%',
                boxShadow: '0 0 8px var(--c-electric)',
              }} />

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                marginBottom: '0.3rem',
              }}>
                <div className="project-card__title">{intern.company}</div>
                <div style={{
                  fontFamily: 'var(--f-mono)',
                  fontSize: '0.64rem',
                  color: 'var(--c-dusk-gold)',
                  whiteSpace: 'nowrap',
                }}>{intern.duration}</div>
              </div>
              <div className="project-card__desc">{intern.desc}</div>
              <div style={{ marginTop: '0.4rem' }}>
                {intern.focus.map(f => (
                  <span key={f} className="project-card__tag">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 5: ACHIEVEMENTS ──────────────────────────────────────
const ACHIEVEMENTS = [
  {
    title: 'L&T Smart Grid Safety — Top 30 All India',
    detail: 'Selected among top 30 finalists nationally for innovative grid safety solution.',
    level: 'National',
  },
  {
    title: 'SDG Hackathon Finalist',
    detail: 'Developed IoT-based monitoring system aligned with Sustainable Development Goals.',
    level: 'Regional',
  },
  {
    title: 'Multiple National Hackathon Participation',
    detail: 'Consistent representation at national-level engineering competitions.',
    level: 'National',
  },
  {
    title: "Haydn's The Creation — Concert Performance",
    detail: 'Performed as bass vocalist in a full orchestral concert rendition.',
    level: 'Cultural',
  },
]

export function AchievementsSection() {
  const ref = useRef()
  useSectionReveal(ref)

  const levelColor = {
    National: 'var(--c-dusk-amber)',
    Regional: 'var(--c-electric)',
    Cultural: '#a08060',
  }

  return (
    <section className="section" style={{ alignItems: 'flex-start' }}>
      <div ref={ref} className="glass-panel" style={{ opacity: 0 }}>
        <div className="section-subheading" data-reveal>Recognition</div>
        <h2 className="section-heading" data-reveal>Achievements</h2>
        <div className="line-sep" data-reveal />

        <div style={{ marginTop: '0.6rem' }}>
          {ACHIEVEMENTS.map((a, i) => (
            <div key={i} className="achievement-item" data-reveal>
              <div className="achievement-item__dot" />
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  marginBottom: '0.2rem',
                }}>
                  <div className="project-card__title">{a.title}</div>
                  <span style={{
                    fontFamily: 'var(--f-mono)',
                    fontSize: '0.56rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: levelColor[a.level] || 'var(--c-text-sub)',
                    border: `1px solid ${levelColor[a.level] || 'var(--c-text-sub)'}`,
                    padding: '0.1rem 0.35rem',
                    borderRadius: '1px',
                    opacity: 0.7,
                  }}>{a.level}</span>
                </div>
                <div className="project-card__desc">{a.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 6: CREATIVE DIMENSION ───────────────────────────────
export function CreativeSection() {
  const ref = useRef()
  useSectionReveal(ref)

  return (
    <section
      className="section"
      style={{ justifyContent: 'flex-end', alignItems: 'center', paddingRight: 'var(--page-pad)' }}
    >
      <div ref={ref} className="glass-panel" style={{ opacity: 0, maxWidth: '420px' }}>
        <div className="section-subheading" data-reveal>Beyond Engineering</div>
        <h2 className="section-heading" data-reveal>Creative<br />Dimension</h2>
        <div className="line-sep" data-reveal />

        <p className="body-text" data-reveal style={{ marginBottom: '1.2rem' }}>
          Engineering discipline coexists with artistic depth. Music, travel,
          and faith are not distractions — they are sources of perspective.
        </p>

        {[
          { icon: '♩', label: 'Bass Vocalist', detail: 'Church Choir · The Gospel Chords' },
          { icon: '✝', label: 'Syrian Orthodox Hymns', detail: 'Traditional liturgical music tradition' },
          { icon: '◈', label: 'Singer for Jesus', detail: 'Worship music as vocation' },
          { icon: '⊕', label: 'Traveler', detail: 'Curiosity as a life practice' },
        ].map((item, i) => (
          <div key={i} data-reveal style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.9rem',
            marginBottom: '0.9rem',
            borderBottom: '1px solid var(--c-glass-border)',
            paddingBottom: '0.7rem',
          }}>
            <div style={{
              fontFamily: 'var(--f-mono)',
              fontSize: '0.9rem',
              color: 'var(--c-dusk-amber)',
              opacity: 0.7,
              width: '1.2rem',
              flexShrink: 0,
              marginTop: '0.1rem',
            }}>{item.icon}</div>
            <div>
              <div style={{
                fontFamily: 'var(--f-display)',
                fontWeight: 600,
                fontSize: '0.88rem',
                color: 'var(--c-text-prime)',
                marginBottom: '0.15rem',
              }}>{item.label}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-sub)' }}>{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── SECTION 7: CONTACT ───────────────────────────────────────────
export function ContactSection() {
  const ref = useRef()
  useSectionReveal(ref)

  return (
    <section
      className="section"
      style={{
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      <div ref={ref} className="glass-panel" style={{
        opacity: 0,
        maxWidth: '480px',
        width: '100%',
        textAlign: 'left',
      }}>
        <div className="section-subheading" data-reveal>End of Journey</div>
        <h2 className="section-heading" data-reveal>Let's Connect</h2>
        <div className="line-sep" data-reveal />

        <p className="body-text" data-reveal style={{ marginBottom: '1.4rem' }}>
          Open to roles in electrical engineering, IoT systems design, renewable energy, and AI infrastructure.
        </p>

        {/* Contact links */}
        <div data-reveal>
          <a
            className="contact-link"
            href="https://linkedin.com/in/alfred-john-97a320290"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-link__icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </div>
            linkedin.com/in/alfred-john-97a320290
          </a>

          <a
            className="contact-link"
            href="https://instagram.com/alred_john_64"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-link__icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </div>
            @alred_john_64
          </a>

          <a
            className="contact-link"
            href="mailto:alfredjohn631@gmail.com"
          >
            <div className="contact-link__icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            alfredjohn631@gmail.com
          </a>
        </div>

        {/* Resume download */}
        <a href="/resume-alfred-john.pdf" download className="resume-btn" data-reveal>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download Resume
        </a>
      </div>

      {/* Footer micro */}
      <div style={{
        fontFamily: 'var(--f-mono)',
        fontSize: '0.6rem',
        letterSpacing: '0.12em',
        color: 'var(--c-text-sub)',
        opacity: 0.4,
        textAlign: 'center',
      }}>
        Alfred John · EEE Engineer · {new Date().getFullYear()}
      </div>
    </section>
  )
}
