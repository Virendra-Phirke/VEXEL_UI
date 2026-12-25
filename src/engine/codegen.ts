import { artworkConfigSchema, type ArtworkConfig } from "@/schemas/artwork-config";
import {
  buildFinishCssFilter,
  buildMirrorCssTransform,
  isDefaultFinishFx,
  resolveFinishFx,
  toCssBlendMode,
} from "@/engine/finish";

export type CodeFormat = "react" | "vanilla" | "html" | "json";
export type BackgroundPlacement = "fixed" | "container";

export interface GenerateCodeOptions {
  format: CodeFormat;
  placement?: BackgroundPlacement;
  componentName?: string;
  includeFx?: boolean;
  respectReducedMotion?: boolean;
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
  // Escape "<" so embedded JSON can never break out of an HTML <script> tag.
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
    const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const sample = (x, y) => {
    const xi = Math.floor(x) & 255, yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x), yf = y - Math.floor(y);
    const u = fade(xf), v = fade(yf);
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
      norm += amp; amp *= 0.5; freq *= 2.02;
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

function isLightHex(hex) {
  const c = parseHex(hex);
  return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255 > 0.55;
}

function samplePalette(palette, t) {
  if (palette.length <= 1) return palette[0] || { r: 242, g: 240, b: 236 };
  const w = ((t % 1) + 1) % 1;
  const s = w * (palette.length - 1);
  const i = Math.floor(s), f = s - i;
  const a = palette[i], b = palette[Math.min(i + 1, palette.length - 1)];
  return {
    r: Math.round(a.r + (b.r - a.r) * f),
    g: Math.round(a.g + (b.g - a.g) * f),
    b: Math.round(a.b + (b.b - a.b) * f),
  };
}`;

  const rendererBody = getRendererRunner(config.algorithm);

  return `${sharedHelpers}

const CONFIG = ${serializeConfigLiteral(config)};
const WARMUP_STEPS = ${warmup};

${rendererBody}`;
}

function getRendererRunner(algorithm: ArtworkConfig["algorithm"]): string {
  switch (algorithm) {
    case "flow-field":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const TAU = Math.PI * 2;
  const noise = createNoise2D(config.seed);
  const rand = createPrng(config.seed ^ 0x9e3779b9);
  const bgRgb = parseHex(config.canvas.background);
  const paletteRgb = config.palette.map(parseHex);
  const strokeAlpha = config.parameters.strokeAlpha ?? 0.56;
  const octaves = config.parameters.octaves ?? 3;
  const angleBias = ((config.parameters.angleOffset ?? 0) * Math.PI) / 180;
  const bucketCount = Math.max(24, config.palette.length * 6);
  const buckets = Array.from({ length: bucketCount }, (_, i) => rgba(samplePalette(paletteRgb, i / (bucketCount - 1)), strokeAlpha));
  const count = config.parameters.particleCount;
  const x = new Float32Array(count), y = new Float32Array(count), px = new Float32Array(count), py = new Float32Array(count);
  const life = new Float32Array(count), maxLife = new Float32Array(count), colorIdx = new Uint16Array(count);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0, needsFill = true;
  const spawn = (i, randomAge) => {
    const sx = rand() * width, sy = rand() * height, ml = 70 + rand() * 190;
    x[i] = px[i] = sx; y[i] = py[i] = sy; maxLife[i] = ml; life[i] = randomAge ? rand() * ml : 0;
    colorIdx[i] = Math.min(bucketCount - 1, Math.max(0, Math.floor((((sx / width) * 0.65 + (sy / height) * 0.35 + rand() * 0.14) % 1) * bucketCount)));
  };
  for (let i = 0; i < count; i++) spawn(i, true);
  const fillBg = (a) => { ctx.fillStyle = a >= 1 ? config.canvas.background : rgba(bgRgb, a); ctx.fillRect(0, 0, width, height); };
  fillBg(1);
  return {
    update(dt) {
      const clamped = Math.min(Math.max(dt, 0.001), 0.05), sf = clamped * 60; elapsed += clamped;
      const { scale, speed, noiseStrength } = config.parameters;
      const drift = elapsed * 0.045, stepLen = speed * 1.45 * sf * Math.max(0.75, Math.min(2, width / 1000));
      for (let i = 0; i < count; i++) {
        const cx = x[i], cy = y[i]; px[i] = cx; py[i] = cy;
        const ang = noise(cx * scale + drift, cy * scale - drift * 0.6, octaves) * TAU * noiseStrength + angleBias;
        const nx = cx + Math.cos(ang) * stepLen, ny = cy + Math.sin(ang) * stepLen, nl = life[i] + sf;
        if (nl >= maxLife[i] || nx < -4 || nx > width + 4 || ny < -4 || ny > height + 4) spawn(i, false);
        else { x[i] = nx; y[i] = ny; life[i] = nl; }
      }
    },
    render() {
      if (needsFill) { fillBg(1); needsFill = false; } else fillBg(config.parameters.trailFade);
      ctx.lineCap = config.parameters.lineCap ?? "round";
      ctx.lineWidth = config.parameters.strokeWidth * Math.min(2, Math.max(1, width / Math.max(1, canvas.clientWidth || width)));
      const lists = Array.from({ length: bucketCount }, () => []);
      for (let i = 0; i < count; i++) if ((x[i] - px[i]) ** 2 + (y[i] - py[i]) ** 2 >= 0.01) lists[colorIdx[i]].push(i);
      for (let b = 0; b < bucketCount; b++) {
        if (!lists[b].length) continue;
        ctx.beginPath(); ctx.strokeStyle = buckets[b];
        for (let j = 0; j < lists[b].length; j++) { const idx = lists[b][j]; ctx.moveTo(px[idx], py[idx]); ctx.lineTo(x[idx], y[idx]); }
        ctx.stroke();
      }
    },
    resize(nw, nh) {
      const w = Math.max(1, Math.floor(nw)), h = Math.max(1, Math.floor(nh));
      if (w === width && h === height) return;
      const sx = w / width, sy = h / height; width = w; height = h; canvas.width = w; canvas.height = h;
      for (let i = 0; i < count; i++) { x[i] = px[i] = x[i] * sx; y[i] = py[i] = y[i] * sy; }
      needsFill = true;
    },
  };
}`;

    case "particles":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const noise = createNoise2D(config.seed ^ 0x517cc1b7);
  const rand = createPrng(config.seed);
  const bgRgb = parseHex(config.canvas.background);
  const paletteRgb = config.palette.map(parseHex);
  const count = config.parameters.particleCount;
  const maxLinks = config.parameters.maxLinks ?? 5;
  const nodeShape = config.parameters.nodeShape ?? "circle";
  const linkWidth = config.parameters.linkWidth ?? 0.7;
  const colorCount = Math.max(12, paletteRgb.length * 3);
  const dotColors = Array.from({ length: colorCount }, (_, i) => rgba(samplePalette(paletteRgb, i / Math.max(1, colorCount - 1)), 0.92));
  const x = new Float32Array(count), y = new Float32Array(count), vx = new Float32Array(count), vy = new Float32Array(count);
  const radius = new Float32Array(count), colorIdx = new Uint16Array(count);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0, needsFill = true;
  const spread = Math.min(width, height) * 0.48;
  for (let i = 0; i < count; i++) {
    if (rand() < 0.55) {
      const th = rand() * Math.PI * 2, r = spread * (0.2 + Math.sqrt(rand()) * 0.8), tan = (rand() < 0.5 ? 1 : -1) * (0.25 + rand() * 0.55);
      x[i] = width / 2 + Math.cos(th) * r; y[i] = height / 2 + Math.sin(th) * r; vx[i] = -Math.sin(th) * tan; vy[i] = Math.cos(th) * tan;
    } else { x[i] = rand() * width; y[i] = rand() * height; vx[i] = (rand() - 0.5) * 0.85; vy[i] = (rand() - 0.5) * 0.85; }
    radius[i] = 0.7 + Math.pow(rand(), 2) * 2.4; colorIdx[i] = Math.floor(rand() * colorCount);
  }
  const fillBg = (a) => { ctx.fillStyle = a >= 1 ? config.canvas.background : rgba(bgRgb, a); ctx.fillRect(0, 0, width, height); };
  fillBg(1);
  return {
    update(dt) {
      const clamped = Math.min(Math.max(dt, 0.001), 0.05), step = clamped * 60; elapsed += clamped;
      const { speed, noiseStrength } = config.parameters; const cx = width / 2, cy = height / 2, maxSpd = 2.6 * speed;
      for (let i = 0; i < count; i++) {
        let px = x[i], py = y[i], pvx = vx[i], pvy = vy[i];
        if (noiseStrength > 0) {
          const ang = noise(px * 0.0022 + elapsed * 0.06, py * 0.0022 - elapsed * 0.04, 2) * Math.PI * 4;
          pvx += Math.cos(ang) * noiseStrength * 0.022 * step; pvy += Math.sin(ang) * noiseStrength * 0.022 * step;
        }
        const dx = cx - px, dy = cy - py, pull = Math.hypot(dx, dy) + 1 > Math.min(width, height) * 0.42 ? 0.0005 : 0.00004;
        pvx = (pvx + dx * pull * step) * Math.pow(0.992, step); pvy = (pvy + dy * pull * step) * Math.pow(0.992, step);
        const mag = Math.hypot(pvx, pvy); if (mag > maxSpd) { pvx = (pvx / mag) * maxSpd; pvy = (pvy / mag) * maxSpd; }
        px = (px + pvx * speed * step + width + 24) % (width + 24) - 12; py = (py + pvy * speed * step + height + 24) % (height + 24) - 12;
        x[i] = px; y[i] = py; vx[i] = pvx; vy[i] = pvy;
      }
    },
    render() {
      if (needsFill) { fillBg(1); needsFill = false; } else fillBg(config.parameters.trailFade);
      const rf = Math.max(0.75, Math.min(2.2, width / 1000)), maxLink = config.parameters.linkDistance * rf;
      if (maxLink > 4 && count <= 1600) {
        const cols = Math.max(1, Math.ceil(width / maxLink)), rows = Math.max(1, Math.ceil(height / maxLink));
        const grid = new Map();
        for (let i = 0; i < count; i++) {
          const key = Math.min(rows - 1, Math.max(0, Math.floor(y[i] / maxLink))) * cols + Math.min(cols - 1, Math.max(0, Math.floor(x[i] / maxLink)));
          let l = grid.get(key); if (!l) { l = []; grid.set(key, l); } l.push(i);
        }
        ctx.lineWidth = Math.max(0.3, linkWidth * rf); ctx.beginPath(); ctx.strokeStyle = rgba(paletteRgb[0] || { r: 160, g: 180, b: 255 }, 0.16);
        const maxSq = maxLink * maxLink;
        for (let i = 0; i < count; i++) {
          const xi = x[i], yi = y[i], gx = Math.min(cols - 1, Math.max(0, Math.floor(xi / maxLink))), gy = Math.min(rows - 1, Math.max(0, Math.floor(yi / maxLink)));
          let links = 0;
          for (let oy = -1; oy <= 1 && links < maxLinks; oy++) for (let ox = -1; ox <= 1 && links < maxLinks; ox++) {
            const b = grid.get((gy + oy) * cols + (gx + ox)); if (!b) continue;
            for (let k = 0; k < b.length && links < maxLinks; k++) {
              const j = b[k]; if (j <= i) continue;
              if ((x[j] - xi) ** 2 + (y[j] - yi) ** 2 < maxSq) { ctx.moveTo(xi, yi); ctx.lineTo(x[j], y[j]); links++; }
            }
          }
        }
        ctx.stroke();
      }
      const buckets = Array.from({ length: colorCount }, () => []);
      for (let i = 0; i < count; i++) buckets[colorIdx[i]].push(i);
      for (let c = 0; c < colorCount; c++) {
        if (!buckets[c].length) continue;
        ctx.beginPath(); ctx.fillStyle = dotColors[c];
        for (let j = 0; j < buckets[c].length; j++) {
          const idx = buckets[c][j], r = radius[idx] * config.parameters.scale * 0.58 * rf, px = x[idx], py = y[idx];
          if (nodeShape === "square") ctx.rect(px - r, py - r, r * 2, r * 2);
          else if (nodeShape === "diamond") { ctx.moveTo(px, py - r * 1.25); ctx.lineTo(px + r * 1.05, py); ctx.lineTo(px, py + r * 1.25); ctx.lineTo(px - r * 1.05, py); ctx.closePath(); }
          else { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, Math.PI * 2); }
        }
        ctx.fill();
      }
    },
    resize(nw, nh) {
      const w = Math.max(1, Math.floor(nw)), h = Math.max(1, Math.floor(nh));
      if (w === width && h === height) return;
      const sx = w / width, sy = h / height; width = w; height = h; canvas.width = w; canvas.height = h;
      for (let i = 0; i < count; i++) { x[i] *= sx; y[i] *= sy; }
      needsFill = true;
    },
  };
}`;

    case "waves":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const noise = createNoise2D(config.seed), rand = createPrng(config.seed ^ 0x2545f491);
  const paletteRgb = config.palette.map(parseHex), layers = config.parameters.particleCount;
  const phases = Float32Array.from({ length: layers }, () => rand() * Math.PI * 2);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  let segs = 120, rf = 1, px = new Float32Array(0), py = new Float32Array(0);
  const rebuild = () => {
    rf = Math.max(0.65, Math.min(2.2, height / 750)); segs = Math.max(80, Math.min(220, Math.floor(width / 6)));
    px = new Float32Array(segs + 1); py = new Float32Array(segs + 1);
    for (let s = 0; s <= segs; s++) px[s] = (s / segs) * width;
  };
  rebuild();
  const draw = () => {
    const { scale, noiseStrength, amplitude, strokeWidth } = config.parameters;
    const fillOpacity = config.parameters.fillOpacity ?? 0.07, phaseSpread = config.parameters.phaseSpread ?? 0.35;
    const verticalSpan = config.parameters.verticalSpan ?? 0.72, renderMode = config.parameters.renderMode ?? "hybrid";
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    const top = height * ((1 - verticalSpan) * 0.5), span = height * verticalSpan, baseAmp = amplitude * rf * 0.7;
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    for (let l = 0; l < layers; l++) {
      const t = layers === 1 ? 0.5 : l / (layers - 1), baseY = top + t * span, col = samplePalette(paletteRgb, t);
      const ph = elapsed * (0.65 + t * 0.55) + phases[l] * phaseSpread, freq = (1.6 + t * 1.4) * scale;
      for (let s = 0; s <= segs; s++) {
        const u = s / segs, env = 0.35 + Math.sin(u * Math.PI) * 0.65;
        const harm = Math.sin(u * Math.PI * 2 * freq + ph) * 0.58 + Math.sin(u * Math.PI * 4 * freq * 0.63 - ph * 0.72 + t * 3.1) * 0.28;
        py[s] = baseY + (harm + (noiseStrength > 0 ? noise(u * freq * 1.8 + elapsed * 0.12, t * 3.4, 2) * noiseStrength * 1.15 : 0)) * baseAmp * env;
      }
      if (renderMode !== "lines") {
        ctx.beginPath(); ctx.moveTo(px[0], py[0]); for (let s = 1; s <= segs; s++) ctx.lineTo(px[s], py[s]);
        ctx.lineTo(width, height); ctx.lineTo(0, height); ctx.closePath();
        ctx.fillStyle = rgba(col, fillOpacity * (0.5 + (1 - Math.abs(t - 0.5) * 2) * 0.5)); ctx.fill();
      }
      if (renderMode !== "filled") {
        ctx.beginPath(); ctx.moveTo(px[0], py[0]); for (let s = 1; s <= segs; s++) ctx.lineTo(px[s], py[s]);
        ctx.strokeStyle = rgba(col, 0.34 + 0.56 * Math.sin(t * Math.PI * 0.85 + 0.15));
        ctx.lineWidth = Math.max(0.6, strokeWidth * rf * (0.72 + t * 0.45)); ctx.stroke();
      }
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; rebuild(); draw(); } };
}`;

    case "aurora-mesh":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0xa3c59ac3), paletteRgb = config.palette.map(parseHex);
  const count = config.parameters.orbCount;
  const orbs = Array.from({ length: count }, (_, i) => {
    const th = (i / count) * Math.PI * 2 + rand() * 0.65, ring = 0.22 + rand() * 0.34;
    return { cx: 0.5 + Math.cos(th) * ring, cy: 0.5 + Math.sin(th) * ring, ax: 0.08 + rand() * 0.16, ay: 0.08 + rand() * 0.16, fx: 0.25 + rand() * 0.45, fy: 0.22 + rand() * 0.42, px: rand() * Math.PI * 2, py: rand() * Math.PI * 2, rs: 0.72 + rand() * 0.56, col: samplePalette(paletteRgb, count <= 1 ? 0 : i / (count - 1)) };
  });
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { orbRadius, softness, spread, intensity, wobble } = config.parameters;
    const blend = config.parameters.blendStyle ?? (isLightHex(config.canvas.background) ? "source-over" : "screen");
    const sheen = config.parameters.sheen ?? 0.22, maxDim = Math.max(width, height);
    ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = blend;
    for (const o of orbs) {
      const ws = 1 + wobble * 0.28 * Math.sin(elapsed * 0.7 + o.px);
      const x = (0.5 + (o.cx - 0.5) * (0.45 + spread * 0.9) + Math.sin(elapsed * o.fx + o.px) * o.ax * spread) * width;
      const y = (0.5 + (o.cy - 0.5) * (0.45 + spread * 0.9) + Math.cos(elapsed * o.fy + o.py) * o.ay * spread) * height;
      const r = Math.max(12, maxDim * orbRadius * o.rs * ws), a = Math.min(1, 0.52 * intensity);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(o.col, a)); g.addColorStop(Math.max(0.01, (1 - softness) * 0.55), rgba(o.col, a * 0.72)); g.addColorStop(0.68, rgba(o.col, a * 0.2)); g.addColorStop(1, rgba(o.col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    if (sheen > 0.01) {
      ctx.globalCompositeOperation = isLightHex(config.canvas.background) ? "source-over" : "lighter";
      const bx = (0.5 + Math.sin(elapsed * 0.22) * 0.28) * width, t = orbs[0].col;
      const sg = ctx.createLinearGradient(bx - width * 0.35, 0, bx + width * 0.35, height);
      sg.addColorStop(0, rgba(t, 0)); sg.addColorStop(0.5, rgba(t, sheen * 0.14)); sg.addColorStop(1, rgba(t, 0));
      ctx.fillStyle = sg; ctx.fillRect(0, 0, width, height);
    }
    ctx.globalCompositeOperation = "source-over";
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "voronoi-cells":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x6c8e9cf5), bg = parseHex(config.canvas.background), paletteRgb = config.palette.map(parseHex);
  const n = config.parameters.cellCount;
  const sx = new Float32Array(n), sy = new Float32Array(n), svx = new Float32Array(n), svy = new Float32Array(n), sr = new Uint8Array(n), sg = new Uint8Array(n), sb = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    sx[i] = rand(); sy[i] = rand(); const a = rand() * Math.PI * 2, sp = 0.04 + rand() * 0.09; svx[i] = Math.cos(a) * sp; svy[i] = Math.sin(a) * sp;
    const c = samplePalette(paletteRgb, n <= 1 ? 0 : i / (n - 1)); sr[i] = c.r; sg[i] = c.g; sb[i] = c.b;
  }
  const off = document.createElement("canvas"), oCtx = off.getContext("2d");
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), bw = 160, bh = 120, img = null;
  const rebuild = () => {
    const scale = Math.min(0.45, Math.max(0.15, config.parameters.resolution ?? 0.24)), ratio = height / Math.max(1, width);
    bw = Math.max(64, Math.min(280, Math.round(width * scale))); bh = Math.max(48, Math.min(Math.round(280 * ratio), Math.round(bw * ratio)));
    off.width = bw; off.height = bh; img = oCtx.createImageData(bw, bh);
  };
  rebuild();
  const draw = () => {
    const { edgeSharpness, edgeGlow, contrast } = config.parameters;
    const metric = config.parameters.metric ?? "euclidean", style = config.parameters.cellStyle ?? "stained", invS = 1 / Math.max(0.005, edgeSharpness), asp = bw / Math.max(1, bh), d = img.data;
    for (let py = 0; py < bh; py++) for (let px = 0; px < bw; px++) {
      const ux = ((px + 0.5) / bw) * asp, uy = (py + 0.5) / bh; let d1 = 1e9, d2 = 1e9, k = 0;
      for (let i = 0; i < n; i++) {
        const dx = ux - sx[i] * asp, dy = uy - sy[i];
        const dist = metric === "manhattan" ? (Math.abs(dx) + Math.abs(dy)) * 0.72 : metric === "chebyshev" ? Math.max(Math.abs(dx), Math.abs(dy)) : Math.sqrt(dx * dx + dy * dy);
        if (dist < d1) { d2 = d1; d1 = dist; k = i; } else if (dist < d2) d2 = dist;
      }
      const edge = Math.max(0, 1 - (d2 - d1) * invS), depth = Math.max(0, Math.min(1, 1 - d1 * 2.2 * contrast)), o = (py * bw + px) * 4;
      const mix = style === "ridge" ? edge * edge * edgeGlow + depth * 0.14 : style === "crystal" ? Math.min(1.25, 0.28 + Math.pow(d2 - d1, 0.55) * 1.2 * contrast + edge * edge * edgeGlow) : 0.26 + depth * 0.56;
      const glowAdd = style === "stained" ? edge * edgeGlow * 120 : 0;
      d[o] = Math.min(255, Math.max(0, bg.r + (sr[k] - bg.r) * mix + glowAdd)); d[o + 1] = Math.min(255, Math.max(0, bg.g + (sg[k] - bg.g) * mix + glowAdd)); d[o + 2] = Math.min(255, Math.max(0, bg.b + (sb[k] - bg.b) * mix + glowAdd)); d[o + 3] = 255;
    }
    oCtx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, width, height);
    if (config.parameters.showSites ?? false) { ctx.fillStyle = "rgba(255,255,255,0.6)"; const r = Math.max(1.5, width * 0.0025); ctx.beginPath(); for (let i = 0; i < n; i++) { const x = sx[i] * width, y = sy[i] * height; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); } ctx.fill(); }
  };
  draw();
  return {
    accumulates: false,
    update(dt) {
      const s = Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed;
      for (let i = 0; i < n; i++) {
        sx[i] += svx[i] * s; sy[i] += svy[i] * s;
        if (sx[i] < 0 || sx[i] > 1) { sx[i] = Math.min(1, Math.max(0, sx[i])); svx[i] *= -1; }
        if (sy[i] < 0 || sy[i] > 1) { sy[i] = Math.min(1, Math.max(0, sy[i])); svy[i] *= -1; }
      }
    },
    render: draw,
    resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; rebuild(); draw(); },
  };
}`;

    case "topography":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const MS = [[],[[3,2]],[[2,1]],[[3,1]],[[0,1]],[[0,3],[2,1]],[[0,2]],[[0,3]],[[0,3]],[[0,2]],[[0,1],[3,2]],[[0,1]],[[3,1]],[[2,1]],[[3,2]],[]];
  const noise = createNoise2D(config.seed ^ 0x3b9aca07), paletteRgb = config.palette.map(parseHex);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { levels, scale, strokeWidth } = config.parameters;
    const oct = config.parameters.octaves ?? 3, major = config.parameters.majorEvery ?? 4, gw = config.parameters.gridSize ?? 52;
    const gh = Math.max(18, Math.round(gw * (height / Math.max(1, width)))), stride = gw + 1, cw = width / gw, ch = height / gh, asp = width / Math.max(1, height);
    const field = new Float32Array((gw + 1) * (gh + 1));
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    for (let gy = 0; gy <= gh; gy++) for (let gx = 0; gx <= gw; gx++) field[gy * stride + gx] = noise((gx / gw) * scale * asp + elapsed * 0.065, (gy / gh) * scale + elapsed * 0.038, oct) * 0.5 + 0.5;
    if (config.parameters.fillBands) {
      for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
        const avg = (field[gy * stride + gx] + field[gy * stride + gx + 1] + field[(gy + 1) * stride + gx] + field[(gy + 1) * stride + gx + 1]) * 0.25;
        ctx.fillStyle = rgba(samplePalette(paletteRgb, Math.min(1, Math.max(0, avg))), 0.14); ctx.fillRect(gx * cw, gy * ch, cw + 0.6, ch + 0.6);
      }
    }
    const rf = Math.max(0.7, Math.min(2, width / 1100)), lop = config.parameters.lineOpacity ?? 0.85;
    for (let l = 1; l < levels; l++) {
      const thr = 0.08 + (l / levels) * 0.84, t = l / (levels - 1);
      ctx.beginPath(); ctx.strokeStyle = rgba(samplePalette(paletteRgb, t), lop * (0.45 + t * 0.55));
      ctx.lineWidth = Math.max(0.5, strokeWidth * rf * (l % major === 0 ? 1.65 : 0.82));
      for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
        const r = gy * stride + gx, v0 = field[r], v1 = field[r + 1], v2 = field[r + stride + 1], v3 = field[r + stride];
        const code = (v0 >= thr ? 8 : 0) | (v1 >= thr ? 4 : 0) | (v2 >= thr ? 2 : 0) | (v3 >= thr ? 1 : 0);
        if (code === 0 || code === 15) continue;
        const x0 = gx * cw, y0 = gy * ch;
        const ex = [x0 + Math.min(1, Math.max(0, (thr - v0) / (v1 - v0 || 1e-6))) * cw, x0 + cw, x0 + Math.min(1, Math.max(0, (thr - v3) / (v2 - v3 || 1e-6))) * cw, x0];
        const ey = [y0, y0 + Math.min(1, Math.max(0, (thr - v1) / (v2 - v1 || 1e-6))) * ch, y0 + ch, y0 + Math.min(1, Math.max(0, (thr - v0) / (v3 - v0 || 1e-6))) * ch];
        for (const [a, b] of MS[code]) { ctx.moveTo(ex[a], ey[a]); ctx.lineTo(ex[b], ey[b]); }
      }
      ctx.stroke();
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "dot-matrix":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x1b873593), ox = 0.35 + rand() * 0.3, oy = 0.35 + rand() * 0.3, paletteRgb = config.palette.map(parseHex);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { columns, waveScale, dotScale } = config.parameters;
    const rotAmt = ((config.parameters.rotationAmt ?? 36) * Math.PI) / 180, baseA = config.parameters.baseAlpha ?? 0.14;
    const shape = config.parameters.shape ?? "circle", mode = config.parameters.waveMode ?? "interference", hollow = config.parameters.hollow ?? false;
    const step = width / columns, rows = Math.max(4, Math.ceil(height / step)), offsetY = (height - (rows - 1) * step) * 0.5, maxR = step * 0.44 * dotScale;
    const normD = Math.max(1, Math.hypot(width, height) * 0.5), freq = waveScale * 5.2, t = elapsed * 1.4;
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height); ctx.lineWidth = Math.max(1, step * 0.065);
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const x = step * 0.5 + c * step, y = offsetY + r * step;
      const wv = mode === "diagonal" ? Math.sin((c / columns + r / rows) * freq * 1.1 - t) : mode === "radial" ? Math.sin((Math.hypot(x - ox * width, y - oy * height) / normD) * freq - t) : (Math.sin((Math.hypot(x - ox * width, y - oy * height) / normD) * freq - t) + Math.sin((Math.hypot(x - (1 - ox) * width, y - (1 - oy) * height) / normD) * freq * 1.15 - t * 0.85)) * 0.5;
      const n = wv * 0.5 + 0.5, sz = Math.max(1, maxR * (0.22 + n * 0.88)), st = rgba(samplePalette(paletteRgb, n * 0.92), Math.min(1, baseA + n * (1 - baseA)));
      ctx.save(); ctx.translate(x, y); if (rotAmt) ctx.rotate(wv * rotAmt); ctx.fillStyle = ctx.strokeStyle = st;
      if (shape === "square") hollow ? ctx.strokeRect(-sz, -sz, sz * 2, sz * 2) : ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
      else if (shape === "diamond") { ctx.beginPath(); ctx.moveTo(0, -sz * 1.25); ctx.lineTo(sz * 1.05, 0); ctx.lineTo(0, sz * 1.25); ctx.lineTo(-sz * 1.05, 0); ctx.closePath(); hollow ? ctx.stroke() : ctx.fill(); }
      else if (shape === "plus") { ctx.beginPath(); ctx.moveTo(-sz, 0); ctx.lineTo(sz, 0); ctx.moveTo(0, -sz); ctx.lineTo(0, sz); ctx.stroke(); }
      else if (shape === "dash") { ctx.beginPath(); ctx.moveTo(-sz * 1.2, 0); ctx.lineTo(sz * 1.2, 0); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(0, 0, sz, 0, Math.PI * 2); hollow ? ctx.stroke() : ctx.fill(); }
      ctx.restore();
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "grid-horizon":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const noise = createNoise2D(config.seed ^ 0x45d9f3b), rand = createPrng(config.seed), paletteRgb = config.palette.map(parseHex);
  const stars = Array.from({ length: 65 }, () => [rand(), rand() * 0.92, 0.6 + rand() * 1.4]);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { gridDensity, horizonY, fov, ridgeHeight, sunRadius } = config.parameters;
    const lw = config.parameters.lineWidth ?? 1.25, hy = height * horizonY, vx = width * (0.5 + (config.parameters.vanishX ?? 0));
    const light = isLightHex(config.canvas.background), p0 = paletteRgb[0], ac = samplePalette(paletteRgb, 0.45), dp = samplePalette(paletteRgb, 0.9), rf = Math.max(0.7, Math.min(2, width / 1000));
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    const sky = ctx.createLinearGradient(0, Math.max(0, hy - height * 0.45), 0, hy); sky.addColorStop(0, rgba(ac, 0)); sky.addColorStop(1, rgba(ac, light ? 0.2 : 0.28)); ctx.fillStyle = sky; ctx.fillRect(0, 0, width, hy);
    if ((config.parameters.showStars ?? true) && !light) { ctx.fillStyle = rgba(p0, 0.6); for (let i = 0; i < stars.length; i++) { ctx.globalAlpha = 0.35 + 0.35 * Math.sin(elapsed * 0.9 + i * 2.1); ctx.beginPath(); ctx.arc(stars[i][0] * width, stars[i][1] * hy, stars[i][2] * rf, 0, Math.PI * 2); ctx.fill(); } ctx.globalAlpha = 1; }
    if (sunRadius > 0.01) {
      const sr = Math.min(width, height) * sunRadius, sy = hy - sr * 0.34, sg = ctx.createLinearGradient(vx, sy - sr, vx, hy); sg.addColorStop(0, rgba(p0, 0.95)); sg.addColorStop(0.55, rgba(ac, 0.92)); sg.addColorStop(1, rgba(dp, 0.75));
      ctx.save(); ctx.beginPath(); ctx.arc(vx, sy, sr, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = sg; ctx.fillRect(vx - sr, sy - sr, sr * 2, sr * 2);
      if (config.parameters.showSunBands ?? true) { ctx.fillStyle = config.canvas.background; for (let b = 0; b < 6; b++) { const f = (b + 1) / 7; ctx.fillRect(vx - sr, sy + f * sr * 0.92, sr * 2, sr * (0.018 + f * 0.065)); } }
      ctx.restore();
    }
    if (ridgeHeight > 0.02) { ctx.beginPath(); ctx.moveTo(0, hy); for (let i = 0; i <= 84; i++) { const u = i / 84, v = Math.pow(Math.abs(u - 0.5) * 2, 1.35); ctx.lineTo(u * width, hy - Math.abs(noise(u * 4.5 + 0.5, 1.7, 3)) * ridgeHeight * height * 0.28 * (0.28 + v)); } ctx.lineTo(width, hy); ctx.closePath(); ctx.fillStyle = config.canvas.background; ctx.fill(); ctx.strokeStyle = rgba(ac, 0.68); ctx.lineWidth = lw * rf * 0.9; ctx.stroke(); }
    const gh = Math.max(1, height - hy); ctx.strokeStyle = rgba(ac, 0.62); ctx.lineWidth = lw * rf; ctx.beginPath();
    const half = Math.ceil(gridDensity * 0.85); for (let i = -half; i <= half; i++) { ctx.moveTo(vx, hy); ctx.lineTo(vx + (i / Math.max(1, gridDensity * 0.28)) * width * fov * 0.48, height); } ctx.stroke();
    const scroll = (elapsed * 0.42) % 1;
    for (let r = 0; r < gridDensity; r++) { const persp = Math.pow((r + scroll) / gridDensity, 2.35), y = hy + persp * gh; ctx.strokeStyle = rgba(p0, 0.16 + persp * 0.72); ctx.lineWidth = lw * rf * (0.45 + persp * 0.85); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "prism-beams":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x85ebca6b), paletteRgb = config.palette.map(parseHex), bc = config.parameters.beamCount;
  const beams = Array.from({ length: bc }, (_, i) => ({ off: (i / Math.max(1, bc - 1) - 0.5) * 1.15 + (rand() - 0.5) * 0.14, ws: 0.58 + rand() * 0.92, ss: 0.5 + rand() * 0.9, ph: rand() * Math.PI * 2, aj: (rand() - 0.5) * 0.9, col: samplePalette(paletteRgb, bc <= 1 ? 0 : i / (bc - 1)) }));
  const dust = Array.from({ length: config.parameters.dustCount ?? 40 }, () => ({ x: rand(), y: rand(), vx: (rand() - 0.5) * 0.018, vy: -0.008 - rand() * 0.02, r: 0.7 + rand() * 2.1, ph: rand() * Math.PI * 2 }));
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { angle, beamWidth, dispersion, intensity } = config.parameters, diag = Math.hypot(width, height), light = isLightHex(config.canvas.background), fan = config.parameters.fanSpread ?? 14;
    ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = light ? "source-over" : "lighter";
    for (const b of beams) {
      const bw = Math.max(12, diag * beamWidth * b.ws), a = Math.min(0.95, 0.34 * intensity * (0.72 + 0.28 * Math.sin(elapsed * 0.9 * b.ss + b.ph * 1.4)));
      ctx.save(); ctx.translate(width * (0.5 + b.off + Math.sin(elapsed * 0.65 * b.ss + b.ph) * 0.065), height * 0.5); ctx.rotate(((angle + b.aj * fan) * Math.PI) / 180);
      if (dispersion > 0.05 && !light) { const sh = bw * 0.22 * dispersion, lg = ctx.createLinearGradient(-bw * 0.6 - sh, 0, bw * 0.4 - sh, 0); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.5, rgba(b.col, a * 0.35)); lg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = lg; ctx.fillRect(-bw - sh, -diag, bw * 2, diag * 2); }
      const g = ctx.createLinearGradient(-bw * 0.5, 0, bw * 0.5, 0); g.addColorStop(0, rgba(b.col, 0)); g.addColorStop(0.5, rgba(b.col, a)); g.addColorStop(1, rgba(b.col, 0)); ctx.fillStyle = g; ctx.fillRect(-bw * 0.5, -diag, bw, diag * 2); ctx.restore();
    }
    if (config.parameters.showSourceGlow ?? true) { const oc = beams[0] ? beams[0].col : { r: 220, g: 228, b: 255 }, sx = width * (0.5 + Math.sin((angle * Math.PI) / 180) * 0.35), sp = ctx.createRadialGradient(sx, -height * 0.08, 0, sx, -height * 0.08, Math.max(width, height) * 0.72); sp.addColorStop(0, rgba(oc, intensity * (light ? 0.2 : 0.34))); sp.addColorStop(1, rgba(oc, 0)); ctx.fillStyle = sp; ctx.fillRect(0, 0, width, height); }
    const dc = beams[Math.min(1, beams.length - 1)].col, rf = Math.max(0.7, Math.min(2, width / 1000));
    for (const m of dust) { ctx.fillStyle = rgba(dc, (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(elapsed * 1.5 + m.ph))) * Math.min(0.85, 0.48 * intensity)); ctx.beginPath(); ctx.arc(m.x * width, m.y * height, m.r * rf, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalCompositeOperation = "source-over";
  };
  draw();
  return { accumulates: false, update(dt) { const s = Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; elapsed += s; for (const m of dust) { m.x = (m.x + m.vx * s + 1) % 1; m.y = (m.y + m.vy * s + 1) % 1; } }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "starfield-warp":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x94d049bb), paletteRgb = config.palette.map(parseHex), n = config.parameters.starCount;
  const sx = new Float32Array(n), sy = new Float32Array(n), sz = new Float32Array(n), ci = new Uint16Array(n);
  const colors = Array.from({ length: 12 }, (_, i) => samplePalette(paletteRgb, i / 11));
  const spawn = (i, rDepth) => { const a = rand() * Math.PI * 2, r = (0.04 + Math.sqrt(rand()) * 1.15) * config.parameters.spread; sx[i] = Math.cos(a) * r; sy[i] = Math.sin(a) * r; sz[i] = rDepth ? 0.06 + rand() * 0.94 : 1; ci[i] = Math.floor(rand() * 12); };
  for (let i = 0; i < n; i++) spawn(i, true);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height);
  const draw = () => {
    const cx = width * (0.5 + (config.parameters.focusX ?? 0)), cy = height * (0.5 + (config.parameters.focusY ?? 0)), fov = Math.max(width, height) * 0.52, rf = Math.max(0.65, Math.min(2, width / 1100));
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    if (config.parameters.coreGlow ?? true) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.38); g.addColorStop(0, rgba(samplePalette(paletteRgb, 0.35), 0.2)); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, width, height); }
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const z = sz[i], tz = Math.min(1.15, z + 0.032 * config.parameters.streakLength * config.parameters.speed);
      const x1 = cx + (sx[i] / z) * fov, y1 = cy + (sy[i] / z) * fov, d = Math.max(0, Math.min(1, 1 - z));
      ctx.strokeStyle = rgba(colors[ci[i]], Math.min(1, d * d * 1.15 + 0.08)); ctx.lineWidth = Math.max(0.5, config.parameters.starSize * rf * (0.35 + d * 1.1));
      ctx.beginPath(); ctx.moveTo(cx + (sx[i] / tz) * fov, cy + (sy[i] / tz) * fov); ctx.lineTo(x1, y1); ctx.stroke();
    }
  };
  draw();
  return { accumulates: false, update(dt) { const c = Math.min(Math.max(dt, 0.001), 0.05), dz = c * config.parameters.speed * 0.42, tw = (config.parameters.twist ?? 0) * c * 0.45, ct = Math.cos(tw), st = Math.sin(tw); for (let i = 0; i < n; i++) { if (tw) { const x = sx[i], y = sy[i]; sx[i] = x * ct - y * st; sy[i] = x * st + y * ct; } sz[i] -= dz; if (sz[i] <= 0.025) spawn(i, false); } }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "circuit-traces":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x7f4a7c15), paletteRgb = config.palette.map(parseHex);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const cols = Math.max(6, Math.floor(width / Math.max(12, config.parameters.gridSize))), rows = Math.max(6, Math.floor(height / Math.max(12, config.parameters.gridSize)));
  const dirs = (config.parameters.diagonalMode ?? true) ? [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]] : [[1,0],[-1,0],[0,1],[0,-1]];
  const traces = [];
  for (let i = 0; i < config.parameters.traceCount; i++) {
    let gx = Math.floor(rand() * cols), gy = Math.floor(rand() * rows), dI = Math.floor(rand() * dirs.length);
    const pts = [{ x: (gx + 0.5) / cols, y: (gy + 0.5) / rows }];
    for (let s = 0; s < 4 + Math.floor(rand() * 7); s++) { if (rand() < 0.55) dI = Math.floor(rand() * dirs.length); const d = dirs[dI], len = 1 + Math.floor(rand() * 4), nx = Math.max(0, Math.min(cols - 1, gx + d[0] * len)), ny = Math.max(0, Math.min(rows - 1, gy + d[1] * len)); if (nx !== gx || ny !== gy) { gx = nx; gy = ny; pts.push({ x: (gx + 0.5) / cols, y: (gy + 0.5) / rows }); } }
    if (pts.length < 2) continue; const cum = [0]; let tot = 0; for (let k = 1; k < pts.length; k++) { tot += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y); cum.push(tot); }
    if (tot >= 0.05) traces.push({ pts, cum, tot, ss: 0.45 + rand() * 0.9, ph: rand(), col: samplePalette(paletteRgb, i / Math.max(1, config.parameters.traceCount - 1)) });
  }
  const samplePt = (tr, dist) => { const c = Math.max(0, Math.min(tr.tot, dist)); for (let i = 1; i < tr.cum.length; i++) if (c <= tr.cum[i]) { const t = (c - tr.cum[i - 1]) / Math.max(1e-5, tr.cum[i] - tr.cum[i - 1]), a = tr.pts[i - 1], b = tr.pts[i]; return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; } return tr.pts[tr.pts.length - 1]; };
  const draw = () => {
    const rf = Math.max(0.7, Math.min(2, width / 1100)), ba = config.parameters.baseAlpha ?? 0.2, nr = config.parameters.nodeRadius ?? 3.6, lw = config.parameters.lineWidth;
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height); ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const tr of traces) {
      ctx.beginPath(); ctx.moveTo(tr.pts[0].x * width, tr.pts[0].y * height); for (let k = 1; k < tr.pts.length; k++) ctx.lineTo(tr.pts[k].x * width, tr.pts[k].y * height);
      ctx.strokeStyle = rgba(tr.col, ba); ctx.lineWidth = Math.max(0.7, lw * rf); ctx.stroke();
      const hd = ((elapsed * 0.28 * tr.ss + tr.ph) % 1.35) * tr.tot, td = hd - tr.tot * config.parameters.pulseLength;
      if (hd > 0 && td < tr.tot) { const s = Math.max(0, td), e = Math.min(tr.tot, hd), p0 = samplePt(tr, s); ctx.beginPath(); ctx.moveTo(p0.x * width, p0.y * height); for (let k = 1; k <= 10; k++) { const p = samplePt(tr, s + ((e - s) * k) / 10); ctx.lineTo(p.x * width, p.y * height); } ctx.strokeStyle = rgba(tr.col, 0.92); ctx.lineWidth = Math.max(1.2, lw * rf * 1.65); ctx.stroke(); const tip = samplePt(tr, e); if (config.parameters.glowNodes ?? true) { ctx.fillStyle = rgba(tr.col, 0.28); ctx.beginPath(); ctx.arc(tip.x * width, tip.y * height, nr * rf * 2.1, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = rgba(tr.col, 0.98); ctx.beginPath(); ctx.arc(tip.x * width, tip.y * height, nr * rf * 0.72, 0, Math.PI * 2); ctx.fill(); }
      for (const ep of [tr.pts[0], tr.pts[tr.pts.length - 1]]) { ctx.fillStyle = config.canvas.background; ctx.strokeStyle = rgba(tr.col, Math.min(1, ba + 0.35)); ctx.lineWidth = Math.max(1, lw * rf * 0.9); ctx.beginPath(); ctx.arc(ep.x * width, ep.y * height, nr * rf, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "metaballs":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0xd6e8feb8), bg = parseHex(config.canvas.background), paletteRgb = config.palette.map(parseHex), n = config.parameters.blobCount;
  const bx = new Float32Array(n), by = new Float32Array(n), bvx = new Float32Array(n), bvy = new Float32Array(n), br = new Float32Array(n), sr = new Uint8Array(n), sg = new Uint8Array(n), sb = new Uint8Array(n);
  for (let i = 0; i < n; i++) { bx[i] = 0.22 + rand() * 0.56; by[i] = 0.22 + rand() * 0.56; const a = rand() * Math.PI * 2, sp = 0.08 + rand() * 0.14; bvx[i] = Math.cos(a) * sp; bvy[i] = Math.sin(a) * sp; br[i] = 0.72 + rand() * 0.58; const c = samplePalette(paletteRgb, n <= 1 ? 0 : i / (n - 1)); sr[i] = c.r; sg[i] = c.g; sb[i] = c.b; }
  const off = document.createElement("canvas"), oCtx = off.getContext("2d"); let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), bw = 140, bh = 105, img = null;
  const rebuild = () => { const sc = config.parameters.resolution ?? 0.2, ratio = height / Math.max(1, width); bw = Math.max(56, Math.min(240, Math.round(width * sc))); bh = Math.max(42, Math.min(Math.round(240 * ratio), Math.round(bw * ratio))); off.width = bw; off.height = bh; img = oCtx.createImageData(bw, bh); };
  rebuild();
  const draw = () => {
    const { blobRadius, threshold, softness } = config.parameters, style = config.parameters.renderStyle ?? "liquid", asp = bw / Math.max(1, bh), invS = 1 / Math.max(0.03, softness), d = img.data;
    for (let py = 0; py < bh; py++) for (let px = 0; px < bw; px++) {
      const ux = ((px + 0.5) / bw) * asp, uy = (py + 0.5) / bh; let f = 0, cr = 0, cg = 0, cb = 0;
      for (let i = 0; i < n; i++) { const dx = ux - bx[i] * asp, dy = uy - by[i], r = blobRadius * br[i], c = (r * r) / (dx * dx + dy * dy + 0.0025); f += c; cr += sr[i] * c; cg += sg[i] * c; cb += sb[i] * c; }
      const iv = 1 / Math.max(0.0001, f), mr = cr * iv, mg = cg * iv, mb = cb * iv, o = (py * bw + px) * 4;
      const iso = Math.max(0, Math.min(1, (f - threshold + softness) * invS * 0.5)), band = style === "outline" ? Math.max(0, 1 - Math.abs(f - threshold) * invS * 2.2) : iso;
      d[o] = Math.min(255, Math.max(0, bg.r + (mr - bg.r) * band)); d[o + 1] = Math.min(255, Math.max(0, bg.g + (mg - bg.g) * band)); d[o + 2] = Math.min(255, Math.max(0, bg.b + (mb - bg.b) * band)); d[o + 3] = 255;
    }
    oCtx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, width, height);
    if (config.parameters.showSites ?? false) { ctx.fillStyle = "rgba(255,255,255,0.6)"; const r = Math.max(1.5, width * 0.0025); ctx.beginPath(); for (let i = 0; i < n; i++) { const x = sx[i] * width, y = sy[i] * height; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); } ctx.fill(); }
  };
  draw();
  return { accumulates: false, update(dt) { const s = Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed, pull = (config.parameters.orbitPull ?? 0.35) * s * 0.4; for (let i = 0; i < n; i++) { bvx[i] += (0.5 - bx[i]) * pull; bvy[i] += (0.5 - by[i]) * pull; bx[i] += bvx[i] * s; by[i] += bvy[i] * s; if (bx[i] < 0.12 || bx[i] > 0.88) { bx[i] = Math.min(0.88, Math.max(0.12, bx[i])); bvx[i] *= -1; } if (by[i] < 0.12 || by[i] > 0.88) { by[i] = Math.min(0.88, Math.max(0.12, by[i])); bvy[i] *= -1; } } }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; rebuild(); draw(); } };
}`;

    case "rain-bokeh":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x2c1b3c6d), paletteRgb = config.palette.map(parseHex);
  const drops = Array.from({ length: config.parameters.dropCount }, () => { const z = 0.25 + rand() * 0.75; return { x: rand(), y: rand(), z, sp: 0.45 + z * 0.85 }; });
  const bokeh = Array.from({ length: config.parameters.bokehCount }, (_, i) => ({ x: rand(), y: 0.1 + rand() * 0.78, r: 0.04 + rand() * 0.11, vx: (rand() - 0.5) * 0.015, vy: (rand() - 0.5) * 0.008, ph: rand() * Math.PI * 2, col: samplePalette(paletteRgb, i / Math.max(1, config.parameters.bokehCount - 1)) }));
  const ripples = Array.from({ length: 12 }, () => ({ x: rand(), y: 0.76 + rand() * 0.2, t: rand() * 2.2, period: 1.4 + rand() * 1.4 }));
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const maxDim = Math.max(width, height), rf = Math.max(0.7, Math.min(2, width / 1000)), ang = (config.parameters.windAngle * Math.PI) / 180, dxN = Math.sin(ang), dyN = Math.cos(ang), rCol = paletteRgb[0], op = config.parameters.rainOpacity ?? 0.55, light = isLightHex(config.canvas.background), fogAmt = config.parameters.fogAmount ?? 0.25;
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = light ? "source-over" : "screen";
    for (const b of bokeh) { const r = Math.max(10, b.r * maxDim * (config.parameters.bokehSize ?? 1)), p = 0.72 + 0.28 * Math.sin(elapsed * 0.8 + b.ph), g = ctx.createRadialGradient(b.x * width, b.y * height, r * 0.2, b.x * width, b.y * height, r); g.addColorStop(0, rgba(b.col, 0.2 * p)); g.addColorStop(0.78, rgba(b.col, 0.28 * p)); g.addColorStop(1, rgba(b.col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x * width, b.y * height, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalCompositeOperation = "source-over";
    if (fogAmt > 0.01) { const fg = ctx.createLinearGradient(0, height * 0.45, 0, height); fg.addColorStop(0, rgba(rCol, 0)); fg.addColorStop(1, rgba(rCol, fogAmt * (light ? 0.22 : 0.2))); ctx.fillStyle = fg; ctx.fillRect(0, height * 0.45, width, height * 0.55); }
    if (config.parameters.showRipples ?? true) { ctx.lineWidth = Math.max(0.8, 1.1 * rf); for (const rp of ripples) { const p = rp.t / rp.period, rx = (8 + p * 46) * rf; ctx.strokeStyle = rgba(rCol, (1 - p) * op * 0.45); ctx.beginPath(); ctx.ellipse(rp.x * width, rp.y * height, rx, rx * 0.28, 0, 0, Math.PI * 2); ctx.stroke(); } }
    ctx.lineCap = "round";
    for (const d of drops) { const len = config.parameters.dropLength * d.z * rf; ctx.strokeStyle = rgba(rCol, op * (0.28 + d.z * 0.72)); ctx.lineWidth = Math.max(0.6, (0.65 + d.z * 1.15) * rf); ctx.beginPath(); ctx.moveTo(d.x * width, d.y * height); ctx.lineTo(d.x * width + dxN * len, d.y * height + dyN * len); ctx.stroke(); }
  };
  draw();
  return { accumulates: false, update(dt) { const s = Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; elapsed += s; const wS = Math.tan((config.parameters.windAngle * Math.PI) / 180); for (const d of drops) { d.y += d.sp * s; d.x += wS * d.sp * s * 0.55; if (d.y > 1.08) { d.y = -0.1; d.x = ((d.x + 0.173) % 1 + 1) % 1; } } for (const b of bokeh) { b.x = (b.x + b.vx * s + 1) % 1; b.y = (b.y + b.vy * s + 1) % 1; } for (const rp of ripples) rp.t = (rp.t + s) % rp.period; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "silk-lissajous":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const rand = createPrng(config.seed ^ 0x5be0cd19), baseD = rand() * Math.PI * 2, paletteRgb = config.palette.map(parseHex);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const draw = () => {
    const { curveCount, freqA, freqB, radiusScale, strokeWidth } = config.parameters;
    const ps = config.parameters.phaseShift ?? 0.14, segs = config.parameters.segments ?? 220, sym = config.parameters.symmetry ?? 2, sa = config.parameters.strokeAlpha ?? 0.42;
    const rx = Math.min(width, height) * radiusScale * 1.12, ry = Math.min(width, height) * radiusScale * 0.92, rf = Math.max(0.65, Math.min(2, width / 1000));
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height); ctx.lineWidth = Math.max(0.4, strokeWidth * rf);
    for (let m = 0; m < sym; m++) {
      ctx.save(); ctx.translate(width * 0.5, height * 0.5); ctx.rotate((m / sym) * Math.PI);
      for (let c = 0; c < curveCount; c++) {
        const u = curveCount <= 1 ? 0 : c / (curveCount - 1), d = baseD + elapsed * 0.35 + c * ps, rot = elapsed * 0.12 + c * 0.015, cr = Math.cos(rot), sr = Math.sin(rot);
        ctx.strokeStyle = rgba(samplePalette(paletteRgb, u), sa * (0.38 + 0.62 * (1 - u))); ctx.beginPath();
        for (let s = 0; s <= segs; s++) { const t = (s / segs) * Math.PI * 2, x0 = Math.sin(freqA * t + d) * rx * (0.72 + u * 0.34), y0 = Math.sin(freqB * t) * ry * (0.72 + u * 0.34); const x = x0 * cr - y0 * sr, y = x0 * sr + y0 * cr; if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.restore();
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;

    case "hex-pulse":
      return `function createRenderer(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { update() {}, render() {}, resize() {} };
  const noise = createNoise2D(config.seed ^ 0x9e3779b1), paletteRgb = config.palette.map(parseHex);
  let width = Math.max(1, canvas.width), height = Math.max(1, canvas.height), elapsed = 0;
  const drawHex = (cx, cy, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); };
  const draw = () => {
    const { hexSize, waveFreq, gap, glowStrength } = config.parameters, style = config.parameters.tileStyle ?? "bevel", type = config.parameters.waveType ?? "radial", ba = config.parameters.baseAlpha ?? 0.14;
    const r = Math.max(12, hexSize * Math.max(0.7, Math.min(1.8, width / 1000))), dx = Math.sqrt(3) * r, dy = 1.5 * r, maxD = Math.max(1, Math.hypot(width, height) * 0.52), t = elapsed * 1.45;
    ctx.fillStyle = config.canvas.background; ctx.fillRect(0, 0, width, height); ctx.lineWidth = Math.max(0.6, config.parameters.lineWidth ?? 1.25);
    for (let row = -1; row < Math.ceil(height / dy) + 2; row++) for (let col = -1; col < Math.ceil(width / dx) + 2; col++) {
      const x = col * dx + ((row & 1) ? dx * 0.5 : 0), y = row * dy;
      const v = type === "scan" ? Math.sin((x / width + y / height) * waveFreq * 6.2 - t) * 0.5 + 0.5 : type === "noise" ? noise((x / width) * waveFreq * 2.4 + t * 0.12, (y / height) * waveFreq * 2.4 - t * 0.08, 2) * 0.5 + 0.5 : Math.sin((Math.hypot(x - width * 0.5, y - height * 0.5) / maxD) * waveFreq * 7.2 - t) * 0.5 + 0.5;
      const c = Math.max(0, Math.min(1, v)), tr = Math.max(4, r * (1 - gap) * (style === "bevel" ? 0.86 + c * 0.14 : 1)), rgb = samplePalette(paletteRgb, c), a = ba + c * glowStrength * 0.72;
      drawHex(x, y, tr); if (style !== "outline") { ctx.fillStyle = rgba(rgb, Math.min(0.92, a * (style === "bevel" ? 0.6 : 1))); ctx.fill(); } if (style !== "filled") { ctx.strokeStyle = rgba(rgb, Math.min(1, a + 0.18)); ctx.stroke(); }
    }
  };
  draw();
  return { accumulates: false, update(dt) { elapsed += Math.min(Math.max(dt, 0.001), 0.05) * config.parameters.speed; }, render: draw, resize(nw, nh) { width = Math.max(1, nw); height = Math.max(1, nh); canvas.width = width; canvas.height = height; draw(); } };
}`;
  }
}

function buildMountHelper(respectReducedMotion: boolean): string {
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

  const prefersReduced = ${respectReducedMotion ? 'window.matchMedia("(prefers-reduced-motion: reduce)").matches' : "false"};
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
  const includeFx = options.includeFx ?? true;
  const respectReducedMotion = options.respectReducedMotion ?? true;

  if (options.format === "json") {
    const code = `${JSON.stringify(config, null, 2)}\n`;
    return {
      code,
      filename: `vexel-${config.algorithm}-${config.seed}.json`,
      mimeType: "application/json;charset=utf-8",
      lineCount: code.split("\n").length,
      bytes: new TextEncoder().encode(code).byteLength,
    };
  }

  const runtime = buildCoreRuntime(config);
  const fx = resolveFinishFx(config.fx);
  const hasFx = includeFx && !isDefaultFinishFx(fx);
  const filterCss = hasFx ? buildFinishCssFilter(fx) : "none";
  const transformCss = hasFx ? buildMirrorCssTransform(fx) : "none";

  let code: string;
  let filename: string;
  let mimeType: string;

  const cssBlendMode = toCssBlendMode(fx.blendMode);
  const primaryHex = config.palette[0] ?? "#8fa2ff";
  const grainBg =
    "repeating-radial-gradient(circle at 17% 32%, rgba(255,255,255,0.6) 0 0.7px, transparent 0.8px 2px), repeating-radial-gradient(circle at 83% 68%, rgba(0,0,0,0.6) 0 0.7px, transparent 0.8px 2px)";

  if (options.format === "react") {
    const blendPart =
      hasFx && fx.blendMode !== "source-over" ? [`mixBlendMode: "${cssBlendMode}"`] : [];
    const positionParts = [
      `position: "${placement === "fixed" ? "fixed" : "absolute"}"`,
      `inset: 0`,
      `width: "100%"`,
      `height: "100%"`,
      ...(placement === "fixed" ? [`zIndex: -10`] : []),
      `pointerEvents: "none"`,
      `display: "block"`,
      `backgroundColor: "${config.canvas.background}"`,
      ...(hasFx && fx.opacity < 1 ? [`opacity: ${fx.opacity}`] : []),
      ...blendPart,
      ...(hasFx && filterCss !== "none" ? [`filter: "${filterCss}"`] : []),
      ...(hasFx && transformCss !== "none" ? [`transform: "${transformCss}"`] : []),
    ];

    const glowOverlay =
      hasFx && fx.glow > 0.01
        ? `\n      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(circle, ${primaryHex} 0%, transparent 65%)", opacity: ${(fx.glow * 0.35).toFixed(3)}, mixBlendMode: "screen" }} />`
        : "";
    const vigOverlay =
      hasFx && fx.vignette > 0.01
        ? `\n      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(circle, rgba(0,0,0,0) 32%, rgba(0,0,0,${fx.vignette.toFixed(2)}) 100%)" }} />`
        : "";
    const scanOverlay =
      hasFx && fx.scanlines > 0.01
        ? `\n      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "repeating-linear-gradient(to bottom, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 0px, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 1px, transparent 1px, transparent 4px)" }} />`
        : "";
    const grainOverlay =
      hasFx && fx.grain > 0.005
        ? `\n      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: ${fx.grain.toFixed(3)}, backgroundImage: "${grainBg}", backgroundSize: "5px 5px", mixBlendMode: "overlay" }} />`
        : "";

    const hasOverlays = Boolean(glowOverlay || vigOverlay || scanOverlay || grainOverlay);
    const canvasNode = `<canvas ref={canvasRef} aria-hidden="true" className={className} style={{ ${positionParts.join(", ")} }} />`;
    const bodyJsx = hasOverlays
      ? `<div aria-hidden="true" style={{ position: "${placement === "fixed" ? "fixed" : "absolute"}", inset: 0, overflow: "hidden", pointerEvents: "none"${placement === "fixed" ? ", zIndex: -10" : ""} }}>
      <canvas ref={canvasRef} aria-hidden="true" className={className} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", backgroundColor: "${config.canvas.background}"${hasFx && fx.opacity < 1 ? `, opacity: ${fx.opacity}` : ""}${blendPart.length > 0 ? `, ${blendPart[0]}` : ""}${hasFx && filterCss !== "none" ? `, filter: "${filterCss}"` : ""}${hasFx && transformCss !== "none" ? `, transform: "${transformCss}"` : ""} }} />${glowOverlay}${vigOverlay}${scanOverlay}${grainOverlay}
    </div>`
      : canvasNode;

    code = `// Generated by Vexel Studio — ${config.algorithm} (seed ${config.seed})
// Drop into any React or Next.js project. Zero external dependencies.
// @ts-nocheck — compact Canvas 2D runtime generated for portability
"use client";

import { useEffect, useRef } from "react";

${runtime}

${buildMountHelper(respectReducedMotion).replace(/^export /, "")}

export function ${componentName}({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return mountFluxBackground(canvas);
  }, []);

  return (
    ${bodyJsx}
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

${buildMountHelper(respectReducedMotion)}
`;
    filename = `flux-${config.algorithm}-${config.seed}.js`;
    mimeType = "application/javascript;charset=utf-8";
  } else {
    const positionCss = [
      placement === "fixed"
        ? "position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1;"
        : "position: absolute; inset: 0; width: 100%; height: 100%;",
      ...(hasFx && fx.opacity < 1 ? [`opacity: ${fx.opacity};`] : []),
      ...(hasFx && fx.blendMode !== "source-over" ? [`mix-blend-mode: ${cssBlendMode};`] : []),
      ...(hasFx && filterCss !== "none" ? [`filter: ${filterCss};`] : []),
      ...(hasFx && transformCss !== "none" ? [`transform: ${transformCss};`] : []),
    ].join(" ");
    const overlayPos = `position: ${placement === "fixed" ? "fixed" : "absolute"}; inset: 0; pointer-events: none; z-index: ${placement === "fixed" ? -1 : 0};`;

    code = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Vexel Background — ${config.algorithm} #${config.seed}</title>
  <style>
    html, body { margin: 0; min-height: 100%; background: ${config.canvas.background}; }
    #flux-bg { ${positionCss} display: block; pointer-events: none; }${hasFx && fx.glow > 0.01 ? `\n    #flux-glow { ${overlayPos} background: radial-gradient(circle, ${primaryHex} 0%, transparent 65%); opacity: ${(fx.glow * 0.35).toFixed(3)}; mix-blend-mode: screen; }` : ""}${hasFx && fx.vignette > 0.01 ? `\n    #flux-vignette { ${overlayPos} background: radial-gradient(circle, rgba(0,0,0,0) 32%, rgba(0,0,0,${fx.vignette.toFixed(2)}) 100%); }` : ""}${hasFx && fx.scanlines > 0.01 ? `\n    #flux-scanlines { ${overlayPos} background-image: repeating-linear-gradient(to bottom, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 0px, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 1px, transparent 1px, transparent 4px); }` : ""}${hasFx && fx.grain > 0.005 ? `\n    #flux-grain { ${overlayPos} opacity: ${fx.grain.toFixed(3)}; background-image: ${grainBg}; background-size: 5px 5px; mix-blend-mode: overlay; }` : ""}
  </style>
</head>
<body>
  <canvas id="flux-bg" aria-hidden="true"></canvas>${hasFx && fx.glow > 0.01 ? `\n  <div id="flux-glow" aria-hidden="true"></div>` : ""}${hasFx && fx.vignette > 0.01 ? `\n  <div id="flux-vignette" aria-hidden="true"></div>` : ""}${hasFx && fx.scanlines > 0.01 ? `\n  <div id="flux-scanlines" aria-hidden="true"></div>` : ""}${hasFx && fx.grain > 0.005 ? `\n  <div id="flux-grain" aria-hidden="true"></div>` : ""}
  <!-- Place your site content here -->

  <script>
    (() => {
${runtime.split("\n").map((line) => `      ${line}`).join("\n")}

${buildMountHelper(respectReducedMotion).replace(/^export /, "").split("\n").map((line) => `      ${line}`).join("\n")}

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
