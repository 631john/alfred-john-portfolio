# Alfred John — Cinematic Portfolio
## Architecture & Build Guide

---

## Structural Differentiation from Atmos.leeroy.ca

### How this is fundamentally different:

| Dimension | Atmos (theirs) | Alfred Portfolio (ours) |
|---|---|---|
| **Narrative** | Brand/product storytelling | Professional identity journey |
| **Environment** | Open sky, plane | Dusk forest, bike on ground |
| **Symbolism** | Elevation, freedom | Forward progress, grounded growth |
| **Content density** | Minimal text overlays | Rich recruiter-focused sections |
| **Interaction** | Passive scroll | Velocity-reactive, HUD system |
| **Purpose** | Emotional brand experience | Technical credibility showcase |
| **Audience** | General/consumer | Engineering recruiters |
| **UI** | Almost none | Structured panels + live HUD |

---

## Project Architecture

```
src/
├── assets/              # Images, fonts, 3D models
├── components/
│   ├── Bike.jsx         # Procedural low-poly bike + trail
│   ├── ForestEnvironment.jsx  # Trees (instanced), path, lighting
│   └── ElectricLayer.jsx      # Floating blue particles
├── scenes/
│   └── ForestScene.jsx  # R3F Canvas, postprocessing, scene root
├── ui/
│   ├── BootScreen.jsx   # Terminal boot animation
│   ├── HudWidget.jsx    # Live system status overlay
│   ├── Sections.jsx     # All 7 content sections
│   └── CustomCursor.jsx # Two-layer custom cursor
├── hooks/
│   ├── useScrollEngine.js  # GSAP ScrollTrigger scroll→progress
│   └── useCameraRig.js     # Third-person camera lerp
├── styles/
│   └── globals.css      # Design tokens, all base styles
├── App.jsx              # Root orchestrator
└── main.jsx             # Entry point
```

---

## Phase Roadmap

### ✅ Phase 1 (Current) — Foundation
- [x] Forest scene (instanced trees, lighting, fog)
- [x] Low-poly procedural bike with lean physics
- [x] Third-person camera rig with lerp
- [x] GSAP ScrollTrigger scroll engine
- [x] All 7 content sections (glass panels)
- [x] Boot screen animation
- [x] HUD widget
- [x] Electric particle layer
- [x] Custom two-layer cursor
- [x] Progress bar

### 📋 Phase 2 — Scroll Polish
- [ ] Fine-tune scroll-to-Z mapping with path curve
- [ ] Scroll velocity affects bike lean + camera shake
- [ ] Section transitions: forest atmosphere shifts per section
- [ ] Fog density changes as user scrolls deeper

### 📋 Phase 3 — Particles + Interaction
- [ ] Mouse position moves headlight direction
- [ ] Particles react/scatter to cursor proximity
- [ ] Subtle electric arc between trees (shader)
- [ ] God ray shafts through canopy (sprite-based)

### 📋 Phase 4 — Asset Quality
- [ ] Replace procedural bike with optimized GLTF
- [ ] Ground texture (normal map, detail)
- [ ] Sky gradient (proper dusk gradient mesh)
- [ ] Firefly particles at path edges

### 📋 Phase 5 — Performance & Mobile
- [ ] Performance mode toggle
- [ ] Mobile fallback: CSS parallax version
- [ ] Lazy load heavy assets
- [ ] Lighthouse audit pass

---

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

---

## Design Tokens

```css
--c-dusk-gold:   #c8873a   /* Primary accent: warm golden hour */
--c-electric:    #4fa3c8   /* Engineering accent: IoT/AI indicator */
--c-forest-deep: #0d1a0f   /* Deep background */
--f-display: Syne 800      /* Headlines */
--f-mono: Space Mono       /* Technical labels, HUD, code */
--f-body: DM Sans 300      /* Body copy */
```

---

## Key Technical Decisions

**Why GSAP ScrollTrigger instead of scroll events?**
ScrollTrigger scrubs animations against scroll position with frame-accurate timing. Raw scroll events cause jitter due to event loop timing. ScrollTrigger eliminates this.

**Why instanced meshes for trees?**
280 trees = 280 draw calls without instancing. With Instances, it's ~6 calls (one per geometry type). This is the difference between 60fps and 15fps.

**Why procedural bike in Phase 1?**
No asset pipeline dependency. The project runs immediately. Phase 4 replaces this with a GLTF.

**Why no full-screen UI panels?**
The forest must always be visible. Glass panels positioned to reveal ~60% of the scene maintain the immersive feel while delivering recruiter content.

---

## Replacing the Portrait Photo

Replace the `<div>AJ</div>` placeholder in `HeroSection` with:
```jsx
<img src="/portrait.jpg" alt="Alfred John" />
```
Place `portrait.jpg` in `/public/`.

## Adding Resume PDF

Place `resume-alfred-john.pdf` in `/public/`.
The resume button in `ContactSection` links directly to it.
