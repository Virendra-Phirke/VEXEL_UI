import type { ArtworkConfig, SilkLissajousConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class SilkLissajousAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: SilkLissajousConfig | null = null;
  private paletteRgb: RgbColor[] = [];
  private baseDelta = 0.7;
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "silk-lissajous") {
      throw new Error(`SilkLissajousAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    const rand = createPrng(config.seed ^ 0x5be0cd19);
    this.baseDelta = rand() * Math.PI * 2;
    this.paletteRgb = config.palette.map(parseHexColor);
    this.elapsed = 0;
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "silk-lissajous") return false;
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

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { curveCount, freqA, freqB, radiusScale, strokeWidth } = this.config.parameters;
    const phaseShift = this.config.parameters.phaseShift ?? 0.14;
    const segments = this.config.parameters.segments ?? 220;
    const symmetry = this.config.parameters.symmetry ?? 2;
    const strokeAlpha = this.config.parameters.strokeAlpha ?? 0.42;

    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rx = Math.min(w, h) * radiusScale * 1.12;
    const ry = Math.min(w, h) * radiusScale * 0.92;
    const rf = Math.max(0.65, Math.min(2, w / 1000));
    const TAU = Math.PI * 2;

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(0.4, strokeWidth * rf);

    for (let sym = 0; sym < symmetry; sym++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((sym / symmetry) * Math.PI);

      for (let c = 0; c < curveCount; c++) {
        const u = curveCount <= 1 ? 0 : c / (curveCount - 1);
        const delta = this.baseDelta + this.elapsed * 0.35 + c * phaseShift;
        const rot = this.elapsed * 0.12 + c * 0.015;
        const cosR = Math.cos(rot);
        const sinR = Math.sin(rot);
        const color = samplePaletteRgb(this.paletteRgb, u);
        ctx.strokeStyle = rgbToRgbaString(color, strokeAlpha * (0.38 + 0.62 * (1 - u)));

        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const t = (s / segments) * TAU;
          const x0 = Math.sin(freqA * t + delta) * rx * (0.72 + u * 0.34);
          const y0 = Math.sin(freqB * t) * ry * (0.72 + u * 0.34);
          const x = x0 * cosR - y0 * sinR;
          const y = x0 * sinR + y0 * cosR;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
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
    this.paletteRgb = [];
  }
}
