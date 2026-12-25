import type { ArtworkConfig, HexPulseConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { SeededNoise2D } from "@/engine/prng";
import { parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class HexPulseAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: HexPulseConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private paletteRgb: RgbColor[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "hex-pulse") {
      throw new Error(`HexPulseAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.noise = new SeededNoise2D(config.seed ^ 0x9e3779b1);
    this.paletteRgb = config.palette.map(parseHexColor);
    this.elapsed = 0;
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "hex-pulse") return false;
    if (nextConfig.seed !== this.config.seed) return false;
    this.config = nextConfig;
    this.paletteRgb = nextConfig.palette.map(parseHexColor);
    return true;
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt * this.config.parameters.speed;
  }

  private drawHex(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  render(): void {
    if (!this.ctx || !this.config || !this.noise) return;
    const ctx = this.ctx;
    const { hexSize, waveFreq, gap, glowStrength } = this.config.parameters;
    const tileStyle = this.config.parameters.tileStyle ?? "bevel";
    const waveType = this.config.parameters.waveType ?? "radial";
    const lineWidth = this.config.parameters.lineWidth ?? 1.25;
    const baseAlpha = this.config.parameters.baseAlpha ?? 0.14;

    const w = this.width;
    const h = this.height;
    const r = Math.max(12, hexSize * Math.max(0.7, Math.min(1.8, w / 1000)));
    const dx = Math.sqrt(3) * r;
    const dy = 1.5 * r;
    const cols = Math.ceil(w / dx) + 2;
    const rows = Math.ceil(h / dy) + 2;
    const maxDist = Math.max(1, Math.hypot(w, h) * 0.52);
    const t = this.elapsed * 1.45;
    const cx0 = w * (0.5 + Math.sin(t * 0.25) * 0.16);
    const cy0 = h * (0.5 + Math.cos(t * 0.2) * 0.14);

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = Math.max(0.6, lineWidth);

    for (let row = -1; row < rows; row++) {
      const y = row * dy;
      const xOffset = (row & 1) === 1 ? dx * 0.5 : 0;
      for (let col = -1; col < cols; col++) {
        const x = col * dx + xOffset;
        let v: number;
        if (waveType === "scan") {
          v = Math.sin((x / w + y / h) * waveFreq * 6.2 - t) * 0.5 + 0.5;
        } else if (waveType === "noise") {
          v = this.noise.fbm((x / w) * waveFreq * 2.4 + t * 0.12, (y / h) * waveFreq * 2.4 - t * 0.08, 2) * 0.5 + 0.5;
        } else {
          const d = Math.hypot(x - cx0, y - cy0) / maxDist;
          v = Math.sin(d * waveFreq * 7.2 - t) * 0.5 + 0.5;
        }

        const clamped = Math.max(0, Math.min(1, v));
        const tileR = Math.max(4, r * (1 - gap) * (tileStyle === "bevel" ? 0.86 + clamped * 0.14 : 1));
        const colRgb = samplePaletteRgb(this.paletteRgb, clamped);
        const alpha = baseAlpha + clamped * glowStrength * 0.72;

        this.drawHex(ctx, x, y, tileR);
        if (tileStyle === "outline") {
          ctx.strokeStyle = rgbToRgbaString(colRgb, Math.min(1, alpha + 0.1));
          ctx.stroke();
        } else if (tileStyle === "filled") {
          ctx.fillStyle = rgbToRgbaString(colRgb, Math.min(0.92, alpha));
          ctx.fill();
        } else {
          ctx.fillStyle = rgbToRgbaString(colRgb, Math.min(0.55, alpha * 0.6));
          ctx.fill();
          ctx.strokeStyle = rgbToRgbaString(colRgb, Math.min(1, alpha + 0.18));
          ctx.stroke();
        }
      }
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
    this.noise = null;
    this.paletteRgb = [];
  }
}
