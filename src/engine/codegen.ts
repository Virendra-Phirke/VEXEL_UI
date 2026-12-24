import {
  artworkConfigSchema,
  type ArtworkConfig,
  type FlowFieldConfig,
  type ParticlesConfig,
  type WavesConfig,
} from "@/schemas/artwork-config";

export type CodeFormat = "react" | "vanilla" | "html";
export type BackgroundPlacement = "fixed" | "container";

export interface GenerateCodeOptions {
  format: CodeFormat;
  placement?: BackgroundPlacement;
  componentName?: string;
}

export interface GeneratedCodeResult {
  code: string;
  filename: string;
  mimeType: string;
  lineCount: number;
  bytes: number;
}

function safeIdentifier(raw: string | undefined): string {
  const cleaned = (raw ?? "FluxBackground")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  if (!cleaned || /^[0-9]/.test(cleaned)) return "FluxBackground";
  return cleaned.slice(0, 48);
}

function serializeConfigLiteral(config: ArtworkConfig): string {
  // Always escape "<" so embedded JSON can never break out of an HTML <script> tag.
  return JSON.stringify(config, null, 2).replace(/</g, "\\u003c");
}

function buildCoreRuntime(config: ArtworkConfig): string {
  const warmup =
    config.algorithm === "flow-field"
      ? 55
      : config.algorithm === "particles"
        ? 36
        : 14;

  const sharedHelpers = `function createPrng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoise2D(seed) {
  const grads = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [0.70710678, 0.70710678], [-0.70710678, 0.70710678],
    [0.70710678, -0.70710678], [-0.70710678, -0.70710678],
  ];
  const rand = createPrng(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const sample = (x, y) => {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf);
    const v = fade(yf);
    const gAA = grads[perm[perm[xi] + yi] & 7];
    const gAB = grads[perm[perm[xi] + yi + 1] & 7];
    const gBA = grads[perm[perm[xi + 1] + yi] & 7];
    const gBB = grads[perm[perm[xi + 1] + yi + 1] & 7];
    const x1 = lerp(gAA[0] * xf + gAA[1] * yf, gBA[0] * (xf - 1) + gBA[1] * yf, u);
    const x2 = lerp(gAB[0] * xf + gAB[1] * (yf - 1), gBB[0] * (xf - 1) + gBB[1] * (yf - 1), u);
    return lerp(x1, x2, v);
  };
  return (x, y, octaves = 3) => {
    let value = 0, amp = 0.5, freq = 1, norm = 0;
    for (let i = 0; i < octaves; i++) {
      value += sample(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.02;
    }
    return value / norm;
  };
}

function parseHex(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgba(c, a) {
  return \`rgba(\${c.r}, \${c.g}, \${c.b}, \${Math.max(0, Math.min(1, a)).toFixed(3)})\`;
}

function samplePalette(palette, t) {
  if (palette.length <= 1) return palette[0] || { r: 242, g: 240, b: 236 };
  const w = ((t % 1) + 1) % 1;
  const s = w * (palette.length - 1);
  const i = Math.floor(s);
  const f = s - i;
  const a = palette[i];
  const b = palette[Math.min(i + 1, palette.length - 1)];
  return {
    r: Math.round(a.r + (b.r - a.r) * f),
    g: Math.round(a.g + (b.g - a.g) * f),
    b: Math.round(a.b + (b.b - a.b) * f),
  };
}`;

  const rendererBody =
    config.algorithm === "flow-field"
      ? buildFlowFieldRunner(config)
      : config.algorithm === "particles"
        ? buildParticlesRunner(config)
        : buildWavesRunner(config);

  return `${sharedHelpers}

const CONFIG = ${serializeConfigLiteral(config)};
const WARMUP_STEPS = ${warmup};

${rendererBody}`;
}

function buildFlowFieldRunner(_config: FlowFieldConfig): string {
  void _config;
  return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };

  const TAU = Math.PI * 2;
  const noise = createNoise2D(config.seed);
  const rand = createPrng(config.seed ^ 0x9e3779b9);
  const bgRgb = parseHex(config.canvas.background);
  const paletteRgb = config.palette.map(parseHex);
  const bucketCount = Math.max(24, config.palette.length * 6);
  const buckets = Array.from({ length: bucketCount }, (_, i) =>
    rgba(samplePalette(paletteRgb, i / (bucketCount - 1)), 0.56),
  );

  const count = config.parameters.particleCount;
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const px = new Float32Array(count);
  const py = new Float32Array(count);
  const life = new Float32Array(count);
  const maxLife = new Float32Array(count);
  const colorIdx = new Uint16Array(count);

  let width = Math.max(1, canvas.width);
  let height = Math.max(1, canvas.height);
  let elapsed = 0;
  let needsFill = true;

  const spawn = (i, randomAge) => {
    const sx = rand() * width;
    const sy = rand() * height;
    const ml = 70 + rand() * 190;
    x[i] = px[i] = sx;
    y[i] = py[i] = sy;
    maxLife[i] = ml;
    life[i] = randomAge ? rand() * ml : 0;
    const norm = ((sx / width) * 0.65 + (sy / height) * 0.35 + rand() * 0.14) % 1;
    colorIdx[i] = Math.min(bucketCount - 1, Math.max(0, Math.floor(norm * bucketCount)));
  };

  for (let i = 0; i < count; i++) spawn(i, true);

  const fillBg = (alpha) => {
    ctx.fillStyle = alpha >= 1 ? config.canvas.background : rgba(bgRgb, alpha);
    ctx.fillRect(0, 0, width, height);
  };

  fillBg(1);

  return {
    update(dt) {
      const clamped = Math.min(Math.max(dt, 0.001), 0.05);
      const stepFactor = clamped * 60;
      elapsed += clamped;
      const { scale, speed, noiseStrength } = config.parameters;
      const drift = elapsed * 0.045;
      const stepLen = speed * 1.45 * stepFactor * Math.max(0.75, Math.min(2, width / 1000));
      for (let i = 0; i < count; i++) {
        const cx = x[i];
        const cy = y[i];
        px[i] = cx;
        py[i] = cy;
        const angle = noise(cx * scale + drift, cy * scale - drift * 0.6, 3) * TAU * noiseStrength;
        const nx = cx + Math.cos(angle) * stepLen;
        const ny = cy + Math.sin(angle) * stepLen;
        const nextLife = life[i] + stepFactor;
        if (nextLife >= maxLife[i] || nx < -4 || nx > width + 4 || ny < -4 || ny > height + 4) {
          spawn(i, false);
        } else {
          x[i] = nx;
          y[i] = ny;
          life[i] = nextLife;
        }
      }
    },
    render() {
      if (needsFill) {
        fillBg(1);
        needsFill = false;
      } else {
        fillBg(config.parameters.trailFade);
      }
      const dprScale = Math.max(1, width / Math.max(1, canvas.clientWidth || width));
      ctx.lineCap = "round";
      ctx.lineWidth = config.parameters.strokeWidth * Math.min(dprScale, 2);
      const lists = Array.from({ length: bucketCount }, () => []);
      for (let i = 0; i < count; i++) {
        const dx = x[i] - px[i];
        const dy = y[i] - py[i];
        if (dx * dx + dy * dy < 0.01) continue;
        lists[colorIdx[i]].push(i);
      }
      for (let b = 0; b < bucketCount; b++) {
        const list = lists[b];
        if (!list.length) continue;
        ctx.beginPath();
        ctx.strokeStyle = buckets[b];
        for (let j = 0; j < list.length; j++) {
          const idx = list[j];
          ctx.moveTo(px[idx], py[idx]);
          ctx.lineTo(x[idx], y[idx]);
        }
        ctx.stroke();
      }
    },
    resize(nextW, nextH) {
      const w = Math.max(1, Math.floor(nextW));
      const h = Math.max(1, Math.floor(nextH));
      if (w === width && h === height) return;
      const sx = w / width;
      const sy = h / height;
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      for (let i = 0; i < count; i++) {
        x[i] = px[i] = x[i] * sx;
        y[i] = py[i] = y[i] * sy;
      }
      needsFill = true;
    },
  };
}`;
}

function buildParticlesRunner(_config: ParticlesConfig): string {
  void _config;
  return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };

  const noise = createNoise2D(config.seed ^ 0x517cc1b7);
  const rand = createPrng(config.seed);
  const bgRgb = parseHex(config.canvas.background);
  const paletteRgb = config.palette.map(parseHex);
  const count = config.parameters.particleCount;
  const colorCount = Math.max(12, paletteRgb.length * 3);
  const dotColors = Array.from({ length: colorCount }, (_, i) =>
    rgba(samplePalette(paletteRgb, i / Math.max(1, colorCount - 1)), 0.92),
  );

  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const radius = new Float32Array(count);
  const colorIdx = new Uint16Array(count);

  let width = Math.max(1, canvas.width);
  let height = Math.max(1, canvas.height);
  let elapsed = 0;
  let needsFill = true;

  const cx0 = width / 2;
  const cy0 = height / 2;
  const spread = Math.min(width, height) * 0.48;
  for (let i = 0; i < count; i++) {
    if (rand() < 0.55) {
      const theta = rand() * Math.PI * 2;
      const r = spread * (0.2 + Math.sqrt(rand()) * 0.8);
      x[i] = cx0 + Math.cos(theta) * r;
      y[i] = cy0 + Math.sin(theta) * r;
      const tangent = (rand() < 0.5 ? 1 : -1) * (0.25 + rand() * 0.55);
      vx[i] = -Math.sin(theta) * tangent;
      vy[i] = Math.cos(theta) * tangent;
    } else {
      x[i] = rand() * width;
      y[i] = rand() * height;
      vx[i] = (rand() - 0.5) * 0.85;
      vy[i] = (rand() - 0.5) * 0.85;
    }
    radius[i] = 0.7 + Math.pow(rand(), 2) * 2.4;
    colorIdx[i] = Math.floor(rand() * colorCount);
  }

  const fillBg = (alpha) => {
    ctx.fillStyle = alpha >= 1 ? config.canvas.background : rgba(bgRgb, alpha);
    ctx.fillRect(0, 0, width, height);
  };

  fillBg(1);

  return {
    update(dt) {
      const clamped = Math.min(Math.max(dt, 0.001), 0.05);
      const step = clamped * 60;
      elapsed += clamped;
      const { speed, noiseStrength } = config.parameters;
      const cx = width / 2;
      const cy = height / 2;
      const maxSpeed = 2.6 * speed;
      for (let i = 0; i < count; i++) {
        let px = x[i], py = y[i], pvx = vx[i], pvy = vy[i];
        if (noiseStrength > 0) {
          const angle = noise(px * 0.0022 + elapsed * 0.06, py * 0.0022 - elapsed * 0.04, 2) * Math.PI * 4;
          pvx += Math.cos(angle) * noiseStrength * 0.022 * step;
          pvy += Math.sin(angle) * noiseStrength * 0.022 * step;
        }
        const dx = cx - px;
        const dy = cy - py;
        const dist = Math.hypot(dx, dy) + 1;
        const pull = dist > Math.min(width, height) * 0.42 ? 0.0005 : 0.00004;
        pvx = (pvx + dx * pull * step) * Math.pow(0.992, step);
        pvy = (pvy + dy * pull * step) * Math.pow(0.992, step);
        const mag = Math.hypot(pvx, pvy);
        if (mag > maxSpeed) {
          pvx = (pvx / mag) * maxSpeed;
          pvy = (pvy / mag) * maxSpeed;
        }
        px += pvx * speed * step;
        py += pvy * speed * step;
        if (px < -12) px = width + 12;
        if (px > width + 12) px = -12;
        if (py < -12) py = height + 12;
        if (py > height + 12) py = -12;
        x[i] = px; y[i] = py; vx[i] = pvx; vy[i] = pvy;
      }
    },
    render() {
      if (needsFill) {
        fillBg(1);
        needsFill = false;
      } else {
        fillBg(config.parameters.trailFade);
      }
      const resFactor = Math.max(0.75, Math.min(2.2, width / 1000));
      const maxLink = config.parameters.linkDistance * resFactor;
      if (maxLink > 4 && count <= 1600) {
        const cols = Math.max(1, Math.ceil(width / maxLink));
        const rows = Math.max(1, Math.ceil(height / maxLink));
        const grid = new Map();
        for (let i = 0; i < count; i++) {
          const gx = Math.min(cols - 1, Math.max(0, Math.floor(x[i] / maxLink)));
          const gy = Math.min(rows - 1, Math.max(0, Math.floor(y[i] / maxLink)));
          const key = gy * cols + gx;
          let list = grid.get(key);
          if (!list) { list = []; grid.set(key, list); }
          list.push(i);
        }
        const maxSq = maxLink * maxLink;
        const tier2Sq = (maxLink * 0.34) * (maxLink * 0.34);
        const tier1Sq = (maxLink * 0.67) * (maxLink * 0.67);
        const primary = paletteRgb[0] || { r: 160, g: 180, b: 255 };
        const secondary = paletteRgb[Math.min(1, paletteRgb.length - 1)] || primary;
        const tiers = [[], [], []];
        const alphas = [0.06, 0.14, 0.28];
        for (let i = 0; i < count; i++) {
          const xi = x[i], yi = y[i];
          const gx = Math.min(cols - 1, Math.max(0, Math.floor(xi / maxLink)));
          const gy = Math.min(rows - 1, Math.max(0, Math.floor(yi / maxLink)));
          let links = 0;
          for (let oy = -1; oy <= 1 && links < 5; oy++) {
            const cy = gy + oy;
            if (cy < 0 || cy >= rows) continue;
            for (let ox = -1; ox <= 1 && links < 5; ox++) {
              const cx = gx + ox;
              if (cx < 0 || cx >= cols) continue;
              const bucket = grid.get(cy * cols + cx);
              if (!bucket) continue;
              for (let k = 0; k < bucket.length && links < 5; k++) {
                const j = bucket[k];
                if (j <= i) continue;
                const dSq = (x[j] - xi) ** 2 + (y[j] - yi) ** 2;
                if (dSq < maxSq) {
                  tiers[dSq < tier2Sq ? 2 : dSq < tier1Sq ? 1 : 0].push([i, j]);
                  links++;
                }
              }
            }
          }
        }
        ctx.lineWidth = Math.max(0.5, 0.7 * resFactor);
        for (let t = 0; t < 3; t++) {
          if (!tiers[t].length) continue;
          ctx.beginPath();
          ctx.strokeStyle = rgba(t === 2 ? secondary : primary, alphas[t]);
          for (let p = 0; p < tiers[t].length; p++) {
            const pair = tiers[t][p];
            ctx.moveTo(x[pair[0]], y[pair[0]]);
            ctx.lineTo(x[pair[1]], y[pair[1]]);
          }
          ctx.stroke();
        }
      }
      const buckets = Array.from({ length: colorCount }, () => []);
      for (let i = 0; i < count; i++) buckets[colorIdx[i]].push(i);
      for (let c = 0; c < colorCount; c++) {
        if (!buckets[c].length) continue;
        ctx.beginPath();
        ctx.fillStyle = dotColors[c];
        for (let j = 0; j < buckets[c].length; j++) {
          const idx = buckets[c][j];
          const r = radius[idx] * config.parameters.scale * 0.58 * resFactor;
          ctx.moveTo(x[idx] + r, y[idx]);
          ctx.arc(x[idx], y[idx], r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    },
    resize(nextW, nextH) {
      const w = Math.max(1, Math.floor(nextW));
      const h = Math.max(1, Math.floor(nextH));
      if (w === width && h === height) return;
      const sx = w / width;
      const sy = h / height;
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      for (let i = 0; i < count; i++) {
        x[i] *= sx;
        y[i] *= sy;
      }
      needsFill = true;
    },
  };
}`;
}

function buildWavesRunner(_config: WavesConfig): string {
  void _config;
  return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };

  const noise = createNoise2D(config.seed);
  const rand = createPrng(config.seed ^ 0x2545f491);
  const paletteRgb = config.palette.map(parseHex);
  const layers = config.parameters.particleCount;
  const phases = Float32Array.from({ length: layers }, () => rand() * Math.PI * 2);

  const pointsX = new Float32Array(0);
  let pointsXBuf = pointsX;
  let pointsYBuf = new Float32Array(0);
  let segments = 120;
  let resFactor = 1;
  let width = Math.max(1, canvas.width);
  let height = Math.max(1, canvas.height);
  let elapsed = 0;

  const rebuildCache = () => {
    resFactor = Math.max(0.65, Math.min(2.2, height / 750));
    segments = Math.max(80, Math.min(220, Math.floor(width / 6)));
    pointsXBuf = new Float32Array(segments + 1);
    pointsYBuf = new Float32Array(segments + 1);
    for (let s = 0; s <= segments; s++) pointsXBuf[s] = (s / segments) * width;
  };
  rebuildCache();

  const draw = () => {
    const { scale, noiseStrength, amplitude, strokeWidth } = config.parameters;
    ctx.fillStyle = config.canvas.background;
    ctx.fillRect(0, 0, width, height);
    const invSegments = 1 / segments;
    const topMargin = height * 0.14;
    const span = height * 0.72;
    const baseAmp = amplitude * resFactor * 0.7;
    const drift = elapsed * 0.12;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    for (let layer = 0; layer < layers; layer++) {
      const t = layers === 1 ? 0.5 : layer / (layers - 1);
      const baseY = topMargin + t * span;
      const color = samplePalette(paletteRgb, t);
      const phase = elapsed * (0.65 + t * 0.55) + phases[layer] * 0.35;
      const freq = (1.6 + t * 1.4) * scale;

      for (let s = 0; s <= segments; s++) {
        const u = s * invSegments;
        const env = 0.35 + Math.sin(u * Math.PI) * 0.65;
        const harmonic =
          Math.sin(u * Math.PI * 2 * freq + phase) * 0.58 +
          Math.sin(u * Math.PI * 4 * freq * 0.63 - phase * 0.72 + t * 3.1) * 0.28;
        const organic = noiseStrength > 0
          ? noise(u * freq * 1.8 + drift, t * 3.4, 2) * noiseStrength * 1.15
          : 0;
        pointsYBuf[s] = baseY + (harmonic + organic) * baseAmp * env;
      }

      ctx.beginPath();
      ctx.moveTo(pointsXBuf[0], pointsYBuf[0]);
      for (let s = 1; s <= segments; s++) ctx.lineTo(pointsXBuf[s], pointsYBuf[s]);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = rgba(color, 0.035 + (1 - Math.abs(t - 0.5) * 2) * 0.035);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(pointsXBuf[0], pointsYBuf[0]);
      for (let s = 1; s <= segments; s++) ctx.lineTo(pointsXBuf[s], pointsYBuf[s]);
      ctx.strokeStyle = rgba(color, 0.34 + 0.56 * Math.sin(t * Math.PI * 0.85 + 0.15));
      ctx.lineWidth = Math.max(0.6, strokeWidth * resFactor * (0.72 + t * 0.45));
      ctx.stroke();
    }
  };

  draw();

  return {
    accumulates: false,
    update(dt) {
      elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed;
    },
    render: draw,
    resize(nextW, nextH) {
      const w = Math.max(1, Math.floor(nextW));
      const h = Math.max(1, Math.floor(nextH));
      if (w === width && h === height) return;
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      rebuildCache();
      draw();
    },
  };
}`;
}

function buildMountHelper(): string {
  return `export function mountFluxBackground(canvas) {
  const syncSize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(128, Math.round((rect.width || window.innerWidth) * dpr));
    const h = Math.max(128, Math.round((rect.height || window.innerHeight) * dpr));
    return [w, h];
  };

  const [initW, initH] = syncSize();
  canvas.width = initW;
  canvas.height = initH;

  const renderer = createRenderer(canvas, CONFIG);
  const accumulates = renderer.accumulates !== false;
  for (let i = 0; i < WARMUP_STEPS; i++) {
    renderer.update(1 / 60);
    if (accumulates) renderer.render();
  }
  if (!accumulates) renderer.render();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rafId = null;
  let last = performance.now();
  let disposed = false;

  const tick = (now) => {
    if (disposed || document.visibilityState === "hidden") {
      rafId = null;
      return;
    }
    const dt = Math.min(Math.max((now - last) / 1000, 0.001), 0.05);
    last = now;
    renderer.update(dt);
    renderer.render();
    rafId = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    if (disposed || prefersReduced) return;
    if (document.visibilityState === "hidden") {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (rafId === null) {
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  if (!prefersReduced) {
    rafId = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);
  }

  const observer = new ResizeObserver(() => {
    const [w, h] = syncSize();
    renderer.resize(w, h);
  });
  observer.observe(canvas);

  return () => {
    disposed = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    document.removeEventListener("visibilitychange", onVisibility);
    observer.disconnect();
  };
}`;
}

export function generateBackgroundCode(
  rawConfig: ArtworkConfig,
  options: GenerateCodeOptions,
): GeneratedCodeResult {
  const config = artworkConfigSchema.parse(rawConfig);
  const placement = options.placement ?? "fixed";
  const componentName = safeIdentifier(options.componentName);
  const runtime = buildCoreRuntime(config);

  let code: string;
  let filename: string;
  let mimeType: string;

  if (options.format === "react") {
    const positionStyle =
      placement === "fixed"
        ? `{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -10, pointerEvents: "none", display: "block", backgroundColor: "${config.canvas.background}" }`
        : `{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", display: "block", backgroundColor: "${config.canvas.background}" }`;

    code = `// Generated by Vexel Studio — ${config.algorithm} (seed ${config.seed})
// Drop into any React or Next.js project. Zero external dependencies.
// ${placement === "fixed" ? "Renders behind your entire page." : "Place inside a parent with position: relative."}
// @ts-nocheck — untyped compact Canvas 2D runtime generated for portability
"use client";

import { useEffect, useRef } from "react";

${runtime}

${buildMountHelper().replace(/^export /, "")}

export function ${componentName}({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return mountFluxBackground(canvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={${positionStyle}}
    />
  );
}
`;
    filename = `${componentName}.tsx`;
    mimeType = "text/plain;charset=utf-8";
  } else if (options.format === "vanilla") {
    code = `// Generated by Vexel Studio — ${config.algorithm} (seed ${config.seed})
// Zero-dependency ES module. Usage:
//   const stop = mountFluxBackground(document.querySelector("#bg-canvas"));
//   // Later: stop();

${runtime}

${buildMountHelper()}
`;
    filename = `flux-${config.algorithm}-${config.seed}.js`;
    mimeType = "application/javascript;charset=utf-8";
  } else {
    const positionCss =
      placement === "fixed"
        ? "position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1;"
        : "position: absolute; inset: 0; width: 100%; height: 100%;";

    code = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Vexel Background — ${config.algorithm} #${config.seed}</title>
  <style>
    html, body {
      margin: 0;
      min-height: 100%;
      background: ${config.canvas.background};
    }
    #flux-bg {
      ${positionCss}
      display: block;
      pointer-events: none;
    }
  </style>
</head>
<body>
  <canvas id="flux-bg" aria-hidden="true"></canvas>
  <!-- Place your site content here -->

  <script>
    (() => {
${runtime
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}

${buildMountHelper()
  .replace(/^export /, "")
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}

      const canvas = document.getElementById("flux-bg");
      if (canvas) mountFluxBackground(canvas);
    })();
  </script>
</body>
</html>
`;
    filename = `flux-${config.algorithm}-${config.seed}.html`;
    mimeType = "text/html;charset=utf-8";
  }

  return {
    code,
    filename,
    mimeType,
    lineCount: code.split("\n").length,
    bytes: new TextEncoder().encode(code).byteLength,
  };
}
