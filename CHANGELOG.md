# Changelog

All notable changes to FLUX Studio will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- **Editorial Darkroom Landing Page & Smooth Scroll Engine**:
  - Added GPU-composited scroll progress rail (`src/components/scroll-progress-rail.tsx`) updating `transform: scaleX()` directly via passive scroll + `requestAnimationFrame` (zero React re-renders).
  - Added zero-dependency `ScrollReveal` primitive (`src/components/scroll-reveal.tsx`) with `rise`, `clip`, and `settle` transitions and automatic `prefers-reduced-motion` fallback.
  - Added dual-direction infinite live component reel (`src/features/library/landing-marquee-band.tsx`) pausing on hover and off-screen via `ViewportStage`.
  - Added interactive split workbench preview (`src/features/library/landing-workbench-preview.tsx`) with live component switcher, accent swatches, replay button, and copyable syntax-highlighted TSX.
  - Refined `LandingHero` (removed kicker/eyebrow, added passive GPU scroll parallax on the live Canvas 2D layer) and `LandingShowcase` (3-pillar hairline craft strip + filterable 30-category tabs).
- **Vexel UI Rebrand, Shared Footer, Legal & Documentation Suite**:
  - Rebranded user-facing UI, metadata, OpenGraph, header wordmark, BG Studio branding, codegen comments, and component demo copy from FLUX to **Vexel UI** (kept internal `localStorage` keys and engine/DB identifiers stable to preserve saved themes/drafts and contracts).
  - Added shared responsive footer (`src/components/site-footer.tsx`) and editorial legal/docs layout shell (`src/components/legal-page-shell.tsx`).
  - Added `/privacy`, `/terms`, `/cookies`, `/license`, `/security`, `/docs`, `/about`, and `/changelog`.
  - Added custom `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/loading.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts`.
  - Added `Docs` link to `SiteHeader` and wired `SiteFooter` into `/`, `/presets`, `/components`, `/components/[slug]`, and all legal/docs routes.
- **Animate-UI-Style Component Browser & Docs Workbench**:
  - Added fixed scrollable left docs sidebar (`src/features/library/components-sidebar.tsx`) with `React Docs | Grid` view toggle, `/` search shortcut, collapsible 30-category navigation rail, active left-border highlight, and mobile slide-over drawer.
  - Added stacked live preview & documentation view (`src/features/library/component-docs-view.tsx`) with `Copy page` split menu (Markdown docs, TSX, CSS, downloads, reset), `←`/`→` keyboard navigation, `React TSX | CSS Tokens | Props & API` format tabs, generous obsidian preview stage, floating `Replay`, `Configure`, and `Fullscreen` toolbar buttons, docked collapsible live Configurator (backdrop, `1×/1.25×/1.5×` zoom, swatches, sliders, easing, reset), and Props/Performance tables.
  - Added zero-dependency XSS-safe React syntax highlighter (`src/features/library/code-highlighter.tsx`) with line numbers, copy/download controls, and expand/collapse height toggle.
  - Added shared browser shell (`src/features/library/components-browser-shell.tsx`) connecting `/components` and `/components/[slug]`, plus updated `components-catalog.tsx` Grid mode links to stay inside `?view=grid`.
- **+500 Structurally Distinct UI Components (`656` Total Across `30` Categories)**:
  - Added 12 new categories (`sliders`, `pickers`, `charts`, `tables`, `code`, `media-players`, `commerce`, `editors`, `dashboards`, `onboarding`, `motion-fx`, `layout-shells`) in `src/library/types.ts` and `src/library/categories.ts`.
  - Added 12 client preview packs under `src/library/packs-ext/` (every single one of the 500 entries has its own unique React component — zero color clones and zero shared template fallthroughs) and pure server-safe metadata in `src/library/packs-ext-meta.ts`.
  - Extended `src/library/runtime.css` with composite-only keyframes (`fx-pendulum`, `fx-scan-y`, `fx-ecg-draw`, `fx-cube-spin`, `fx-star-drift`, `fx-cradle-l`, `fx-cradle-r`, `fx-skew-wave`, `fx-domino`, `fx-squash`, `fx-swivel`, `fx-blob-morph`, `fx-iris-pulse`, `fx-blinds-wipe`, `fx-chevron-chase`, `fx-helix-y`) and removed a duplicate `@keyframes fx-glitch-shift` definition.
  - Updated `src/library/catalog-meta.ts`, `src/library/registry.ts`, `src/features/library/landing-showcase.tsx`, `src/features/studio/landing-hero.tsx`, and `src/features/library/components-catalog.tsx` (`PAGE_SIZE = 36`).
  - Configured `src/app/components/[slug]/page.tsx` to statically pre-render the flagship 156 components with `dynamicParams = true` so builds remain fast while all 656 component playgrounds serve on demand.
  - Expanded `tests/unit/library.test.ts` to assert all 656 unique slugs and names across 30 categories, valid TSX/CSS codegen, zero `transition-all`, and zero `<button>` block-element nesting across all 30 packs.

### Changed
- Removed the 1,008 color-cloned archetype variants and replaced them with **48 genuinely distinct, hand-crafted interactive components** across the 6 added categories (`marquees`, `metrics`, `social`, `timelines`, `callouts`, `dividers`), bringing the library to **156 structurally unique components** across **18 categories** (zero duplicate color clones — color/speed/duration/radius customization lives inside each component's Playground and Theme Studio).
- Fixed 9 invalid HTML5 block-element-inside-`<button>` nesting warnings across `cards.tsx`, `media.tsx`, and `text.tsx` and added an automated AST guard test in `tests/unit/library.test.ts`.
- Refined FLUX UI presentation and browsing performance across all pages:
  - Added shared single-observer `ViewportStage` (`src/components/viewport-stage.tsx`) to lazily mount preview cards and pause off-screen infinite CSS keyframes (`[data-fx-paused="true"]`).
  - Upgraded the landing page (`/`) with a 6-item live interactive specimen shelf and a 12-category hairline visual grid displaying live miniature samples for every category.
  - Refined `/components` with a sticky compact search/filter bar (`/` focus shortcut), single-row horizontal category pills, trigger filter dropdown, dot-mat preview stages, memoized cards, and clipboard fallback handling.
  - Upgraded `/components/[slug]` with a stage backdrop switcher (`Obsidian`, `Dot Mat`, `Slate`, `Paper`), sticky configurator rail, live CSS token readout, clipboard fallback/error handling, and live mini previews on related cards.
  - Refined `SiteHeader` with scroll-aware translucent bar backing, improved `ElasticHandle` `onPointerCancel` snapback, tightened `/presets` header hierarchy, and made `codegen.ts` emit semantic `<div>` vs `<button>` elements per category.
- Optimized rendering and load performance across the engine and UI:
  - Flattened gradient noise vectors (`Float32Array`) in `src/engine/prng.ts`.
  - Eliminated per-frame heap allocations across `flow-field.ts` (intrusive typed bucket lists + cached DPR scale), `particles.ts` (zero-GC spatial hash grid, bounded cell coordinates, squared-distance link tiering, pre-allocated edge/color buffers), and `waves.ts` (single-pass vertex buffer cutting wave math/noise calls in half, removed `save()`/`restore()` loop calls).
  - Added optional `updateConfig()` and `accumulatesTrails` contract hints so live slider/palette tweaks morph smoothly in place without restarting trails, and stateless `waves` warmup/exports call `render()` once instead of throwing away intermediate draws.
  - Added automatic `visibilitychange` pause/resume to `RenderingScheduler` and generated code snippets, plus `IntersectionObserver` pausing for the landing hero canvas.
  - Deferred `CanvasPreview` thumbnails via `IntersectionObserver` + `requestIdleCallback` at optimized 440×330 resolution, and lazy-loaded `ExportDialog` and `CodeDialog` (`next/dynamic`) to keep `/studio` initial JS lighter.

### Added
- **1,008 Additional Ecosystem-Inspired Components (1,116 Total Across 18 Categories) & Live Theme Studio**:
  - Added 6 new categories (`marquees`, `metrics`, `social`, `timelines`, `callouts`, `dividers`) and 18 lightweight GPU-composited archetype renderers (`src/library/archetypes/core-a.tsx`, `src/library/archetypes/core-b.tsx`) powering **1,008** unique named variants (`src/library/extended-meta.ts`) inspired by Magic UI, Aceternity UI, React Bits, Motion Primitives, Origin UI, Cult UI, Tremor, Linear, and Raycast.
  - Added progressive catalog pagination (`36` cards per batch + `Load more`) and style-family filter dropdown on `/components`; kept `next build` fast via `CORE_COMPONENT_META` static generation + `dynamicParams = true`.
  - Added global **Theme Studio** drawer (`src/stores/theme-store.ts`, `src/components/theme-customizer.tsx`, `src/components/theme-provider.tsx`) accessible from the header on every page with 8 presets (dark & light), custom color pickers, radius scale, motion speed scale (including `0×` instant pause), heading font switcher, and copyable `:root` CSS variables.
  - Added `tests/unit/theme.test.ts` and expanded `tests/unit/library.test.ts` to assert all `1,116` unique slugs across `18` categories.
- **FLUX UI 108-Component Animated Micro-Interaction Library (`src/library/`)**:
  - 12 modular category packs (`buttons`, `toggles`, `inputs`, `cards`, `navigation`, `feedback`, `badges`, `text`, `overlays`, `cursors`, `media`, `backgrounds`) totaling **108 interactive components**.
  - Composite-only GPU animation runtime (`src/library/runtime.css`) with zero `transition: all`, direct ref transforms on pointer-tracked components, `@media (hover: hover) and (pointer: fine)` gating, and `prefers-reduced-motion` support.
  - Searchable, filterable catalog (`/components`) with `content-visibility: auto` virtualization and inline quick **Copy TSX**.
  - Statically generated interactive Playground & Configurator (`/components/[slug]`) with live parameter sliders, color swatches, easing selector, reset button, and copy/download zero-dependency TSX + CSS snippets.
  - Updated landing page (`/`) and navigation header while preserving the Canvas 2D BG Studio (`/studio` and `/presets`).
  - Added registry/codegen/CSS discipline unit tests (`tests/unit/library.test.ts`).
- Phase 1–3 working client-side generative studio (user authentication temporarily deferred as requested):
  - Editorial darkroom design system using `Instrument Serif`, `Instrument Sans`, and `JetBrains Mono` with precision CSS tokens and `prefers-reduced-motion` support.
  - Framework-independent Canvas 2D rendering engine (`src/engine/`) with deterministic Mulberry32 PRNG, seeded 2D fBM noise, `Flow Field`, `Particle System` (spatial hash grid filaments), `Wave Generator`, `RenderingScheduler`, and custom-resolution offscreen PNG + JSON export.
  - Strict Zod discriminated-union `ArtworkConfig` schema (`src/schemas/artwork-config.ts`) enforcing bounds, color formats, prototype-pollution checks, and 128 KB import limits.
  - Curated 9-plate preset catalog (`src/features/presets/catalog.ts`), Zustand studio store with undo/redo history (`src/stores/studio-store.ts`), and local browser draft persistence (`src/lib/local-drafts.ts`).
  - Live interactive Landing page (`/`), filterable Preset Library (`/presets`), and full Creative Studio editor (`/studio`) with responsive drawers, keyboard shortcuts, drag-and-drop JSON import, and zero-dependency background code export (`React / Next.js`, `Vanilla JS`, `HTML Embed` via `src/engine/codegen.ts`).
- Phase 0 foundation and architecture documentation (`AGENTS.md`, `docs/01` through `docs/12`).
- Governance files (`README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `.env.example`).
- Next.js App Router, TypeScript strict mode, Tailwind CSS v4, ESLint, and Vitest baseline configuration.
- Drizzle ORM schema and Neon PostgreSQL integration (`src/db/schema.ts`, `src/db/index.ts`, `drizzle.config.ts`) covering all 8 application tables without applying production migrations.
- Repository directory scaffold matching the approved architecture (rendering engine and OpenAuth implementation deferred until foundation review).
