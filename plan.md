# Gambit Portfolio — Architecture & Motion Plan

**Subject:** Bandi Sidhartha Reddy — AI/ML Engineer, Computer Vision Researcher & Systems Builder (VNR VJIET, Hyderabad)  
**Aesthetic:** MCU Gambit (Remy LeBeau / Cajun High-Roller) — tactile obsidian cardstock, tarnished brass hairlines, surgical kinetic magenta charge edges, bone-white editorial typography.

---

## 1. Visual Design System & Stack

| Token | Value | Role |
| --- | --- | --- |
| `--bg-obsidian` | `#070709` | Viewport void & curtain canvas |
| `--surface-card` | `#121216` | Cardstock panels & playing cards |
| `--accent-brass` | `#C8A96A` | Hairlines, suit marks, editorial underlines, Deck Editor handle |
| `--accent-kinetic` | `#FF2A85` | Strictly kinetic charge edges, cursor ribbon, sparks, active states |
| `--ink-bone` | `#F2EFE9` | Primary typography & idle particles |

- **Typography (Google Fonts):** `League Spartan` / `Space Grotesk` (brutalist display), `Inter` (UI/body), `JetBrains Mono` (tabular indices, telemetry, coordinates).
- **Texture & Chrome:** Fixed full-viewport SVG `feTurbulence` fractal noise grain (`opacity: 0.03`, `pointer-events: none`), frosted glass (`backdrop-filter: blur(18px)`), pointer-reactive `1px` hairline borders using CSS radial masks.
- **Stack:** Vite + React 19 + TypeScript, Tailwind CSS v4, **GSAP 3 + ScrollTrigger**, **Lenis** (synced to `gsap.ticker`), **Three.js / WebGL** (custom GLSL `ShaderMaterial`), **Framer Motion** (`layoutId` shared-element dossier drawer).

---

## 2. Verified Profile & Deck Mapping (Zero Placeholders)

- **Identity:** Bandi Sidhartha Reddy · B.Tech CSE (AI & ML), VNR VJIET (2025–2029) · CGPA `9.20 / 10.00` · Hyderabad, India
- **Links:** `github.com/bandisidharthareddy` · `linkedin.com/in/bandisidharthareddy` · `mailto:bandisidharthareddy@gmail.com` · CodeChef (1330, Div 4) · Codeforces
- **Project Playing-Card Deck (7 live GitHub repos):**
  1. `A♠` **ForceSight** — Vision-to-physics crowd stress & digital photoelasticity simulation (live: `force-sight-eight.vercel.app`)
  2. `K♦` **Intelli-Credit** — Explainable AI corporate credit appraisal engine (Gemini API, triangulation, XAI reason codes)
  3. `Q♣` **AIRBOTS Platform** — VNR VJIET robotics division web platform & 3D fleet catalog (live: `airbots-website.vercel.app`)
  4. `J♥` **Centralized Campus Portal** — Role-based JWT campus governance & grievance escalation system
  5. `10♠` **AttendWise** — Local-only privacy-first Chrome extension for timetable risk analysis
  6. `9♦` **F1 Telemetry Portfolio** — Cockpit telemetry HUD portfolio highlighting C optimization & ISRO surveys
  7. `8♣` **Subscription Support Desk** — Full-stack RAG support desk (Atlas Vector Search, Ollama/LangChain, RBAC)
- **Leadership & Dispatches:** AIRBOTS Robotics Division (Technical Member, mentored 40+ juniors), Space Technology Club (Core Organizing Member, Figma & DaVinci Resolve), LinkedIn technical essays (*Grace Hopper: Compilers to Intent*, *H100 Memory-Bound LLM Inference Roofline*).

---

## 3. Component Architecture

```text
src/
├── data/
│   └── profile.ts               # Verified bio, projects, links, experience, dispatches
├── lib/
│   ├── mediaStore.ts            # IndexedDB persistence ('gambit-deck-media' v1) + reset
│   └── proceduralArt.ts         # Default dark-mode bespoke SVG art generators per slot
├── components/
│   ├── NoiseAndChrome.tsx       # Fixed fractal grain overlay + scroll progress hairline
│   ├── Preloader.tsx            # 5 stacked obsidian cards, 000→100 counter, 18° fan, shutter exit
│   ├── KineticCursor.tsx        # SVG corner-bracket reticle + <canvas> magenta velocity ribbon
│   ├── HeroScene.tsx            # Three.js WebGL 2,800-particle GLSL field + velocity chromatic shift
│   ├── HeroMonolith.tsx         # 3D glass monolith (±10° pointer tilt, specular radial gradient)
│   ├── Navbar.tsx               # Tracking-morph links, #C8A96A scaleX underline, Deck Editor trigger
│   ├── MaskedHeading.tsx        # overflow-hidden line-masked expo.out reveal primitive
│   ├── VelocityMarquee.tsx      # Lenis-velocity-skewed infinite discipline ticker
│   ├── AboutManifesto.tsx       # Scroll-scrubbed word illumination + portrait curtain frame
│   ├── ProjectDeck.tsx          # Pinned horizontal ScrollTrigger fan deck + tilt/foil/charge/--charge
│   ├── ProjectCard.tsx          # Playing card anatomy, SVG RGB-split hover pulse, Framer layoutId
│   ├── CaseStudyDrawer.tsx      # Full-screen shared-element editorial dossier (ESC / spring reverse)
│   ├── ExperienceAndNotes.tsx   # Leadership ledger, skills matrix, technical dispatches
│   ├── DeckEditor.tsx           # Collapsible drawer ('M' key / brass icon), drag-drop IndexedDB slots
│   ├── Footer.tsx               # High-contrast editorial sign-off, live IST telemetry, direct links
│   └── SvgFilters.tsx           # Hidden <svg> defs for RGB chromatic-split & noise turbulence
├── App.tsx                      # Lenis ↔ GSAP ticker bridge, AnimatePresence, MediaContext
└── index.css                    # CSS variables, font bindings, hairline light-catch utilities
```

---

## 4. Three.js / WebGL Shader Pipeline (`HeroScene.tsx`)

- **Geometry:** `BufferGeometry` with **2,800** particles (`aBasePos`, `aSeed`, `aScale`, `aVelocityBias`).
- **Camera:** `PerspectiveCamera(50, w/h, 0.1, 100)` at `z = 8.5`. Ray-plane intersection projects normalized pointer NDC `(mx, my)` to world plane `z = 0` (`uMouseWorld`).
- **Vertex Shader:**
  - Curl-like vertical drift: `y += sin(t * 0.45 + seed * 6.28 + base.x * 0.4) * 0.18`; `x += cos(t * 0.3 + seed * 4.1 + base.y * 0.5) * 0.12`.
  - Normalized mouse ray repulsion: `d = length(pos.xy - uMouseWorld.xy)`, `force = smoothstep(2.6, 0.0, d) * (0.65 + uMouseSpeed * 1.4)`, displace along `normalize(pos.xy - uMouseWorld.xy)` and push slightly along `-z`.
  - Output `vHeat = clamp(force * 1.2 + uMouseSpeed * smoothstep(3.8, 0.2, d), 0.0, 1.0)`.
  - Point size: `gl_PointSize = (aScale * (18.0 + vHeat * 14.0)) / -mvPosition.z`.
- **Fragment Shader:**
  - Soft radial disc falloff: `alpha = smoothstep(0.5, 0.08, length(gl_PointCoord - 0.5))`.
  - Color shift: `col = mix(boneWhite, kineticMagenta, pow(vHeat, 0.85))` with subtle brass shimmer on high-seed idle motes (`mix(..., tarnishedBrass, aBrass * (1.0 - vHeat))`).
  - Additive blending (`THREE.AdditiveBlending`, `depthWrite: false`).
- **Graceful fallback:** Detects reduced-motion preference & WebGL init errors; cleans up geometries, materials, and RAF listeners on unmount.

---

## 5. Scroll-Timeline & Motion Math

1. **Lenis ↔ GSAP Ticker Sync:**
   - `lenis = new Lenis({ lerp: 0.085, smoothWheel: true })`
   - `lenis.on('scroll', ScrollTrigger.update)`
   - `gsap.ticker.add((time) => lenis.raf(time * 1000))` + `gsap.ticker.lagSmoothing(0)`.
   - Shared mutable ref `scrollVelocityRef.current = lenis.velocity` (zero React re-renders per frame).

2. **Preloader Choreography (~1.4s):**
   - Counter ticks `000` → `100` (tabular `JetBrains Mono`) via GSAP tween on proxy object (`power2.inOut`).
   - 5 stacked cards fan from `0deg` to `[-18, -9, 0, +9, +18]deg` (`transformOrigin: "50% 130%"`, stagger `0.06s`, `power4.inOut`).
   - At `100%`, brief `#FF2A85` kinetic edge pulse (`0.22s`), then cards & shutter exit `yPercent: -110` (`power4.inOut`, stagger `0.045s`).

3. **Horizontal Project Deck (`ScrollTrigger`):**
   - Pinned container (`pin: true, scrub: 1, end: () => "+=" + scrollDistance`).
   - Total progress `p ∈ [0, 1]` maps to deck horizontal shift:
     - `x(p) = -p * (cards.length - 1) * cardStride`
   - Per-card distance from active center: `delta = i - p * (cards.length - 1)`.
   - Stacked → open spread angle:
     - As card enters/leaves center, `rotZ = clamp(delta * -6.5, -14, 14)deg` mixed with base stack tilt `(1 - spread) * -14deg` where `spread = smoothstep(0, 1, p * 4)`. Wait: at `p = 0`, deck starts tightly stacked at `-14deg`; as user scrolls through `p`, cards fan smoothly into an open readable spread (`0deg` at active center card, fanning gently toward edges!).
   - Lift & scale envelope for center card:
     - `focus = exp(-delta² * 1.4)`
     - `y = -24 * focus` px, `scale = 0.96 + 0.08 * focus` (peaks at `1.04`), `zIndex = round(100 - abs(delta) * 10)`.
   - Dwell Kinetic Charge (`--charge ∈ [0, 1]`): On `pointerenter`, `requestAnimationFrame` ramps `charge = min(1, elapsed / 1.5)`; on leave decays quickly. Drives `#FF2A85` border glow & shadow intensity.

4. **Velocity-Skewed Marquee:**
   - Base horizontal speed `v0 = 58 px/s`. Each frame: `speed = v0 * (1 + clamp(abs(velocity) * 0.28, 0, 5)) * dir`.
   - `skewX = clamp(velocity * -0.55, -8, 8)deg`, smoothed via exponential lerp.

5. **Word Illumination Scrub:**
   - About manifesto split into `<span>` word tokens. `ScrollTrigger` (`start: "top 78%", end: "bottom 42%", scrub: 0.6`) maps staggered timeline opacity from `0.18` → `1.0` sequentially.

6. **Media Curtain Reveal & RGB Chromatic Split Hover:**
   - Curtain wrapper animates `clip-path: inset(100% 0% 0% 0%)` → `inset(0% 0% 0% 0%)` (`power4.out`) paired with inner media `scale: 1.15 → 1.0`.
   - Project thumbnail hover triggers a crisp SVG `feOffset` / `feColorMatrix` horizontal RGB split pulse (`±7px` → `0px` over `360ms`).

---

## 6. IndexedDB Media Store (`DeckEditor`)

- **DB:** `gambit-deck-media` (v1), object store `slots` keyed by `slotId` (`hero-bg`, `portrait`, `project-forcesight`, `project-intellicredit`, `project-airbots`, `project-campus-portal`, `project-attendwise`, `project-f1-portfolio`, `project-support-desk`).
- **Record:** `{ slotId, blob, mimeType, fileName, kind: 'image' | 'video', updatedAt }`.
- **Hero Video Scrub:** When a video is dropped into `hero-bg`, a `ScrollTrigger` scrubs `video.currentTime` across `0 → video.duration` smoothly with scroll progress.
- **Controls:** Keyboard `M` or corner brass icon toggles drawer; drag-and-drop / file picker per slot; instant preview; **"Reset Deck"** clears IndexedDB and restores procedural SVG defaults.

---

## 7. Build Verification Checklist

- [ ] `npm run build` succeeds with zero TypeScript or bundler errors.
- [ ] All effects A–F present and interactive (Preloader, Kinetic Cursor + Ribbon, 3D WebGL Particle Hero + Glass Monolith, Pinned Project Deck + Foil + Dwell Charge + `layoutId` Dossier Drawer, Masked Reveals + Velocity Marquee + Word Illumination, Curtain Reveal + RGB Split Hover).
- [ ] Deck Editor persists uploaded images/videos across reloads via IndexedDB and resets cleanly.
- [ ] Real profile, projects, and URLs for Bandi Sidhartha Reddy throughout—zero placeholder copy.
