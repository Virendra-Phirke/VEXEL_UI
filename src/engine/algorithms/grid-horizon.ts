import type { ArtworkConfig, GridHorizonConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng, SeededNoise2D } from "@/engine/prng";
import { isLightColor, parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class GridHorizonAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: GridHorizonConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private paletteRgb: RgbColor[] = [];
  private starsX = new Float32Array(0);
  private starsY = new Float32Array(0);
  private starsR = new Float32Array(0);
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "grid-horizon") {
      throw new Error(`GridHorizonAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.noise = new SeededNoise2D(config.seed ^ 0x45d9f3b);
    this.paletteRgb = config.palette.map(parseHexColor);
    this.elapsed = 0;

    const rand = createPrng(config.seed);
    const starCount = 65;
    this.starsX = new Float32Array(starCount);
    this.starsY = new Float32Array(starCount);
    this.starsR = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      this.starsX[i] = rand();
      this.starsY[i] = rand() * 0.92;
      this.starsR[i] = 0.6 + rand() * 1.4;
    }

    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "grid-horizon") return false;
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
    if (!this.ctx || !this.config || !this.noise) return;
    const ctx = this.ctx;
    const { gridDensity, horizonY, fov, ridgeHeight, sunRadius } = this.config.parameters;
    const lineWidth = this.config.parameters.lineWidth ?? 1.25;
    const vanishX = this.config.parameters.vanishX ?? 0;
    const showSunBands = this.config.parameters.showSunBands ?? true;
    const showStars = this.config.parameters.showStars ?? true;

    const w = this.width;
    const h = this.height;
    const hy = h * horizonY;
    const vx = w * (0.5 + vanishX);
    const lightBg = isLightColor(this.config.canvas.background);

    const primary = this.paletteRgb[0] ?? { r: 160, g: 180, b: 255 };
    const accent = samplePaletteRgb(this.paletteRgb, 0.45);
    const deep = samplePaletteRgb(this.paletteRgb, 0.9);
    const resFactor = Math.max(0.7, Math.min(2, w / 1000));

    // Sky ground
    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    // Subtle atmospheric horizon wash
    const skyGlow = ctx.createLinearGradient(0, Math.max(0, hy - h * 0.45), 0, hy);
    skyGlow.addColorStop(0, rgbToRgbaString(accent, 0));
    skyGlow.addColorStop(1, rgbToRgbaString(accent, lightBg ? 0.2 : 0.28));
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, w, hy);

    // Crisp sky stars
    if (showStars && !lightBg) {
      ctx.fillStyle = rgbToRgbaString(primary, 0.55);
      for (let i = 0; i < this.starsX.length; i++) {
        const sy = this.starsY[i]! * hy;
        const twinkle = 0.45 + 0.55 * Math.sin(this.elapsed * 0.9 + i * 2.1);
        ctx.globalAlpha = twinkle * 0.7;
        ctx.beginPath();
        ctx.arc(this.starsX[i]! * w, sy, this.starsR[i]! * resFactor, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Horizon sun disk with architectural cutout bands
    if (sunRadius > 0.01) {
      const sr = Math.min(w, h) * sunRadius;
      const sunY = hy - sr * 0.34;
      const sunGrad = ctx.createLinearGradient(vx, sunY - sr, vx, hy);
      sunGrad.addColorStop(0, rgbToRgbaString(primary, 0.95));
      sunGrad.addColorStop(0.55, rgbToRgbaString(accent, 0.92));
      sunGrad.addColorStop(1, rgbToRgbaString(deep, 0.75));

      ctx.save();
      ctx.beginPath();
      ctx.arc(vx, sunY, sr, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = sunGrad;
      ctx.fillRect(vx - sr, sunY - sr, sr * 2, sr * 2);

      if (showSunBands) {
        ctx.fillStyle = this.config.canvas.background;
        const bands = 6;
        for (let b = 0; b < bands; b++) {
          const frac = (b + 1) / (bands + 1);
          const by = sunY + frac * sr * 0.92;
          const bh = sr * (0.018 + frac * 0.065);
          ctx.fillRect(vx - sr, by, sr * 2, bh);
        }
      }
      ctx.restore();
    }

    // Distant procedural mountain ridges sitting on horizon
    if (ridgeHeight > 0.02) {
      const ridgeSteps = 84;
      ctx.beginPath();
      ctx.moveTo(0, hy);
      for (let i = 0; i <= ridgeSteps; i++) {
        const u = i / ridgeSteps;
        const valley = Math.pow(Math.abs(u - 0.5 - vanishX) * 2, 1.35);
        const hSample = Math.abs(this.noise.fbm(u * 4.5 + 0.5, 1.7, 3));
        const ry = hy - hSample * ridgeHeight * h * 0.28 * (0.28 + valley);
        ctx.lineTo(u * w, ry);
      }
      ctx.lineTo(w, hy);
      ctx.closePath();
      ctx.fillStyle = this.config.canvas.background;
      ctx.fill();
      ctx.strokeStyle = rgbToRgbaString(accent, 0.68);
      ctx.lineWidth = Math.max(0.8, lineWidth * resFactor * 0.9);
      ctx.stroke();
    }

    // Ground plane base
    const groundGrad = ctx.createLinearGradient(0, hy, 0, h);
    groundGrad.addColorStop(0, rgbToRgbaString(deep, lightBg ? 0.16 : 0.34));
    groundGrad.addColorStop(1, this.config.canvas.background);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, hy, w, h - hy);

    // Perspective longitudinal lines fanning from vanishing point
    const groundH = Math.max(1, h - hy);
    ctx.strokeStyle = rgbToRgbaString(accent, lightBg ? 0.55 : 0.62);
    ctx.lineWidth = Math.max(0.6, lineWidth * resFactor);
    ctx.beginPath();
    const halfCols = Math.ceil(gridDensity * 0.85);
    for (let i = -halfCols; i <= halfCols; i++) {
      const bottomX = vx + (i / Math.max(1, gridDensity * 0.28)) * w * fov * 0.48;
      ctx.moveTo(vx, hy);
      ctx.lineTo(bottomX, h);
    }
    ctx.stroke();

    // Perspective scrolling horizontal lines (exponential z spacing)
    const scroll = (this.elapsed * 0.42) % 1;
    const rows = gridDensity;
    for (let r = 0; r < rows; r++) {
      const z = (r + scroll) / rows;
      const persp = Math.pow(z, 2.35);
      const y = hy + persp * groundH;
      const alpha = Math.min(1, 0.16 + persp * 0.82);
      ctx.strokeStyle = rgbToRgbaString(primary, lightBg ? alpha * 0.55 : alpha * 0.68);
      ctx.lineWidth = Math.max(0.5, lineWidth * resFactor * (0.45 + persp * 0.85));
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Crisp horizon beam rule
    ctx.strokeStyle = rgbToRgbaString(primary, 0.85);
    ctx.lineWidth = Math.max(1, lineWidth * resFactor * 1.25);
    ctx.beginPath();
    ctx.moveTo(0, hy);
    ctx.lineTo(w, hy);
    ctx.stroke();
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
    this.starsX = new Float32Array(0);
    this.starsY = new Float32Array(0);
    this.starsR = new Float32Array(0);
  }
}
