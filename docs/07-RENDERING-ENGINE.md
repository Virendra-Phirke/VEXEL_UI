# 07 — Generative Rendering Engine

**Status:** Specification complete — **implementation deferred until Phase 2** (after foundation review)  
**Location:** `src/engine/` (strictly zero React, Next.js, or database dependencies)

## 1. Pipeline Architecture

```text
ArtworkConfig (untrusted input)
  -> Zod Validation (per-algorithm schema + safety limits)
  -> Algorithm Registry (closed allowlist lookup)
  -> Rendering Scheduler (rAF loop, delta-time clamp, pause/resume)
  -> Renderer (Canvas 2D initial; OffscreenCanvas/Worker Phase 7; WebGL optional)
  -> Canvas Output / Isolated Export Pipeline
```

## 2. Algorithm Contract

```ts
export interface GenerativeAlgorithm {
  readonly accumulatesTrails?: boolean;
  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void;
  updateConfig?(config: ArtworkConfig): boolean;
  update(deltaTime: number): void;
  render(): void;
  resize(width: number, height: number): void;
  dispose(): void;
}
```

> **Note for Phase 7 Worker Migration:** When introducing `OffscreenCanvas`, extend or adapt the initialization context to accept `HTMLCanvasElement | OffscreenCanvas` (or a `CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D` adapter) while keeping the core algorithm math pure and headless. Do not change this contract silently—document the v2 update here first.

## 3. Algorithms

| Identifier | Phase | Description |
| --- | --- | --- |
| `flow-field` | MVP (Phase 2) | Seeded Perlin/Simplex/value-noise vector field guiding particle trails with configurable scale, noise strength, and palette sampling. |
| `particles` | MVP (Phase 2) | Deterministic particle system with attraction/repulsion, velocity damping, wrapping/bouncing, and additive/alpha blending modes. |
| `waves` | MVP (Phase 2) | Layered harmonic wave synthesis with amplitude, frequency, phase modulation, stroke/fill modes, and palette gradients. |
| `geometry` | Post-MVP | Procedural tessellations, recursive grids, and radial/Voronoi-like geometric patterns. |

No user-provided JavaScript is ever evaluated. Algorithms are addressed strictly by closed string literal identifiers.

## 4. Versioned `ArtworkConfig` Contract

```ts
export type ArtworkConfigV1 = {
  version: 1;
  algorithm: "flow-field" | "particles" | "waves" | "geometry";
  seed: number;
  canvas: {
    width: number;
    height: number;
    background: string;
  };
  parameters: {
    particleCount: number;
    speed: number;
    scale: number;
    noiseStrength: number;
  };
  palette: string[];
};
```

In Phase 2, `src/schemas/artwork-config.ts` will define:
- Shared base fields (`version: z.literal(1)`, integer bounded `seed`, valid hex/CSS colors for `background` and `palette`).
- A **discriminated union** (`z.discriminatedUnion("algorithm", [...])`) with separate Zod schemas per algorithm so future algorithm-specific parameters validate strictly without weakening type safety.
- Hard security & DoS ceilings (exact numbers confirmed in Phase 2, e.g., max width/height `4096` live / `8192` export, max `particleCount` `50_000`, palette length `1–16`, JSON import byte limit `<= 128 KB`).
- Schema migrations helper if `version: 2` is ever introduced later.

## 5. Engine Engineering Requirements

- **Determinism:** Seeded PRNG (e.g., Mulberry32 or SFC32) initialized solely from `config.seed`; never call `Math.random()` inside algorithms.
- **Delta-time clamping:** Clamp `deltaTime` (e.g., `<= 0.05s`) so background tab switches do not explode simulations.
- **Device Pixel Ratio (DPR):** Scale internal canvas backing store by `Math.min(window.devicePixelRatio || 1, 2)` for crisp rendering without excessive GPU memory use on 3× displays.
- **Lifecycle cleanup:** `dispose()` must cancel `requestAnimationFrame`, detach resize observers, release typed arrays/buffers, and terminate any owned Web Workers.
- **No React frame loops:** The scheduler runs entirely outside React; expose lightweight throttled telemetry callbacks (e.g., FPS updated at ~2 Hz, never 60 Hz `setState`).
- **Performance monitoring:** Track frame duration rolling average and expose `getMetrics()`.

## 6. Export Pipeline

- Instantiate a **dedicated offscreen canvas** at the requested export dimensions (`width × height`) independent of the live viewport size.
- Seed identically and advance a deterministic step count (or current playback timestamp) so exports match the preview reproducibly.
- **MVP formats:** PNG (`toBlob` / download) and validated JSON configuration.
- **Post-MVP formats:** Sanitized SVG, WebP, GIF, MP4.
- **Filename sanitization:** Strip path separators, control characters, and reserved OS characters; append `.png` / `.json`.
- Always revoke generated `ObjectURL` handles after download to prevent memory leaks.
