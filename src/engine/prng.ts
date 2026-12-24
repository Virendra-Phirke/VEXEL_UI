/**
 * Deterministic Mulberry32 PRNG.
 * Produces identical sequences for identical 32-bit integer seeds.
 */
export function createPrng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const INV_SQRT2 = 0.70710678;
const GRAD_X = new Float32Array([1, -1, 0, 0, INV_SQRT2, -INV_SQRT2, INV_SQRT2, -INV_SQRT2]);
const GRAD_Y = new Float32Array([0, 0, 1, -1, INV_SQRT2, INV_SQRT2, -INV_SQRT2, -INV_SQRT2]);

/**
 * Deterministic 2D gradient noise (Perlin-style) backed by a seeded
 * permutation table and flat typed gradient arrays for low-overhead sampling.
 */
export class SeededNoise2D {
  private readonly perm: Uint8Array;

  constructor(seed: number) {
    const rand = createPrng(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = p[i]!;
      p[i] = p[j]!;
      p[j] = tmp;
    }
    this.perm = new Uint8Array(512);
    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255]!;
    }
  }

  sample(x: number, y: number): number {
    const fx = Math.floor(x);
    const fy = Math.floor(y);
    const xi = fx & 255;
    const yi = fy & 255;
    const xf = x - fx;
    const yf = y - fy;
    const u = fade(xf);
    const v = fade(yf);
    const perm = this.perm;

    const p0 = perm[xi]! + yi;
    const p1 = perm[xi + 1]! + yi;
    const aa = perm[p0]! & 7;
    const ab = perm[p0 + 1]! & 7;
    const ba = perm[p1]! & 7;
    const bb = perm[p1 + 1]! & 7;

    const x1 = lerp(
      GRAD_X[aa]! * xf + GRAD_Y[aa]! * yf,
      GRAD_X[ba]! * (xf - 1) + GRAD_Y[ba]! * yf,
      u,
    );
    const x2 = lerp(
      GRAD_X[ab]! * xf + GRAD_Y[ab]! * (yf - 1),
      GRAD_X[bb]! * (xf - 1) + GRAD_Y[bb]! * (yf - 1),
      u,
    );

    return lerp(x1, x2, v);
  }

  fbm(x: number, y: number, octaves = 3): number {
    let value = 0;
    let amplitude = 0.5;
    let frequency = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      value += this.sample(x * frequency, y * frequency) * amplitude;
      norm += amplitude;
      amplitude *= 0.5;
      frequency *= 2.02;
    }
    return value / norm;
  }
}
