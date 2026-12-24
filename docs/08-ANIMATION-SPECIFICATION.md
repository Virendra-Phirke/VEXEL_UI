# 08 — Animation Specification

**Libraries:** Motion for React (`motion`), GSAP (`gsap` + `ScrollTrigger`), Lenis (optional, scoped)  
**Status:** Specification complete (applied in Phase 1 & Phase 7)

## 1. Library Ownership Matrix

Do **not** use multiple animation libraries on the same DOM property or interaction.

| Library | Approved Use | Forbidden Use |
| --- | --- | --- |
| **CSS transitions** | Hover, focus, active rings, subtle opacity/border shifts | Complex multi-step choreography |
| **Motion for React** | Local component mount/unmount, sidebar drawers, popovers, modal transitions, layout microinteractions | Driving Canvas 2D frame loops or complex scroll-scrubbed timelines |
| **GSAP + ScrollTrigger** | Coordinated hero reveals and landing-page scroll choreography (`gsap.context()` cleanup required) | Animating every UI control in the Studio editor |
| **Lenis** | Optional smooth scroll on editorial marketing pages (`/`, `/gallery`) **only if** it improves feel without scroll hijacking | Inside the Studio editor (`/studio`), modals, tables, or scrollable sidebars |
| **Canvas Scheduler** | Real-time procedural artwork rendering (`requestAnimationFrame`) | React state updates |

## 2. Motion Principles

1. **Purposeful, calm, instrument-like:** Crisp easing (`cubic-bezier(0.22, 1, 0.36, 1)`), short UI durations (`120–240ms`), zero bouncy gimmicks.
2. **Composite-only properties:** Animate `transform` and `opacity` (and occasionally `clip-path`). Avoid animating `width`, `height`, `top`, `left`, or large `box-shadow` blurs.
3. **Never compete with the canvas:** When the Studio canvas is actively rendering, keep surrounding UI motion minimal so frames stay smooth.
4. **No scroll locking:** Avoid trapping users in scroll-jacked sections or blocking native trackpad/wheel physics.

## 3. Reduced Motion (`prefers-reduced-motion`)

- Wrap the app in `<MotionConfig reducedMotion="user">` when Motion is added in Phase 1.
- Gate GSAP timelines with `gsap.matchMedia()` so `(prefers-reduced-motion: reduce)` skips parallax/transforms and settles content immediately at opacity 1.
- Inside the Studio canvas engine, respect reduced motion on initial load (e.g., offer clear Play/Pause and static initial render option when `prefers-reduced-motion: reduce` is active—never force disorienting flashing/strobing visuals).

## 4. Lifecycle & Cleanup

- Every GSAP timeline / ScrollTrigger must be created inside `useEffect` using `gsap.context(() => { ... }, containerRef)` and reverted on unmount (`ctx.revert()`).
- Destroy Lenis instances on route unmount and respect `prefers-reduced-motion`.
- Avoid `will-change` globally; apply temporarily only to verified janky layers.
- Ensure touch devices do not get sticky hover animations (`@media (hover: hover)`).
