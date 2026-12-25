import type { ArtworkConfig, RainBokehConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { isLightColor, parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

interface Drop {
  x: number;
  y: number;
  z: number;
  speed: number;
}

interface Bokeh {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  color: RgbColor;
}

interface Ripple {
  x: number;
  y: number;
  t: number;
  period: number;
}

export class RainBokehAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: RainBokehConfig | null = null;
  private drops: Drop[] = [];
  private bokeh: Bokeh[] = [];
  private ripples: Ripple[] = [];
  private paletteRgb: RgbColor[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "rain-bokeh") {
      throw new Error(`RainBokehAlgorithm received mismatched algorithm: ${config.algorithm}`);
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

  private buildScene(config: RainBokehConfig): void {
    const rand = createPrng(config.seed ^ 0x2c1b3c6d);
    this.paletteRgb = config.palette.map(parseHexColor);

    this.drops = Array.from({ length: config.parameters.dropCount }, () => {
      const z = 0.25 + rand() * 0.75;
      return { x: rand(), y: rand(), z, speed: 0.45 + z * 0.85 };
    });

    this.bokeh = Array.from({ length: config.parameters.bokehCount }, (_, i) => ({
      x: rand(),
      y: 0.1 + rand() * 0.78,
      r: 0.04 + rand() * 0.11,
      vx: (rand() - 0.5) * 0.015,
      vy: (rand() - 0.5) * 0.008,
      phase: rand() * Math.PI * 2,
      color: samplePaletteRgb(this.paletteRgb, i / Math.max(1, config.parameters.bokehCount - 1)),
    }));

    this.ripples = Array.from({ length: 12 }, () => ({
      x: rand(),
      y: 0.76 + rand() * 0.2,
      t: rand() * 2.2,
      period: 1.4 + rand() * 1.4,
    }));
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "rain-bokeh") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.dropCount !== this.config.parameters.dropCount ||
      nextConfig.parameters.bokehCount !== this.config.parameters.bokehCount
    ) {
      return false;
    }
    this.config = nextConfig;
    this.paletteRgb = nextConfig.palette.map(parseHexColor);
    for (let i = 0; i < this.bokeh.length; i++) {
      this.bokeh[i]!.color = samplePaletteRgb(
        this.paletteRgb,
        i / Math.max(1, this.bokeh.length - 1),
      );
    }
    return true;
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05) * this.config.parameters.speed;
    this.elapsed += dt;
    const windSlope = Math.tan((this.config.parameters.windAngle * Math.PI) / 180);

    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i]!;
      d.y += d.speed * dt;
      d.x += windSlope * d.speed * dt * 0.55;
      if (d.y > 1.08) {
        d.y = -0.1;
        d.x = ((d.x + 0.173) % 1 + 1) % 1;
      }
      if (d.x < -0.1) d.x += 1.2;
      if (d.x > 1.1) d.x -= 1.2;
    }

    for (let i = 0; i < this.bokeh.length; i++) {
      const b = this.bokeh[i]!;
      b.x = (b.x + b.vx * dt + 1) % 1;
      b.y = (b.y + b.vy * dt + 1) % 1;
    }

    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i]!;
      rp.t = (rp.t + dt) % rp.period;
    }
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { windAngle, dropLength } = this.config.parameters;
    const bokehSize = this.config.parameters.bokehSize ?? 1;
    const rainOpacity = this.config.parameters.rainOpacity ?? 0.55;
    const showRipples = this.config.parameters.showRipples ?? true;
    const fogAmount = this.config.parameters.fogAmount ?? 0.25;
    const lightBg = isLightColor(this.config.canvas.background);

    const w = this.width;
    const h = this.height;
    const maxDim = Math.max(w, h);
    const rf = Math.max(0.7, Math.min(2, w / 1000));

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    // Out-of-focus city/lens bokeh orbs
    ctx.globalCompositeOperation = lightBg ? "source-over" : "screen";
    for (let i = 0; i < this.bokeh.length; i++) {
      const b = this.bokeh[i]!;
      const r = Math.max(10, b.r * maxDim * bokehSize);
      const pulse = 0.72 + 0.28 * Math.sin(this.elapsed * 0.8 + b.phase);
      const grad = ctx.createRadialGradient(b.x * w, b.y * h, r * 0.2, b.x * w, b.y * h, r);
      grad.addColorStop(0, rgbToRgbaString(b.color, 0.2 * pulse));
      grad.addColorStop(0.78, rgbToRgbaString(b.color, 0.28 * pulse));
      grad.addColorStop(0.95, rgbToRgbaString(b.color, 0.14 * pulse));
      grad.addColorStop(1, rgbToRgbaString(b.color, 0));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x * w, b.y * h, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";

    // Low atmospheric mist wash
    if (fogAmount > 0.01) {
      const fog = ctx.createLinearGradient(0, h * 0.45, 0, h);
      const tint = this.paletteRgb[0] ?? { r: 190, g: 205, b: 230 };
      fog.addColorStop(0, rgbToRgbaString(tint, 0));
      fog.addColorStop(1, rgbToRgbaString(tint, fogAmount * (lightBg ? 0.22 : 0.2)));
      ctx.fillStyle = fog;
      ctx.fillRect(0, h * 0.45, w, h * 0.55);
    }

    // Elliptical puddle ripples near bottom plane
    const rainColor = this.paletteRgb[0] ?? { r: 226, g: 232, b: 240 };
    if (showRipples) {
      ctx.lineWidth = Math.max(0.8, 1.1 * rf);
      for (let i = 0; i < this.ripples.length; i++) {
        const rp = this.ripples[i]!;
        const p = rp.t / rp.period;
        const rx = (8 + p * 46) * rf;
        const ry = rx * 0.28;
        ctx.strokeStyle = rgbToRgbaString(rainColor, (1 - p) * rainOpacity * 0.45);
        ctx.beginPath();
        ctx.ellipse(rp.x * w, rp.y * h, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Crisp parallax falling rain streaks
    const angRad = (windAngle * Math.PI) / 180;
    const dxNorm = Math.sin(angRad);
    const dyNorm = Math.cos(angRad);
    ctx.lineCap = "round";
    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i]!;
      const x = d.x * w;
      const y = d.y * h;
      const len = dropLength * d.z * rf;
      ctx.strokeStyle = rgbToRgbaString(rainColor, rainOpacity * (0.28 + d.z * 0.72));
      ctx.lineWidth = Math.max(0.6, (0.65 + d.z * 1.15) * rf);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dxNorm * len, y + dyNorm * len);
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
    this.drops = [];
    this.bokeh = [];
    this.ripples = [];
  }
}
