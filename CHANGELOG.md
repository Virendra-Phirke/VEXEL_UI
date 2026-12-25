# Changelog

All notable changes to **Vexel UI** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed
- **Full-Bleed Background Stage Presentation, Grouping & Persistent Sidebar Scroll**:
  - Rendered all `backgrounds` and `magic-surfaces` components edge-to-edge inside the preview stage (`data-fx-stage-mode="fill"`, zero border/padding/radius) in both Docs Workbench (`component-docs-view.tsx`) and Grid View (`components-catalog.tsx`), keeping `live-canvas-portal` framed as a compact studio link card, and enlarged `SubtleAuroraSurface` glow for full-box coverage.
  - Grouped sidebar navigation in `components-sidebar.tsx` under clear section headers (**Backgrounds & Patterns**, **UI Primitives**, **Extended App UI**, **Magic & Kinetic FX**, **Hand-Drawn Doodles**).
  - Persisted sidebar expanded groups, search query, and exact `scrollTop` across route changes via module-level state + `useLayoutEffect` restoration so clicking deep items never collapses groups or jumps back to the top.
- **Light/Dark Contrast & Theme Audit Fixes**:
  - Fixed invisible ivory-on-ivory text on `ArrowSlideButton` (and ~60 accent-filled pills/buttons/tabs/checkboxes/seats across 22 packs) in Light Mode by switching `bg-foreground text-stage` where appropriate and adding a WCAG luminance helper `contrastInk(hex)` in `src/library/packs/shared.tsx`.
  - Fixed hardcoded `#f2f0ec`, `#23232b`, `#26262f`, `#3f3f4a`, `#11131a`, `to-black`, `text-white`, and `rgba(242,240,236,...)` traps across `buttons`, `navigation`, `text`, `feedback`, `overlays`, `toggles`, `media-players`, `layout-shells`, `motion-fx`, `charts`, `tables`, `studio-canvas-stage`, `code-dialog`, `export-dialog`, and `catalog-meta.ts` defaults.
  - Deduplicated field definitions in `src/library/packs/shared.tsx` by re-exporting from `src/library/field-defs.ts` (Ponytail cleanup).
  - Improved active accent swatch rings (`ring-2 ring-signal/50`) and stage footer readout contrast (`opacity-75`).
  - Added automated contrast & dark-only trap regression test in `tests/unit/library.test.ts`.

### Changed
- **Faster, Cleaner Editorial Landing Page**:
  - Removed `registry.ts` and `catalog-meta.ts` client imports from `/` by passing server-computed counts from `src/app/page.tsx` and replacing marquee/preview specimens with ultra-light standalone interactive previews (`landing-marquee-band.tsx`, `landing-workbench-preview.tsx`).
  - Reduced hero Canvas 2D particle load on narrow mobile screens (`28` vs `44`), removed unnecessary buttons (keeping focused `Browse Components` CTAs + 3 preview tabs + clean studio cards), switched marquee labels to composite-only `opacity` transitions, and added smooth `grid-template-rows` FAQ accordion transitions.
- **Full-Width Responsive Workbench, Independent Sidebar Scroll & Larger Sidebar Typography**:
  - Removed narrow `max-w-[920px]` / `max-w-[1480px]` gutters across `component-docs-view.tsx`, `components-browser-shell.tsx`, and `site-header.tsx` (`fluid` prop), switched configurator grid to `1→2→3→4` responsive columns, and tuned mobile preview stage padding (`p-6 sm:p-10 lg:p-12`).
  - Locked the desktop shell to `lg:h-screen lg:overflow-hidden` and moved `<SiteFooter />` inside the scrollable right `<main>` pane so the left sidebar never scrolls or shifts with the right pane (while resetting only the right pane's `scrollTop` on navigation).
  - Enlarged sidebar width (`292px` / `xl:312px`) and typography (section headers `11px`, category rows `13.5px`, item links `13.5px`, counts `11.5–12px`, search input `13px`, mode tabs `12.5px`).
- **Live Site-Wide Interactive Theme & System Controls**:
  - Wired `ThemeToggle` (`theme-toggle-morph`), `ThemeRippleBtn` (`rb-theme-ripple-btn`), `RadioCardGroup` (`anim-radio-cards`), `ThemeTonePicker` (`theme-tone-picker`), `SwatchMatrixPicker` (`swatch-matrix-picker`), `ShadeRampPicker` (`shade-ramp-picker`), `FontPairingPicker` (`font-pairing-picker`), `RadiusMorphSlider` (`radius-morph-slider`), and `ContrastRatioBar` (`contrast-ratio-bar`) directly to `useThemeStore` so interacting with them updates the live Vexel UI site (mode, preset, accent, heading font, corner radius, and high contrast) in real time and persists to `flux-ui:theme:v1`.
  - Replaced `ring-white`/`text-black` in `SwatchMatrixPicker` and `ShadeRampPicker` with theme-adaptive `ring-foreground`/`contrastInk(hex)`.
- **Larger Preview Stage & Inline Code Language Tabs** (`src/features/library/component-docs-view.tsx`):
  - Enlarged default preview zoom (`1.75×` for compact/card/doodle components, `1.5×` for wide strips), expanded `ZOOM_STEPS` to `[1, 1.25, 1.5, 1.75, 2]`, and raised preview stage height to `min-h-[420px]`.
  - Moved **React TSX / CSS / Props** tabs directly into the code panel header bar alongside the filename, line count, line-number toggle, download, and copy buttons instead of floating above the preview stage.

### Added
- **39 Product, Workflow, SaaS, Dev Tools, Scene Doodles & Mobile Suite Components (1,439 Total Across 59 Categories)**:
  - Added 6 lazy-loaded packs in `src/library/packs-suite/`: **Case-Study Storytelling** (`case-study-ui`, 6), **Productivity & Workflows** (`workflow-ui`, 7), **Auth & SaaS Conversion** (`saas-ui`, 6), **Creative Dev Tools** (`studio-ui`, 6), **Illustrated Scene Doodles** (`doodle-scenes`, 8 wide SVGs), and **Mobile & Gestures** (`mobile-ui`, 6).
  - Upgraded `SnapBottomSheet`, `StoryProgressBar`, and `UndoSnackbar` to composite-only `transform` transitions, wired `PACKS_SUITE_META` and lazy `React.lazy` loaders in `src/library/registry.ts`, grouped them in `components-sidebar.tsx`, and expanded `tests/unit/library.test.ts` to verify `1,439/1,439` unique signatures and `463/463` lazy exports.
- **64 Portfolio & Social Doodle Components + Live Doodle Size Slider (1,400 Total Across 53 Categories)**:
  - Added 3 lazy-loaded packs in `src/library/packs-portfolio/`: **Social Brand Doodles** (`doodle-social`, 24 large WhatsApp/Facebook/Instagram/GitHub/LinkedIn/etc. SVGs), **Hero & Story Doodles** (`doodle-hero`, 20 oversized centerpiece sketches), and **Portfolio Components** (`portfolio-blocks`, 20 drop-in personal site widgets).
  - Enlarged all 320 existing doodles (`132px` squares / `280px` wide dividers) in `doodle-shared.tsx`, added a live **Doodle Size (`48px–300px`)** slider in `component-profiles.ts`, grouped them under **Portfolio & Social** in the sidebar, and verified `1,400/1,400` unique signatures and `424/424` lazy exports in `tests/unit/library.test.ts`.
- **120 Lazy-Loaded Aceternity, Kokonut, Cult UI & Motion Primitives Components (1,336 Total Across 50 Categories)**:
  - Added 4 new code-split categories in `src/library/packs-extra/`: **Atmospheric Shaders** (`shader-bgs`, 30 full-bleed animated backgrounds), **AI & Agent UI** (`ai-ui`, 30), **Halo & App Widgets** (`halo-widgets`, 30), and **Motion Primitives** (`motion-blocks`, 30).
  - Placed `shader-bgs` under **Backgrounds & Patterns** in the sidebar with full-bleed `data-fx-stage-mode="fill"` presentation across Docs Workbench and Grid View.
  - Added `src/library/packs-extra-meta.ts`, lazy `React.lazy` loaders in `src/library/registry.ts`, composite `vx-extra-*` keyframes in `src/library/runtime.css`, profile rules in `src/library/component-profiles.ts`, and updated `tests/unit/library.test.ts` to verify all `1,336/1,336` unique signatures and `360/360` lazy exports.
- **240 Lazy-Loaded Magic UI, React Bits & Animate UI Inspired Components (1,216 Total Across 46 Categories)**:
  - Added 8 new code-split categories (`magic-text`, `magic-surfaces`, `magic-cards`, `magic-mockups`, `animate-primitives`, `animate-numbers`, `reactbits-motion`, `reactbits-media`) with 30 distinct modified components each in `src/library/packs-next/`.
  - Wired per-category `React.lazy` dynamic imports with promise caching and `<Suspense>` fallbacks inside `src/library/registry.ts` so the initial `/components` bundle avoids downloading packs until viewed.
  - Added composite-only `vx-next-*` keyframes in `src/library/runtime.css`, pure metadata in `src/library/packs-next-meta.ts`, distinct theme/config profiles in `src/library/component-profiles.ts`, and expanded `tests/unit/library.test.ts` to assert `1,216/1,216` unique default signatures and full AST/`transition-all`/contrast/lazy-export integrity across all 46 packs.
- **320 Unique Hand-Drawn SVG Doodle Components (976 Total Across 38 Categories)**:
  - Added 8 new doodle categories (`doodle-arrows`, `doodle-shapes`, `doodle-annotations`, `doodle-icons`, `doodle-nature`, `doodle-expressions`, `doodle-tech`, `doodle-dividers`) with **40 bespoke SVG artworks each** (320 zero-clone doodles) in `src/library/packs-doodles/`.
  - Created `src/library/packs-doodles/doodle-shared.tsx` with theme-adaptive strokes, click-to-redraw stroke animation, and live controls (`strokeWidth`, `strokeStyle`, `fillMode`, `doodleMotion`, `rotation`, `flipX`, `secondaryColor`, `glowStrength`, `speed`, `showLabel`, `caption`, `paused`).
  - Added composite-only `vx-doodle-*` keyframes (`wiggle`, `float`, `bounce`, `pulse`, `spin`, `tilt`, `draw`) in `src/library/runtime.css` with `prefers-reduced-motion` and off-screen pause support.
  - Added server-safe `src/library/doodles-meta.ts`, per-doodle profile rules in `src/library/component-profiles.ts`, and registered all 8 packs in `src/library/registry.ts`.
  - Expanded `tests/unit/library.test.ts` to assert `976/976` unique config signatures, `320/320` unique doodle SVG artwork bodies, and full AST/`transition-all`/contrast guards across `packs-doodles/`.
- **Tailored Per-Component Theme & Config Profiles Across All 656 Components**:
  - Created `src/library/component-profiles.ts` assigning every component (`0..655`) unique semantic accent colors (30+ curated dark/light-safe palette tones), independently mixed timing, easing, radius, and domain-specific controls across all 30 categories (`sliders`, `pickers`, `charts`, `tables`, `code`, `media-players`, `commerce`, `editors`, `dashboards`, `onboarding`, `motion-fx`, `layout-shells`, plus all 18 core categories).
  - Replaced boilerplate `{ duration: 220, easing: "ease-out", radius: 8 }` defaults on all 500 extended components without overwriting hand-tuned core defaults; fixed `text` `fontWeight` options (`500`), restricted `radius: 999` to pill/circular items, kept default `opacity: 1` and `blurAmount: 0`, and combined `glow` + `blur` filters in `src/app/globals.css`.
  - Wired live preview bindings in `component-docs-view.tsx` (scoping box-level overrides to user edits so bare/circular previews stay clean on load), added `Reset` screen-reader announcements, emitted extra CSS tokens (`--fx-secondary`, `filter`, `font-family`, `animation-direction`, `animation-iteration-count`) in `src/library/codegen.ts`, and removed unused `buildFullControls` from `src/library/field-defs.ts`.
  - Expanded `tests/unit/library.test.ts` to loop through all 656 components asserting `>= 10` controls each, strict typed defaults (`select` option membership, finite `range`, boolean type), `>= 30` distinct accents, and `656/656` unique default config signatures.
- **Accessibility (WCAG 2.2 AA) Upgrades**:
  - Added keyboard skip-to-main-content link (`.vx-skip-link`) in `src/app/layout.tsx` and `#main-content` landmarks across `/`, `/presets`, `/components`, `/components/[slug]`, `/not-found`, and all legal/docs pages.
  - Added focus trapping, `Escape` dismissal, and focus restoration in `ThemeCustomizer` (`src/components/theme-customizer.tsx`) and the mobile sidebar drawer (`src/features/library/components-browser-shell.tsx`).
  - Added live **Accessibility** controls inside Theme Studio (**High Contrast** AAA borders/muted ink, **Reduce Motion** toggle, **Comfortable Text** scale & line/word spacing) persisted via `theme-store.ts` and styled in `src/app/globals.css`.
  - Added `@media (forced-colors: active)` support for Windows High Contrast mode, `aria-current="page"` on active header nav links, `aria-pressed` on the Light/Dark toggle, `aria-controls`/`role="region"` wiring on FAQ and sidebar accordions, and polite `aria-live` status announcements in `ComponentDocsView`.
- **Full Light & Dark Theme Compatibility + Complete Per-Component Configurability**:
  - Added 3 curated Light Mode presets (`Alabaster Studio`, `Porcelain Rose`, `Sage Linen`) alongside `Archival Paper` (11 total presets: 7 dark, 4 light) in `src/stores/theme-store.ts`.
  - Added 1-click Sun/Moon Light/Dark theme switcher right inside `SiteHeader` and theme-adaptive syntax-highlighting tokens (`--code-bg`, `--code-kw`, `--code-str`, `--code-type`, `--code-var`, `--code-num`, `--danger`, `--success`) in `src/app/globals.css` and `code-highlighter.tsx`.
  - Made `LandingHero` Canvas 2D palette & vignette adapt live to Light vs Dark themes, and replaced hardcoded dark-only classes across `component-docs-view.tsx`, `landing-workbench-preview.tsx`, `theme-customizer.tsx`, and 16 component packs under `src/library/`.
  - Expanded per-component config controls via `buildFullControls()` (`src/library/field-defs.ts`) so all 656 components expose category-tailored controls (`accent`, `surface`, `ink`, `duration`, `easing`, `radius`, `scale`, `opacity`, plus `borderWidth`, `speed`/`paused`, and `disabled`) wired live via `.vx-config-scope` and emitted in `codegen.ts`.
- **Editorial Landing Page Content & Smooth Scrolling**:
  - Added full-bleed Canvas 2D hero with passive GPU scroll parallax and focused **Browse Components** CTA.
  - Added 2px composite-only scroll progress rail (`src/components/scroll-progress-rail.tsx`) and zero-dependency `ScrollReveal` primitive (`src/components/scroll-reveal.tsx`).
  - Added dual-direction edge-faded live component reel (`src/features/library/landing-marquee-band.tsx`) pausing on hover and off-screen via `ViewportStage`.
  - Added interactive darkroom specimen stage (`src/features/library/landing-workbench-preview.tsx`) and editorial sections (`src/features/library/landing-sections.tsx`): metrics strip, 3-step workflow, 3-studio overview cards, and accessible FAQ accordion.
- **Professional README & Generated Visuals**:
  - Replaced `README.md` with full **Vexel UI** documentation, badges, 30-category breakdown table, architecture tree, and product visuals (`public/images/vexel-hero-banner.jpg`, `public/images/vexel-workbench-preview.jpg`).
- **Vexel UI Legal, Docs & SEO Suite**:
  - Added shared footer (`src/components/site-footer.tsx`) and editorial shell (`src/components/legal-page-shell.tsx`).
  - Added `/privacy`, `/terms`, `/cookies`, `/license`, `/security`, `/docs`, `/about`, and `/changelog`.
  - Added custom `not-found.tsx`, `error.tsx`, `loading.tsx`, `sitemap.ts`, and `robots.ts`.
- **Animate-UI-Style Docs Workbench**:
  - Added persistent left docs sidebar (`src/features/library/components-sidebar.tsx`), XSS-safe syntax highlighter (`src/features/library/code-highlighter.tsx`), and live preview/config view (`src/features/library/component-docs-view.tsx`) with `Copy page` split menu, `←`/`→` navigation, replay, fullscreen, docked live Configurator, and props/motion tables.
- **656 Structurally Distinct Components Across 30 Categories**:
  - Core library (`src/library/packs/`): **156** unique components across **18** categories (zero color clones).
  - Extended packs (`src/library/packs-ext/`): **500** unique components across **12** additional categories (`sliders`, `pickers`, `charts`, `tables`, `code`, `media-players`, `commerce`, `editors`, `dashboards`, `onboarding`, `motion-fx`, `layout-shells`).
  - Added AST guard tests enforcing unique slugs/names, valid TSX/CSS codegen, zero `transition-all`, and zero invalid block elements nested inside `<button>`.
- **Global Theme Studio**:
  - Added `src/stores/theme-store.ts` and `src/components/theme-customizer.tsx` with 8 dark/light presets, custom tokens, radius/speed scales, heading font switch, and copyable `:root` CSS.
- **Canvas 2D BG Studio**:
  - Built framework-independent deterministic engine (`src/engine/`) with `Flow Field`, `Particle System`, and `Wave Generator`, zero-allocation typed buffers, PNG/JSON export, local drafts, and standalone React / Vanilla JS / HTML code export.

### Changed
- Rebranded all user-facing UI, metadata, OpenGraph, header wordmark, codegen headers, demo copy, `package.json`, `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `AGENTS.md`, and `CHANGELOG.md` to **Vexel UI**. (Kept existing `localStorage` keys stable so saved themes and drafts persist.)

### Removed
- Removed obsolete planning documents (`docs/01`–`docs/12`), unused `auth-server/` placeholder scaffold, redundant `.gitkeep` files, and unreferenced legacy components (`src/features/library/component-playground.tsx`, `src/features/library/landing-showcase.tsx`).
