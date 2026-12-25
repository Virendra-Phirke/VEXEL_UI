import type { ArtworkConfig, ParticlesConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng, SeededNoise2D } from "@/engine/prng";
import {
  parseHexColor,
  rgbToRgbaString,
  samplePaletteRgb,
  type RgbColor,
} from "@/engine/color";

const MAX_LINKS_PER_PARTICLE = 8;
const MAX_LINKABLE_PARTICLES = 1600;

export class ParticleSystemAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = true;

  private ctx: CanvasRenderingContext2D | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private config: ParticlesConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private paletteRgb: RgbColor[] = [];
  private bgRgb: RgbColor = { r: 8, g: 8, b: 10 };
  private width = 1;
  private height = 1;
  private resFactor = 1;
  private elapsed = 0;
  private needsInitialFill = true;

  private x = new Float32Array(0);
  private y = new Float32Array(0);
  private vx = new Float32Array(0);
  private vy = new Float32Array(0);
  private radius = new Float32Array(0);
  private colorIdx = new Uint16Array(0);
  private dotColors: string[] = [];

  // Pre-allocated zero-GC scratch buffers
  private gridHead = new Int32Array(0);
  private gridNext = new Int32Array(0);
  private colorHead = new Int32Array(0);
  private colorNext = new Int32Array(0);
  private tierEdgesA: Int32Array[] = [new Int32Array(0), new Int32Array(0), new Int32Array(0)];
  private tierEdgesB: Int32Array[] = [new Int32Array(0), new Int32Array(0), new Int32Array(0)];
  private tierCounts = new Int32Array(3);
  private linkStrokeStyles: string[] = ["", "", ""];

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "particles") {
      throw new Error(
        `ParticleSystemAlgorithm received mismatched algorithm: ${config.algorithm}`,
      );
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.resFactor = Math.max(0.75, Math.min(2.2, this.width / 1000));
    this.noise = new SeededNoise2D(config.seed ^ 0x517cc1b7);
    this.rebuildPalette(config);
    this.elapsed = 0;
    this.needsInitialFill = true;

    const rand = createPrng(config.seed);
    const count = config.parameters.particleCount;

    this.x = new Float32Array(count);
    this.y = new Float32Array(count);
    this.vx = new Float32Array(count);
    this.vy = new Float32Array(count);
    this.radius = new Float32Array(count);
    this.colorIdx = new Uint16Array(count);
    this.gridNext = new Int32Array(count);
    this.colorNext = new Int32Array(count);

    const maxEdgeCap = Math.min(count, MAX_LINKABLE_PARTICLES) * MAX_LINKS_PER_PARTICLE;
    this.tierEdgesA = [
      new Int32Array(maxEdgeCap),
      new Int32Array(maxEdgeCap),
      new Int32Array(maxEdgeCap),
    ];
    this.tierEdgesB = [
      new Int32Array(maxEdgeCap),
      new Int32Array(maxEdgeCap),
      new Int32Array(maxEdgeCap),
    ];

    const cx = this.width / 2;
    const cy = this.height / 2;
    const spread = Math.min(this.width, this.height) * 0.48;

    for (let i = 0; i < count; i++) {
      if (rand() < 0.55) {
        const theta = rand() * Math.PI * 2;
        const r = spread * (0.2 + Math.sqrt(rand()) * 0.8);
        this.x[i] = cx + Math.cos(theta) * r;
        this.y[i] = cy + Math.sin(theta) * r;
        const tangent = (rand() < 0.5 ? 1 : -1) * (0.25 + rand() * 0.55);
        this.vx[i] = -Math.sin(theta) * tangent;
        this.vy[i] = Math.cos(theta) * tangent;
      } else {
        this.x[i] = rand() * this.width;
        this.y[i] = rand() * this.height;
        this.vx[i] = (rand() - 0.5) * 0.85;
        this.vy[i] = (rand() - 0.5) * 0.85;
      }
      this.radius[i] = 0.7 + Math.pow(rand(), 2) * 2.4;
      this.colorIdx[i] = Math.floor(rand() * this.dotColors.length);
    }

    this.fillBackground(1);
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "particles") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.particleCount !== this.config.parameters.particleCount
    ) {
      return false;
    }

    const prevBg = this.config.canvas.background;
    const prevColorCount = this.dotColors.length;
    this.config = nextConfig;
    this.rebuildPalette(nextConfig);

    if (this.dotColors.length !== prevColorCount) {
      const count = nextConfig.parameters.particleCount;
      for (let i = 0; i < count; i++) {
        this.colorIdx[i] = this.colorIdx[i]! % this.dotColors.length;
      }
    }

    if (nextConfig.canvas.background !== prevBg) {
      this.needsInitialFill = true;
    }
    return true;
  }

  private rebuildPalette(config: ParticlesConfig): void {
    this.bgRgb = parseHexColor(config.canvas.background);
    this.paletteRgb = config.palette.map(parseHexColor);
    const paletteLen = Math.max(1, this.paletteRgb.length);
    const colorCount = Math.max(12, paletteLen * 3);
    this.dotColors = Array.from({ length: colorCount }, (_, i) => {
      const rgb = samplePaletteRgb(this.paletteRgb, i / Math.max(1, colorCount - 1));
      return rgbToRgbaString(rgb, 0.92);
    });
    if (this.colorHead.length !== colorCount) {
      this.colorHead = new Int32Array(colorCount);
    }

    const primaryRgb = this.paletteRgb[0] ?? { r: 160, g: 180, b: 255 };
    const secondaryRgb =
      this.paletteRgb[Math.min(1, this.paletteRgb.length - 1)] ?? primaryRgb;
    this.linkStrokeStyles = [
      rgbToRgbaString(primaryRgb, 0.06),
      rgbToRgbaString(primaryRgb, 0.14),
      rgbToRgbaString(secondaryRgb, 0.28),
    ];
  }

  private fillBackground(alpha: number): void {
    if (!this.ctx || !this.config) return;
    this.ctx.fillStyle =
      alpha >= 1
        ? this.config.canvas.background
        : rgbToRgbaString(this.bgRgb, alpha);
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  update(deltaTime: number): void {
    if (!this.config || !this.noise) return;

    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    const step = dt * 60;
    this.elapsed += dt;

    const { particleCount, speed, noiseStrength } = this.config.parameters;
    const cx = this.width / 2;
    const cy = this.height / 2;
    const maxSpeed = 2.6 * speed;
    const maxSpeedSq = maxSpeed * maxSpeed;
    const tetherRadius = Math.min(this.width, this.height) * 0.42;
    const damping = Math.pow(0.992, step);
    const driftX = this.elapsed * 0.06;
    const driftY = this.elapsed * 0.04;
    const noiseAccel = noiseStrength * 0.022 * step;
    const noise = this.noise;

    for (let i = 0; i < particleCount; i++) {
      let x = this.x[i]!;
      let y = this.y[i]!;
      let vx = this.vx[i]!;
      let vy = this.vy[i]!;

      if (noiseStrength > 0) {
        const angle =
          noise.fbm(x * 0.0022 + driftX, y * 0.0022 - driftY, 2) * Math.PI * 4;
        vx += Math.cos(angle) * noiseAccel;
        vy += Math.sin(angle) * noiseAccel;
      }

      const dx = cx - x;
      const dy = cy - y;
      const dist = Math.hypot(dx, dy) + 1;
      const pull = dist > tetherRadius ? 0.0005 : 0.00004;
      vx = (vx + dx * pull * step) * damping;
      vy = (vy + dy * pull * step) * damping;

      const magSq = vx * vx + vy * vy;
      if (magSq > maxSpeedSq) {
        const inv = maxSpeed / Math.sqrt(magSq);
        vx *= inv;
        vy *= inv;
      }

      x += vx * speed * step;
      y += vy * speed * step;

      if (x < -12) x = this.width + 12;
      if (x > this.width + 12) x = -12;
      if (y < -12) y = this.height + 12;
      if (y > this.height + 12) y = -12;

      this.x[i] = x;
      this.y[i] = y;
      this.vx[i] = vx;
      this.vy[i] = vy;
    }
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { particleCount, scale, linkDistance, trailFade } = this.config.parameters;
    const maxLinks = Math.min(MAX_LINKS_PER_PARTICLE, Math.max(1, this.config.parameters.maxLinks ?? 5));
    const nodeShape = this.config.parameters.nodeShape ?? "circle";
    const linkWidth = this.config.parameters.linkWidth ?? 0.7;

    if (this.needsInitialFill) {
      this.fillBackground(1);
      this.needsInitialFill = false;
    } else {
      this.fillBackground(trailFade);
    }

    const resFactor = this.resFactor;
    const maxLink = linkDistance * resFactor;

    // Zero-allocation spatial hash grid with bounds clamping & squared-distance tiering
    if (maxLink > 4 && particleCount <= MAX_LINKABLE_PARTICLES) {
      const invCell = 1 / maxLink;
      const cols = Math.max(1, Math.ceil(this.width * invCell));
      const rows = Math.max(1, Math.ceil(this.height * invCell));
      const totalCells = cols * rows;
      if (this.gridHead.length < totalCells) {
        this.gridHead = new Int32Array(totalCells);
      }
      const gridHead = this.gridHead;
      const gridNext = this.gridNext;
      gridHead.fill(-1, 0, totalCells);

      const xArr = this.x;
      const yArr = this.y;

      for (let i = 0; i < particleCount; i++) {
        const gx = Math.min(cols - 1, Math.max(0, Math.floor(xArr[i]! * invCell)));
        const gy = Math.min(rows - 1, Math.max(0, Math.floor(yArr[i]! * invCell)));
        const key = gy * cols + gx;
        gridNext[i] = gridHead[key]!;
        gridHead[key] = i;
      }

      const maxLinkSq = maxLink * maxLink;
      const tier2Sq = (maxLink * 0.34) * (maxLink * 0.34);
      const tier1Sq = (maxLink * 0.67) * (maxLink * 0.67);
      const tierCounts = this.tierCounts;
      tierCounts[0] = 0;
      tierCounts[1] = 0;
      tierCounts[2] = 0;

      for (let i = 0; i < particleCount; i++) {
        const xi = xArr[i]!;
        const yi = yArr[i]!;
        const gx = Math.min(cols - 1, Math.max(0, Math.floor(xi * invCell)));
        const gy = Math.min(rows - 1, Math.max(0, Math.floor(yi * invCell)));
        let linksForPoint = 0;

        const minY = Math.max(0, gy - 1);
        const maxY = Math.min(rows - 1, gy + 1);
        const minX = Math.max(0, gx - 1);
        const maxX = Math.min(cols - 1, gx + 1);

        for (let cy = minY; cy <= maxY && linksForPoint < maxLinks; cy++) {
          const rowOffset = cy * cols;
          for (let cx = minX; cx <= maxX && linksForPoint < maxLinks; cx++) {
            let j = gridHead[rowOffset + cx]!;
            while (j !== -1 && linksForPoint < maxLinks) {
              if (j > i) {
                const dx = xArr[j]! - xi;
                const dy = yArr[j]! - yi;
                const dSq = dx * dx + dy * dy;
                if (dSq < maxLinkSq) {
                  const tier = dSq < tier2Sq ? 2 : dSq < tier1Sq ? 1 : 0;
                  const idx = tierCounts[tier]!;
                  this.tierEdgesA[tier]![idx] = i;
                  this.tierEdgesB[tier]![idx] = j;
                  tierCounts[tier] = idx + 1;
                  linksForPoint++;
                }
              }
              j = gridNext[j]!;
            }
          }
        }
      }

      ctx.lineWidth = Math.max(0.3, linkWidth * resFactor);
      for (let tier = 0; tier < 3; tier++) {
        const count = tierCounts[tier]!;
        if (count === 0) continue;
        const aArr = this.tierEdgesA[tier]!;
        const bArr = this.tierEdgesB[tier]!;
        ctx.beginPath();
        ctx.strokeStyle = this.linkStrokeStyles[tier]!;
        for (let p = 0; p < count; p++) {
          const a = aArr[p]!;
          const b = bArr[p]!;
          ctx.moveTo(xArr[a]!, yArr[a]!);
          ctx.lineTo(xArr[b]!, yArr[b]!);
        }
        ctx.stroke();
      }
    }

    // Zero-allocation color bucket rendering
    const colorCount = this.dotColors.length;
    const colorHead = this.colorHead;
    const colorNext = this.colorNext;
    colorHead.fill(-1);

    for (let i = 0; i < particleCount; i++) {
      const c = this.colorIdx[i]!;
      colorNext[i] = colorHead[c]!;
      colorHead[c] = i;
    }

    const rMult = scale * 0.58 * resFactor;
    for (let c = 0; c < colorCount; c++) {
      let idx = colorHead[c]!;
      if (idx === -1) continue;
      ctx.beginPath();
      ctx.fillStyle = this.dotColors[c]!;
      while (idx !== -1) {
        const r = this.radius[idx]! * rMult;
        const px = this.x[idx]!;
        const py = this.y[idx]!;
        if (nodeShape === "square") {
          ctx.rect(px - r, py - r, r * 2, r * 2);
        } else if (nodeShape === "diamond") {
          ctx.moveTo(px, py - r * 1.25);
          ctx.lineTo(px + r * 1.05, py);
          ctx.lineTo(px, py + r * 1.25);
          ctx.lineTo(px - r * 1.05, py);
          ctx.closePath();
        } else {
          ctx.moveTo(px + r, py);
          ctx.arc(px, py, r, 0, Math.PI * 2);
        }
        idx = colorNext[idx]!;
      }
      ctx.fill();
    }
  }

  resize(width: number, height: number): void {
    if (!this.canvas || !this.config) return;
    const nextW = Math.max(1, Math.floor(width));
    const nextH = Math.max(1, Math.floor(height));
    if (nextW === this.width && nextH === this.height) return;

    const sx = nextW / this.width;
    const sy = nextH / this.height;
    this.width = nextW;
    this.height = nextH;
    this.resFactor = Math.max(0.75, Math.min(2.2, this.width / 1000));
    this.canvas.width = nextW;
    this.canvas.height = nextH;

    for (let i = 0; i < this.config.parameters.particleCount; i++) {
      this.x[i] = this.x[i]! * sx;
      this.y[i] = this.y[i]! * sy;
    }
    this.needsInitialFill = true;
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.noise = null;
    this.paletteRgb = [];
    this.dotColors = [];
    this.x = new Float32Array(0);
    this.y = new Float32Array(0);
    this.vx = new Float32Array(0);
    this.vy = new Float32Array(0);
    this.radius = new Float32Array(0);
    this.colorIdx = new Uint16Array(0);
    this.gridHead = new Int32Array(0);
    this.gridNext = new Int32Array(0);
    this.colorHead = new Int32Array(0);
    this.colorNext = new Int32Array(0);
    this.tierEdgesA = [new Int32Array(0), new Int32Array(0), new Int32Array(0)];
    this.tierEdgesB = [new Int32Array(0), new Int32Array(0), new Int32Array(0)];
  }
}
