import type { ArtworkConfig, PrismBeamsConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { isLightColor, parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

interface Beam {
  offset: number;
  widthScale: number;
  speedScale: number;
  phase: number;
  angleJitter: number;
  color: RgbColor;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

export class PrismBeamsAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: PrismBeamsConfig | null = null;
  private beams: Beam[] = [];
  private dust: DustMote[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "prism-beams") {
      throw new Error(`PrismBeamsAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.elapsed = 0;
    this.buildScene(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "prism-beams") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.beamCount !== this.config.parameters.beamCount ||
      (nextConfig.parameters.dustCount ?? 40) !== (this.config.parameters.dustCount ?? 40)
    ) {
      return false;
    }
    this.config = nextConfig;
    const paletteRgb = nextConfig.palette.map(parseHexColor);
    for (let i = 0; i < this.beams.length; i++) {
      this.beams[i]!.color = samplePaletteRgb(
        paletteRgb,
        this.beams.length <= 1 ? 0 : i / (this.beams.length - 1),
      );
    }
    return true;
  }

  private buildScene(config: PrismBeamsConfig): void {
    const rand = createPrng(config.seed ^ 0x85ebca6b);
    const paletteRgb = config.palette.map(parseHexColor);
    const beamCount = config.parameters.beamCount;
    const dustCount = config.parameters.dustCount ?? 40;

    this.beams = Array.from({ length: beamCount }, (_, i) => ({
      offset: (i / Math.max(1, beamCount - 1) - 0.5) * 1.15 + (rand() - 0.5) * 0.14,
      widthScale: 0.58 + rand() * 0.92,
      speedScale: 0.5 + rand() * 0.9,
      phase: rand() * Math.PI * 2,
      angleJitter: (rand() - 0.5) * 0.9,
      color: samplePaletteRgb(paletteRgb, beamCount <= 1 ? 0 : i / (beamCount - 1)),
    }));

    this.dust = Array.from({ length: dustCount }, () => ({
      x: rand(),
      y: rand(),
      vx: (rand() - 0.5) * 0.018,
      vy: -0.008 - rand() * 0.02,
      r: 0.7 + rand() * 2.1,
      phase: rand() * Math.PI * 2,
    }));
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05) * this.config.parameters.speed;
    this.elapsed += dt;
    for (let i = 0; i < this.dust.length; i++) {
      const m = this.dust[i]!;
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
    }
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { angle, beamWidth, dispersion, intensity } = this.config.parameters;
    const fanSpread = this.config.parameters.fanSpread ?? 14;
    const showSourceGlow = this.config.parameters.showSourceGlow ?? true;

    const w = this.width;
    const h = this.height;
    const diag = Math.hypot(w, h);
    const lightBg = isLightColor(this.config.canvas.background);
    const t = this.elapsed;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = lightBg ? "source-over" : "lighter";

    for (let i = 0; i < this.beams.length; i++) {
      const beam = this.beams[i]!;
      const sway = Math.sin(t * 0.65 * beam.speedScale + beam.phase) * 0.065;
      const bw = Math.max(12, diag * beamWidth * beam.widthScale);
      const localAngle = ((angle + beam.angleJitter * fanSpread) * Math.PI) / 180;
      const pulse = 0.72 + 0.28 * Math.sin(t * 0.9 * beam.speedScale + beam.phase * 1.4);
      const alpha = Math.min(0.95, 0.34 * intensity * pulse);

      ctx.save();
      ctx.translate(w * (0.5 + beam.offset + sway), h * 0.5);
      ctx.rotate(localAngle);

      // Soft feathered volumetric beam shaft with optional chromatic fringe
      if (dispersion > 0.05 && !lightBg) {
        const shift = bw * 0.22 * dispersion;
        const leftGrad = ctx.createLinearGradient(-bw * 0.6 - shift, 0, bw * 0.4 - shift, 0);
        leftGrad.addColorStop(0, "rgba(0,0,0,0)");
        leftGrad.addColorStop(0.5, rgbToRgbaString(beam.color, alpha * 0.35));
        leftGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = leftGrad;
        ctx.fillRect(-bw - shift, -diag, bw * 2, diag * 2);
      }

      const grad = ctx.createLinearGradient(-bw * 0.5, 0, bw * 0.5, 0);
      grad.addColorStop(0, rgbToRgbaString(beam.color, 0));
      grad.addColorStop(0.32, rgbToRgbaString(beam.color, alpha * 0.48));
      grad.addColorStop(0.5, rgbToRgbaString(beam.color, alpha));
      grad.addColorStop(0.68, rgbToRgbaString(beam.color, alpha * 0.48));
      grad.addColorStop(1, rgbToRgbaString(beam.color, 0));

      ctx.fillStyle = grad;
      ctx.fillRect(-bw * 0.5, -diag, bw, diag * 2);
      ctx.restore();
    }

    // Origin luminous spill at upper frame edge
    if (showSourceGlow) {
      const originColor = this.beams[0]?.color ?? { r: 220, g: 228, b: 255 };
      const sx = w * (0.5 + Math.sin(angle * Math.PI / 180) * 0.35);
      const spill = ctx.createRadialGradient(sx, -h * 0.08, 0, sx, -h * 0.08, Math.max(w, h) * 0.72);
      spill.addColorStop(0, rgbToRgbaString(originColor, intensity * (lightBg ? 0.2 : 0.34)));
      spill.addColorStop(1, rgbToRgbaString(originColor, 0));
      ctx.fillStyle = spill;
      ctx.fillRect(0, 0, w, h);
    }

    // Floating dust bokeh motes catching the shafts
    const dustColor = this.beams[Math.min(1, this.beams.length - 1)]?.color ?? { r: 245, g: 243, b: 238 };
    const resFactor = Math.max(0.7, Math.min(2, w / 1000));
    for (let i = 0; i < this.dust.length; i++) {
      const m = this.dust[i]!;
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.5 + m.phase));
      ctx.fillStyle = rgbToRgbaString(dustColor, twinkle * Math.min(0.85, 0.48 * intensity));
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.r * resFactor, 0, Math.PI * 2);
      ctx.fill();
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
    this.beams = [];
    this.dust = [];
  }
}
