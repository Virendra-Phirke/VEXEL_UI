import type { ArtworkConfig, AuroraMeshConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import {
  isLightColor,
  parseHexColor,
  rgbToRgbaString,
  samplePaletteRgb,
  type RgbColor,
} from "@/engine/color";

interface Orb {
  cx: number;
  cy: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  phaseX: number;
  phaseY: number;
  radiusScale: number;
  color: RgbColor;
}

export class AuroraMeshAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: AuroraMeshConfig | null = null;
  private orbs: Orb[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "aurora-mesh") {
      throw new Error(`AuroraMeshAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.elapsed = 0;
    this.buildOrbs(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "aurora-mesh") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.orbCount !== this.config.parameters.orbCount
    ) {
      return false;
    }
    this.config = nextConfig;
    const paletteRgb = nextConfig.palette.map(parseHexColor);
    const n = this.orbs.length;
    for (let i = 0; i < n; i++) {
      this.orbs[i]!.color = samplePaletteRgb(paletteRgb, n <= 1 ? 0 : i / (n - 1));
    }
    return true;
  }

  private buildOrbs(config: AuroraMeshConfig): void {
    const rand = createPrng(config.seed ^ 0xa3c59ac3);
    const paletteRgb = config.palette.map(parseHexColor);
    const count = config.parameters.orbCount;
    this.orbs = Array.from({ length: count }, (_, i) => {
      const theta = (i / count) * Math.PI * 2 + rand() * 0.65;
      const ring = 0.22 + rand() * 0.34;
      return {
        cx: 0.5 + Math.cos(theta) * ring,
        cy: 0.5 + Math.sin(theta) * ring,
        ampX: 0.08 + rand() * 0.16,
        ampY: 0.08 + rand() * 0.16,
        freqX: 0.25 + rand() * 0.45,
        freqY: 0.22 + rand() * 0.42,
        phaseX: rand() * Math.PI * 2,
        phaseY: rand() * Math.PI * 2,
        radiusScale: 0.72 + rand() * 0.56,
        color: samplePaletteRgb(paletteRgb, count <= 1 ? 0 : i / (count - 1)),
      };
    });
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt * this.config.parameters.speed;
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { orbRadius, softness, spread, intensity, wobble } = this.config.parameters;
    const blendStyle = this.config.parameters.blendStyle ?? (isLightColor(this.config.canvas.background) ? "source-over" : "screen");
    const sheen = this.config.parameters.sheen ?? 0.22;

    const w = this.width;
    const h = this.height;
    const maxDim = Math.max(w, h);
    const t = this.elapsed;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = blendStyle;

    for (let i = 0; i < this.orbs.length; i++) {
      const orb = this.orbs[i]!;
      const wobbleScale = 1 + wobble * 0.28 * Math.sin(t * 0.7 + orb.phaseX);
      const bx = 0.5 + (orb.cx - 0.5) * (0.45 + spread * 0.9);
      const by = 0.5 + (orb.cy - 0.5) * (0.45 + spread * 0.9);
      const x = (bx + Math.sin(t * orb.freqX + orb.phaseX) * orb.ampX * spread) * w;
      const y = (by + Math.cos(t * orb.freqY + orb.phaseY) * orb.ampY * spread) * h;
      const r = Math.max(12, maxDim * orbRadius * orb.radiusScale * wobbleScale);

      const innerStop = Math.max(0.01, (1 - softness) * 0.55);
      const alpha = Math.min(1, 0.52 * intensity);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, rgbToRgbaString(orb.color, alpha));
      grad.addColorStop(innerStop, rgbToRgbaString(orb.color, alpha * 0.72));
      grad.addColorStop(0.68, rgbToRgbaString(orb.color, alpha * 0.2));
      grad.addColorStop(1, rgbToRgbaString(orb.color, 0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle sweeping silk sheen band for luminous depth
    if (sheen > 0.01) {
      ctx.globalCompositeOperation = isLightColor(this.config.canvas.background) ? "source-over" : "lighter";
      const bandX = (0.5 + Math.sin(t * 0.22) * 0.28) * w;
      const grad = ctx.createLinearGradient(bandX - w * 0.35, 0, bandX + w * 0.35, h);
      const tint = this.orbs[0]?.color ?? { r: 220, g: 228, b: 255 };
      grad.addColorStop(0, rgbToRgbaString(tint, 0));
      grad.addColorStop(0.5, rgbToRgbaString(tint, sheen * 0.14));
      grad.addColorStop(1, rgbToRgbaString(tint, 0));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.globalCompositeOperation = "source-over";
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
    this.orbs = [];
  }
}
