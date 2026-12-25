import type { ArtworkConfig, DotMatrixConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class DotMatrixAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: DotMatrixConfig | null = null;
  private paletteRgb: RgbColor[] = [];
  private originX = 0.5;
  private originY = 0.5;
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "dot-matrix") {
      throw new Error(`DotMatrixAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.elapsed = 0;
    const rand = createPrng(config.seed ^ 0x1b873593);
    this.originX = 0.35 + rand() * 0.3;
    this.originY = 0.35 + rand() * 0.3;
    this.paletteRgb = config.palette.map(parseHexColor);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "dot-matrix") return false;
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
    const { columns, waveScale, dotScale } = this.config.parameters;
    const rotationAmt = this.config.parameters.rotationAmt ?? 36;
    const baseAlpha = this.config.parameters.baseAlpha ?? 0.14;
    const shape = this.config.parameters.shape ?? "circle";
    const waveMode = this.config.parameters.waveMode ?? "radial";
    const hollow = this.config.parameters.hollow ?? false;

    const w = this.width;
    const h = this.height;
    const step = w / columns;
    const rows = Math.max(4, Math.ceil(h / step));
    const offsetX = step * 0.5;
    const offsetY = (h - (rows - 1) * step) * 0.5;
    const maxR = step * 0.44 * dotScale;
    const t = this.elapsed * 1.4;
    const ox = this.originX * w;
    const oy = this.originY * h;
    const ox2 = (1 - this.originX) * w;
    const oy2 = (1 - this.originY) * h;
    const normDist = Math.max(1, Math.hypot(w, h) * 0.5);
    const freq = waveScale * 5.2;
    const rotRadMax = (rotationAmt * Math.PI) / 180;

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    ctx.lineWidth = Math.max(1, step * 0.065);
    ctx.lineCap = "round";

    for (let r = 0; r < rows; r++) {
      const y = offsetY + r * step;
      const ny = r / Math.max(1, rows - 1);
      for (let c = 0; c < columns; c++) {
        const x = offsetX + c * step;
        const nx = c / Math.max(1, columns - 1);

        let wave: number;
        if (waveMode === "diagonal") {
          wave = Math.sin((nx + ny) * freq * 1.1 - t);
        } else if (waveMode === "interference") {
          const d1 = Math.hypot(x - ox, y - oy) / normDist;
          const d2 = Math.hypot(x - ox2, y - oy2) / normDist;
          wave = (Math.sin(d1 * freq - t) + Math.sin(d2 * freq * 1.15 - t * 0.85)) * 0.5;
        } else {
          const d = Math.hypot(x - ox, y - oy) / normDist;
          wave = Math.sin(d * freq - t);
        }

        const nVal = wave * 0.5 + 0.5;
        const size = Math.max(1, maxR * (0.22 + nVal * 0.88));
        const color = samplePaletteRgb(this.paletteRgb, nVal * 0.92);
        const alpha = Math.min(1, baseAlpha + nVal * (1 - baseAlpha));
        const style = rgbToRgbaString(color, alpha);
        const rot = (wave * rotRadMax);

        if (shape === "circle") {
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          if (hollow) {
            ctx.strokeStyle = style;
            ctx.stroke();
          } else {
            ctx.fillStyle = style;
            ctx.fill();
          }
          continue;
        }

        ctx.save();
        ctx.translate(x, y);
        if (rot !== 0) ctx.rotate(rot);

        if (shape === "square") {
          if (hollow) {
            ctx.strokeStyle = style;
            ctx.strokeRect(-size, -size, size * 2, size * 2);
          } else {
            ctx.fillStyle = style;
            ctx.fillRect(-size, -size, size * 2, size * 2);
          }
        } else if (shape === "diamond") {
          ctx.beginPath();
          ctx.moveTo(0, -size * 1.25);
          ctx.lineTo(size * 1.05, 0);
          ctx.lineTo(0, size * 1.25);
          ctx.lineTo(-size * 1.05, 0);
          ctx.closePath();
          if (hollow) {
            ctx.strokeStyle = style;
            ctx.stroke();
          } else {
            ctx.fillStyle = style;
            ctx.fill();
          }
        } else if (shape === "plus") {
          ctx.strokeStyle = style;
          ctx.beginPath();
          ctx.moveTo(-size, 0);
          ctx.lineTo(size, 0);
          ctx.moveTo(0, -size);
          ctx.lineTo(0, size);
          ctx.stroke();
        } else {
          // dash
          ctx.strokeStyle = style;
          ctx.lineWidth = Math.max(1.2, size * 0.42);
          ctx.beginPath();
          ctx.moveTo(-size * 1.2, 0);
          ctx.lineTo(size * 1.2, 0);
          ctx.stroke();
        }
        ctx.restore();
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
    this.paletteRgb = [];
  }
}
