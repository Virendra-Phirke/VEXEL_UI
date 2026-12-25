import type { ArtworkConfig, StarfieldWarpConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { isLightColor, parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class StarfieldWarpAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: StarfieldWarpConfig | null = null;
  private rand: () => number = () => 0;
  private sx = new Float32Array(0);
  private sy = new Float32Array(0);
  private sz = new Float32Array(0);
  private pz = new Float32Array(0);
  private colorIdx = new Uint16Array(0);
  private paletteRgb: RgbColor[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "starfield-warp") {
      throw new Error(`StarfieldWarpAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.rand = createPrng(config.seed ^ 0x94d049bb);
    this.paletteRgb = config.palette.map(parseHexColor);
    this.elapsed = 0;

    const count = config.parameters.starCount;
    this.sx = new Float32Array(count);
    this.sy = new Float32Array(count);
    this.sz = new Float32Array(count);
    this.pz = new Float32Array(count);
    this.colorIdx = new Uint16Array(count);

    for (let i = 0; i < count; i++) {
      this.spawnStar(i, true);
    }
    this.render();
  }

  private spawnStar(i: number, randomDepth: boolean): void {
    const spread = this.config?.parameters.spread ?? 1.1;
    const angle = this.rand() * Math.PI * 2;
    const r = (0.04 + Math.sqrt(this.rand()) * 1.15) * spread;
    this.sx[i] = Math.cos(angle) * r;
    this.sy[i] = Math.sin(angle) * r;
    const z = randomDepth ? 0.06 + this.rand() * 0.94 : 1.0;
    this.sz[i] = z;
    this.pz[i] = z;
    this.colorIdx[i] = Math.floor(this.rand() * 12);
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "starfield-warp") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.starCount !== this.config.parameters.starCount
    ) {
      return false;
    }
    this.config = nextConfig;
    this.paletteRgb = nextConfig.palette.map(parseHexColor);
    return true;
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt;
    const dz = dt * this.config.parameters.speed * 0.42;
    const count = this.sz.length;
    const twist = (this.config.parameters.twist ?? 0) * dt * 0.45;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    for (let i = 0; i < count; i++) {
      this.pz[i] = this.sz[i]!;
      let z = this.sz[i]! - dz;
      if (twist !== 0) {
        const x = this.sx[i]!;
        const y = this.sy[i]!;
        this.sx[i] = x * cosT - y * sinT;
        this.sy[i] = x * sinT + y * cosT;
      }
      if (z <= 0.025) {
        this.spawnStar(i, false);
        z = this.sz[i]!;
      } else {
        this.sz[i] = z;
      }
    }
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { streakLength, starSize } = this.config.parameters;
    const focusX = this.config.parameters.focusX ?? 0;
    const focusY = this.config.parameters.focusY ?? 0;
    const coreGlow = this.config.parameters.coreGlow ?? true;
    const lightBg = isLightColor(this.config.canvas.background);

    const w = this.width;
    const h = this.height;
    const cx = w * (0.5 + focusX);
    const cy = h * (0.5 + focusY);
    const fov = Math.max(w, h) * 0.52;
    const resFactor = Math.max(0.65, Math.min(2, w / 1100));

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    if (coreGlow) {
      const tint = samplePaletteRgb(this.paletteRgb, 0.35);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.38);
      glow.addColorStop(0, rgbToRgbaString(tint, lightBg ? 0.16 : 0.22));
      glow.addColorStop(1, rgbToRgbaString(tint, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.lineCap = "round";
    const count = this.sz.length;
    const colorSamples = Array.from({ length: 12 }, (_, i) =>
      samplePaletteRgb(this.paletteRgb, i / 11),
    );

    for (let i = 0; i < count; i++) {
      const z = this.sz[i]!;
      const tailZ = Math.min(1.15, z + 0.032 * streakLength * this.config.parameters.speed);
      const x1 = cx + (this.sx[i]! / z) * fov;
      const y1 = cy + (this.sy[i]! / z) * fov;
      const x0 = cx + (this.sx[i]! / tailZ) * fov;
      const y0 = cy + (this.sy[i]! / tailZ) * fov;

      if (x1 < -60 || x1 > w + 60 || y1 < -60 || y1 > h + 60) continue;

      const depth = Math.max(0, Math.min(1, 1 - z));
      const rgb = colorSamples[this.colorIdx[i]!]!;
      const alpha = Math.min(1, depth * depth * 1.15 + 0.08);
      ctx.strokeStyle = rgbToRgbaString(rgb, alpha);
      ctx.lineWidth = Math.max(0.5, starSize * resFactor * (0.35 + depth * 1.1));
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  }

  resize(width: number, height: number): void {
    if (!this.canvas) return;
    const nw = Math.max(1, Math.floor(width));
    const nh = Math.max(1, Math.floor(height));
    if (nw === this.width && nh === this.height) return;
    this.width = nw;
    this.height = nh;
    this.canvas.width = nw;
    this.canvas.height = nh;
    this.render();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.sx = new Float32Array(0);
    this.sy = new Float32Array(0);
    this.sz = new Float32Array(0);
    this.pz = new Float32Array(0);
    this.colorIdx = new Uint16Array(0);
  }
}
