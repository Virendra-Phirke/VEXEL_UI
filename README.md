<p align="center">
  <img src="public/images/vexel-hero-banner.jpg" alt="Vexel UI — Darkroom animated UI component library and generative Canvas 2D studio" width="100%" />
</p>

<h1 align="center">Vexel UI</h1>

<p align="center">
  <strong>GPU-composited animated React UI components, full-bleed shaders, hand-drawn SVG doodles, and a 15-engine Canvas 2D Generative Background Studio.</strong>
</p>

<p align="center">
  <img alt="Components" src="https://img.shields.io/badge/components-1%2C590%20unique-8fa2ff?style=flat-square&labelColor=0e0f14" />
  <img alt="BG Engines" src="https://img.shields.io/badge/BG%20engines-15%20distinct-34d399?style=flat-square&labelColor=0e0f14" />
  <img alt="Categories" src="https://img.shields.io/badge/categories-74-8fa2ff?style=flat-square&labelColor=0e0f14" />
  <img alt="Themes" src="https://img.shields.io/badge/themes-11%20dark%20%2F%20light-e3b261?style=flat-square&labelColor=0e0f14" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.5-f2f0ec?style=flat-square&labelColor=0e0f14" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-52c48c?style=flat-square&labelColor=0e0f14" />
  <img alt="Accessibility" src="https://img.shields.io/badge/a11y-reduced--motion%20ready-52c48c?style=flat-square&labelColor=0e0f14" />
</p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#canvas-2d-bg-studio-15-engines">BG Studio</a> ·
  <a href="#component-catalog-1590-unique-across-74-categories">Component Catalog</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#getting-started">Getting Started</a>
</p>

---

## Overview

**Vexel UI** is a darkroom editorial UI library and generative background studio built for fast, zero-bloat web interfaces. Instead of inflating catalog counts with color-swapped duplicates, **every single one of its 1,590 components (including 372 hand-drawn SVG doodles, 66 full-bleed background/shader surfaces, and 1,433 lazy-loaded components across 56 packs) has its own distinct structure, artwork, or interaction**. Colors, durations, easing curves, corner radii, and labels live where they belong — inside the live **Configurator** and global **Theme Studio**.

---

## Highlights

- **Interactive Landing Showcase (`/`)** — Live **Hex Pulse** showcase (default), **Aurora Mesh**, **3D Horizon**, **Metaballs**, an **Interactive UI Trio** (Magnetic Pull, 3D Tilt Card, Spring Switch + live Dark/Light switch), and a click-to-redraw **Doodle Art Triptych**, plus live palette switching and a pause/play toggle.
- **Docs Workbench (`/components` & `/components/[slug]`)** — Full-width responsive layout with an independently scrolling category sidebar (persisted scroll position and expanded state), large darkroom preview stage, replay/zoom/fullscreen controls, inline **React TSX / CSS / Props** code tabs, XSS-safe syntax highlighting, `Copy page` dropdown, and `←` / `→` keyboard navigation.
- **Paginated Grid Catalog (`/components?view=grid`)** — Instant search (`/` shortcut), trigger filters, edge-to-edge full-bleed previews for backgrounds/shaders, sticky desktop-aligned filter bar with scroll arrows, and shared `IntersectionObserver` off-screen animation pausing.
- **Global Theme & Accessibility Studio** — Accessible from the header on every page with **11 dark & light presets** (7 dark, 4 light), custom signal/surface pickers, radius and motion speed scales (`0×` instant pause), heading font switcher, copyable `:root` CSS tokens, and persisted **High Contrast**, **Reduce Motion**, and **Comfortable Text** toggles.
- **15-Engine Canvas 2D BG Studio (`/studio` & `/presets`)** — Zero-dependency generative backgrounds with **36 curated presets**, **16 palettes**, a **4-tab Inspector** (`Design`, `Color`, `Finish`, `Canvas`), **12 Post-FX controls**, a live **Test UI Overlay** contrast preview, local drafts, PNG/JSON export, and **4-format code export** (`React / Next.js`, `Vanilla JS`, `HTML Embed`, `JSON Config`).
- **Signature Loader & Motion Discipline** — GPU-composited **Optical Prism Reticle** loader (`src/components/vexel-loader.tsx`), initial reveal curtain, route transitions, composite-only animations (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`), zero `transition: all`, zero `eval`/`new Function`, and full `prefers-reduced-motion` support.
- **Complete App Routes** — `/`, `/components`, `/components/[slug]`, `/studio`, `/presets`, `/docs`, `/about`, `/changelog`, `/privacy`, `/terms`, `/cookies`, `/license`, `/security`, `/sitemap.xml`, `/robots.txt`, `/api/health`, plus custom `404`, error boundary, and loading states.

---

## Docs Workbench Preview

<p align="center">
  <img src="public/images/vexel-docs-workbench.jpg" alt="Vexel UI Docs Workbench showing the Optical Prism Reticle loader with 1,440-component search, Loaders sidebar, replay/config/fullscreen controls, and Copy page navigation" width="100%" />
</p>

<sub>Live screenshot of the **Vexel UI Docs Workbench** rendering the **Optical Prism Reticle** loader (`CALIBRATING`, `1.75×`, 15 configurable options) alongside the `1,440`-component search, independently scrolling category sidebar, replay/config/fullscreen stage controls, and `Copy page` / keyboard navigation.</sub>

---

## Canvas 2D BG Studio (15 Engines)

<p align="center">
  <img src="public/images/vexel-hexagon-pulse.jpg" alt="Vexel UI Hexagon Pulse component showcase in the Indigo Aura palette with frosted-glass badge, headline, Explore Component and Copy Code actions" width="100%" />
</p>

<sub>**Hexagon Pulse** (`src/engine/algorithms/hex-pulse.ts`) presented as a darkroom hero component in the **Indigo Aura** palette — beveled honeycomb background paired with a frosted badge, editorial headline, dual CTAs, and live palette indicator pill.</sub>

Every engine inside `src/engine/` is framework-independent (zero React, Next.js, or database imports), deterministically seeded, aspect-ratio-safe across DPRs, and exportable as standalone code or high-resolution PNG.

| Engine | Visual Architecture | Key Controls |
| --- | --- | --- |
| **Flow Field** | Multi-octave fBM vector calligraphy trails | Particles, scale, octaves, flow angle, persistence, line cap |
| **Particle System** | Orbital lattice with spatial-hash filaments | Nodes, link range, max links, drift, node shapes (`circle`/`square`/`diamond`) |
| **Wave Generator** | Layered harmonic topographic ribbons | Layers, frequency, vertical span, phase spread, fill wash, render mode |
| **Aurora Mesh** | Multi-pole Lissajous radial nebula gradients | Color poles, pole radius, spread, breathing wobble, blend mode, sheen |
| **Voronoi Glass** | Moving cellular crystal seams (`F2−F1`) | Cells, style (`stained`/`ridge`/`crystal`), metric, seam glow, seed dots |
| **Topo Contours** | Marching-squares elevation isolines | Levels, terrain zoom, octaves, major index interval, tint bands |
| **Dot Matrix** | Kinetic halftone glyph wave grid | Columns, glyph shape (`circle`/`square`/`plus`/`diamond`/`dash`), wave mode, hollow |
| **Perspective Grid** | Infinite 3D wireframe plane + banded sun | Density, horizon line, vanish shift, FOV, mountain ridge, sun cutouts, stars |
| **Prism Beams** | Volumetric angled shafts with dispersion | Shaft count, pitch, fan spread, width, prism split, bokeh dust motes |
| **Starfield Warp** | 3D Z-depth hyperspace radial streaks | Star count, spread, focal X/Y, warp speed, spiral twist, streak tail |
| **Circuit Board** | Orthogonal / 45° PCB routing signal pulses | Traces, grid pitch, 45° toggle, signal speed, pulse tail, via pads |
| **Liquid Metaballs** | Implicit merging scalar-field droplets | Droplets, material (`liquid`/`outline`/`iridescent`), threshold, cohesion |
| **Rain & Bokeh** | Parallax rain streaks + lens bokeh + ripples | Drops, bokeh orbs, wind angle, streak length, puddle ripples, mist |
| **Silk Spirograph** | Parametric Lissajous orbital silk loops | Echo curves, `A:B` ratios, 1–6× rotational symmetry, phase offset |
| **Hexagon Pulse** | Interlocking honeycomb wave lattice | Tile radius, gap, style (`bevel`/`filled`/`outline`), wave driver (`radial`/`scan`/`noise`) |

**Post-FX Finish Layer (`Finish` tab):** Opacity, Blend Mode, Rotation, Blur, Contrast, Saturation, Exposure, Center Glow, Vignette, Film Grain, Scanlines, and Mirror Symmetry (`None` / `X` / `Y` / `Quad` on PNG export).

---

## Component Catalog (1,590 Unique Across 74 Categories)

All 74 categories are grouped in the Docs sidebar under **Backgrounds & Patterns**, **UI Primitives**, **Extended App UI**, **Magic & Kinetic FX**, **Portfolio & Social**, **Product & App Suites**, **Pro App Systems**, **Enterprise & Docs UI**, **Everyday App Flows**, and **Hand-Drawn Doodles**. Zero color clones — 56 packs (1,433 components) are code-split via `React.lazy` on demand.

<details>
<summary><strong>Expand full 74-category breakdown (1,590 unique components)</strong></summary>

| Category | Count | Highlights |
| --- | ---: | --- |
| **Buttons & CTAs** | 12 | Magnetic Pull, Border Beam, Hold to Confirm, Shimmer Sweep, Tactile Keycap |
| **Toggles & Checks** | 10 | Spring Switch, Morph Checkbox, Sun / Moon Flip, Segmented Pill, Heart Pop |
| **Inputs & Forms** | 10 | Floating Label, OTP Slots, Expanding Search, Tag Chips, Password Meter |
| **Cards & Surfaces** | 10 | 3D Tilt Card, Spotlight Border, 3D Flip Plate, Stacked Deck, Foil Reflect |
| **Navigation & Tabs** | 10 | Clip-Path Tabs, Sliding Pill Tabs, Magnify Dock, Indicator Rail, Command Trigger |
| **Loaders & Feedback** | 11 | Optical Prism Reticle, Orbital Dots, Harmonic Bar Wave, Arc Gauge, Radar Sweep, Skeleton |
| **Badges & Chips** | 9 | Live Beacon, Beam Outline Pill, Keycap Pair, Avatar Halo, Corner Ribbon |
| **Kinetic Typography** | 10 | Cipher Scramble, Word Cycle, Blur Reveal, Circular Text, Stagger Fade |
| **Overlays & Accordions** | 8 | Grid Accordion, Origin Popover, Slide Drawer, Modal, Toast Stack |
| **Pointer & Spatial FX** | 7 | Hairline Crosshair, Elastic Drag Handle, Spotlight Mask, Parallax Stack |
| **Media & Reveals** | 6 | Compare Slider Clip, Zoom Loupe, Shutter Frame, Tilt Gallery |
| **Ambient Surfaces** | 6 | Pulse Dot Grid, Aurora Gradient, Hairline Mesh, Generative Canvas Portal |
| **Marquees & Tickers** | 8 | Dual-direction Logo Ticker, Vertical Stream, Tape Marquee |
| **Metrics & Data** | 8 | Spark Bar Tile, KPI Delta Counter, Uptime Strip, Mini Gauges |
| **Avatars & Social** | 8 | Avatar Stack Fan, Presence Rings, Reaction Bars, Profile Mention |
| **Lists & Timelines** | 8 | Animated Node Beam, Activity Feed, Command Rows, Step Connectors |
| **Alerts & Callouts** | 8 | Status Banners, Inline Notices, Dropzones, Empty-State Plates |
| **Dividers & Chrome** | 8 | Traveling Beam Divider, Tick Rulers, Corner Marks, Window Chrome |
| **Sliders & Dials** | 40 | Bipolar Fader, Dual Range, Radial Knob, 3-Band EQ, Kelvin Strip, Aperture Scale |
| **Pickers & Selectors** | 40 | Calendar Grid, Clock Face, Swatch Matrix, Aspect Ratios, Easing Curves, 9-Point Anchor |
| **Charts & Plots** | 40 | Radar, Hex Radar, Candlestick, OHLC, Heatmap, Waffle, Treemap, Marimekko, Box-Whisker |
| **Tables & Data Rows** | 40 | Sortable Header, Diff Hunk, Bulk Action Bar, Permission Matrix, Seat Map, Ticker Row |
| **Code & Dev Tools** | 40 | Diff Hunk, JSON Tree, Terminal Prompt, JWT Segments, Hex Dump, Fold Gutter, Coverage |
| **Audio & Players** | 40 | Spinning Vinyl, Cassette Reels, Waveform Scrubber, 10-Band EQ, Drum Sequencer, Piano |
| **Commerce & Pricing** | 40 | Add-to-Cart Morph, Size Pills, Free-Ship Meter, Seat Calc, Perforated Receipt, Drop Clock |
| **Editor Toolbars** | 40 | Formatting Strip, Table Insert Grid, Bezier Handles, Gradient Stops, Layer Rows, Rulers |
| **App & Dashboards** | 40 | Workspace Switcher, Pomodoro Ring, Habit Grid, CPU Gauge, Feature Flag, Health Matrix |
| **Onboarding & Flows** | 40 | Setup Checklist, Tour Beacon, OAuth Row, NPS Scale, Backup Codes, Changelog Card |
| **Kinetic Motion FX** | 50 | Newton Cradle, Double Helix, Domino Cascade, ECG Stroke, Isometric Cube, Morph Blob |
| **Layouts & Shells** | 50 | Split Pane, Bento 2+1, Masonry Frame, Mobile 4-Up Tabs, Pull Quote Rail, Masthead |
| **Doodle Arrows** | 40 | Swoop, Loop-de-Loop, Corkscrew, Fork Split, Paper Dart, Crossroad Signpost |
| **Doodle Stars & Marks** | 40 | Five-Point Star, Four-Point Sparkle, Crown, Gem, Atom Orbit, Scallop Seal |
| **Doodle Annotations** | 40 | Speech Bubbles, Sticky Notes, Washi Tape, Brackets, Stamps, Highlights |
| **Doodle Objects** | 40 | Coffee Mug, Rocket, Polaroid, Vinyl, Cassette, Compass, Trophy, Bicycle |
| **Doodle Nature** | 40 | Pine & Oak Trees, Cactus, Monstera, Clouds, Rainbow, Saturn, Bee, Whale |
| **Doodle Faces & Pals** | 40 | Wink & Starry Faces, Hand Gestures, Cat, Fox, Owl, Octopus, Ghost, Robot |
| **Doodle Tech & Dev** | 40 | CRT Monitor, Laptop, Git Branch, Bug, Chip, Server Rack, Drone, VR Visor |
| **Doodle Dividers** | 40 | Sine Wave, Vine Rule, Star Garland, Filmstrip, ECG Pulse, Fairy Lights |
| **Magic Text FX** *(lazy)* | 30 | Aurora Type, Comic Outline, Proximity Weight, 3D Flip, Hex Decrypt, Chromatic Split |
| **Patterns & Shaders** *(lazy)* | 30 | Flicker Grid, Hex Field, Retro Grid, Meteor Sky, Orbit Rings, Topo Lines, Warp |
| **Spatial & Holo Cards** *(lazy)* | 30 | Spotlight Card, Diagonal Glare, Neon Rim, Pixel Dissolve, Bounce Fan, Folder Peek |
| **Device & Window Frames** *(lazy)* | 30 | Phone Notch, Tablet, Safari Bar, Terminal Replay, Kanban, Viewfinder, Storybook |
| **Animated Primitives** *(lazy)* | 30 | Accordion, Alert Dialog, Combobox, Menubar, Sheet, OTP, Motion Grid, Wizard |
| **Animated Numbers** *(lazy)* | 30 | Sliding Wheel, Split Flap, Odometer, Percent Arc, LED Score, Binary Flip, Streaks |
| **Kinetic Interactions** *(lazy)* | 30 | Click Spark, Scratch Foil, Lens Zoom, Metallic Swirl, Morph Dock, Peel Sticker |
| **Scroll & Layout Blocks** *(lazy)* | 30 | Velocity Marquee, Curved Arch, Compare Curtain, Bento Expand, Beam Graph, Lightbox |
| **Atmospheric Shaders** *(lazy, full-bleed)* | 30 | Beam Collision, Hover Box Matrix, Rain Glass, Liquid Metal, Heatmap, Caustics, Halftone |
| **AI & Agent UI** *(lazy)* | 30 | Prompt Composer, Tool Call, Approval Gate, Reasoning Trace, Voice Wave, Cost Strip |
| **Halo & App Widgets** *(lazy)* | 30 | Activity Rings, Boarding Pass, Receipt Slip, Slide-to-Confirm, Dynamic Island, Seat Map |
| **Motion Primitives** *(lazy)* | 30 | Morphing Dialog, Border Trail, Transition Panel, Progressive Blur, Comet Card, Gooey Pill |
| **Social Brand Doodles** *(lazy)* | 24 | Large WhatsApp, Facebook, Instagram, LinkedIn, GitHub, X, YouTube, Discord, Figma, Gmail |
| **Hero & Story Doodles** *(lazy)* | 20 | Hire Me Arrow, Available Stamp, Cursive Signature, Dev Desk Scene, Taped Polaroid, Banner |
| **Portfolio Components** *(lazy)* | 20 | Copy Email Card, Social Dock, Case Card, Beam Timeline, Heatmap, CV Button, Command Bar |
| **Case-Study Storytelling** *(lazy)* | 6 | Problem/Solution Board, Screenshot Pinboard, Tech Arch Map, Role Impact Strip, Viewport Frame |
| **Productivity & Workflows** *(lazy)* | 7 | Mini Kanban, Shortcut Sheet, Inline Editable Title, Undo Snackbar, Upload Queue, Thread |
| **Auth & SaaS Conversion** *(lazy)* | 6 | Magic Link Form, Passkey Prompt, Quota Meter, Billing Switch, API Key Row, Team Role Row |
| **Creative Dev Tools** *(lazy)* | 6 | Bezier Curve Pad, Shadow Glow Builder, Gradient Stop Bar, SVG Path Scrubber, Motion Graph |
| **Illustrated Scene Doodles** *(lazy)* | 8 | 404 Astronaut, Empty Inbox, Search Empty, Coffee Break, Shipped Rocket, Offline Plug |
| **Mobile & Gestures** *(lazy)* | 6 | Snap Bottom Sheet, Swipe Archive Row, Pull Refresh Arc, FAB Speed Dial, Story Bar, Tabs |
| **Realtime & Collaboration** *(lazy)* | 10 | Live Cursor Trail, Huddle Voice Bar, Document Lock Banner, Invite Link Scopes, Conflict Merge Card |
| **Forms, Data & Filters** *(lazy)* | 10 | Query Condition Builder, CSV Column Mapper, Bulk Rename Input, Histogram Range Filter, Cron Picker |
| **Glass, Depth & Spatial UI** *(lazy)* | 10 | Gyro Perspective Badge, Layered Depth Stack, Glass Dock Pill, Isometric Device Plate, Brushed Alloy |
| **Video, Image & Creative FX** *(lazy)* | 10 | Filmstrip Trim Bar, Aspect Crop Switcher, LUT Preset Strip, Split Compare Curtain, Keyframe Track |
| **Travel, Location & Scheduling** *(lazy)* | 10 | Route Leg Connector, Timezone Overlap Bar, Gate Boarding Strip, Live ETA Beacon, Compass Bearing |
| **Auth, Security & Access** *(lazy)* | 10 | 2FA Recovery Codes, Active Session Row, Scoped API Key Row, Passkey Verify Card, SSO Provider Grid |
| **Finance, Billing & Checkout** *(lazy)* | 10 | Masked Card Input, Split Bill Equalizer, Currency Swap Control, Invoice Status Row, Tip Presets |
| **DevTools & Observability** *(lazy)* | 10 | Log Severity Filter, Endpoint Health Pill, Deploy Stage Rail, Trace Span Waterfall, Feature Flags |
| **Accessibility & Reading** *(lazy)* | 10 | Text Scale Stepper, WCAG Contrast Card, Focus Reading Ruler, Motion Intensity Switch, Focus Rings |
| **Docs, Notes & Knowledge** *(lazy)* | 10 | Table of Contents Spy, Slash Block Menu, Footnote Citation Chip, Package Manager Tabs, Backlinks |
| **Chat & Messaging** *(lazy)* | 10 | Typing Indicator Pill, Voice Note Player, Quoted Reply Card, Read Receipt Row, Quick Reaction Bar |
| **Calendar & Time Tools** *(lazy)* | 10 | Mini Week Strip, Time Slot Grid, Focus Timer Pill, Event RSVP Bar, Countdown Unit Tiles, World Clock |
| **Storefront & Product UI** *(lazy)* | 10 | Size Matrix Picker, Finish Swatch Row, Cart Quantity Control, Promo Code Toggle, Order Tracking Rail |
| **Analytics & Reporting** *(lazy)* | 10 | Period Compare KPI, Conversion Funnel, Cohort Retention Grid, Interactive Bar Spark, Quarterly Goal |
| **System Status & Modals** *(lazy)* | 10 | Offline Sync Banner, Mini Consent Strip, App Update Toast, Keybinding Capture Chip, Inline Confirm |
| **Total** | **1,590** | **74 categories · 0 color clones** |

</details>

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.5` (App Router, Turbopack), React `19.3` |
| Language | TypeScript `5.9` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| Styling | Tailwind CSS `4.3` + GPU-composited runtime CSS (`src/library/runtime.css`) |
| Typography | `Instrument Serif`, `Instrument Sans`, `JetBrains Mono` (via `next/font/google`) |
| State & Validation | Zustand `5.1`, Zod `4.6` |
| Icons | Lucide React |
| Graphics Engine | Framework-independent Canvas 2D (`src/engine/`) with Mulberry32 PRNG, fBM noise & typed buffers |
| Data Layer (Ready) | Drizzle ORM `0.45` + Neon PostgreSQL (`src/db/`, SQL migration in `drizzle/`) |

---

## Project Structure

```text
├── public/images/           # Brand & README visuals
├── drizzle/                 # Generated SQL migrations (Neon PostgreSQL)
├── src/
│   ├── app/                 # App Router pages, legal/docs routes, loader, SEO & /api/health
│   ├── components/          # Header, Footer, ThemeCustomizer, VexelLoader, ViewportStage, scroll primitives
│   ├── db/                  # Drizzle ORM client & schema
│   ├── engine/              # Pure Canvas 2D engine (15 algorithms, finish FX, scheduler, PNG/code export)
│   ├── features/
│   │   ├── library/         # Docs Workbench, sidebar, syntax highlighter, catalog & landing showcase
│   │   ├── presets/         # 36 curated background presets & 16 color palettes
│   │   └── studio/          # Canvas 2D BG Studio workspace, 4-tab inspector & export dialogs
│   ├── lib/                 # Env helpers, local draft persistence, clipboard utility, reduced-motion hook
│   ├── library/
│   │   ├── packs/           # 18 core packs (157 components)
│   │   ├── packs-ext/       # 12 extended app UI packs (500 components)
│   │   ├── packs-doodles/   # 8 hand-drawn SVG doodle packs (320 doodles)
│   │   ├── packs-next/      # 8 lazy-loaded Magic / React Bits / Animate UI packs (240)
│   │   ├── packs-extra/     # 4 lazy-loaded shader, AI, widget & motion packs (120)
│   │   ├── packs-portfolio/ # 3 lazy-loaded social doodle, hero doodle & portfolio packs (64)
│   │   ├── packs-suite/     # 6 lazy-loaded case-study, workflow, SaaS, studio, scene & mobile packs (39)
│   │   ├── packs-pro/       # 5 lazy-loaded collab, data-ops, spatial-3d, media-lab & maps-geo packs (50)
│   │   ├── packs-ux/        # 5 lazy-loaded security, fintech, observability, a11y & docs-ops packs (50)
│   │   ├── packs-craft/     # 5 lazy-loaded chat, calendar, storefront, analytics & system-states packs (50)
│   │   ├── catalog-meta.ts  # Server-safe combined metadata (1,590 entries)
│   │   ├── component-profiles.ts # Tailored per-component config & palette profiles
│   │   ├── codegen.ts       # Parameterized React TSX + CSS snippet generator
│   │   ├── registry.ts      # Preview registry with cached React.lazy loaders
│   │   └── runtime.css      # Composite-only keyframes & reduced-motion rules
│   ├── schemas/             # Zod schemas (15 artwork configs, Finish FX & env validation)
│   └── stores/              # Zustand stores (studio & theme)
├── AGENTS.md                # Repository engineering rules
├── CHANGELOG.md             # Release history
├── CONTRIBUTING.md          # Contribution guide
├── SECURITY.md              # Security posture & disclosure policy
└── package.json
```

<sub>Local Vitest unit/AST suites (`tests/` and `vitest.config.ts`) are kept local via `.gitignore` so the repository stays focused on app source and docs.</sub>

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev
```

Open **http://localhost:3000** (or pass `-- --port 3005` if port `3000` is occupied).

### Scripts

```bash
npm run typecheck    # next typegen && tsc --noEmit
npm run lint         # ESLint across repository
npm run build        # Production Next.js build
npm run start        # Start production server
npm run db:check     # Validate Drizzle schema config
```

### Environment Variables

No environment variables are required to run Vexel UI, browse all components, customize themes, or use the Canvas 2D BG Studio locally. If connecting optional database or auth services later, copy `.env.example` to `.env.local` and supply server-only credentials (never commit `.env.local`).

---

## Documentation & Policies

- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Changelog](CHANGELOG.md)
- [Development Rules](AGENTS.md)
- In-app routes: `/docs`, `/about`, `/changelog`, `/privacy`, `/terms`, `/cookies`, `/license`, `/security`

---

## License

Exported TSX/CSS snippets and generated Canvas 2D background artwork are free to use and modify in personal and commercial projects. See the in-app `/license` page for full details and open-source dependency attributions.
