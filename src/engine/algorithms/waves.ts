import type { ArtworkConfig, WavesConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng, SeededNoise2D } from "@/engine/prng";
import {
  parseHexColor,
  rgbToRgbaString,
  samplePaletteRgb,
  type RgbColor,
} from "@/engine/color";

export class WaveGeneratorAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: WavesConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private paletteRgb: RgbColor[] = [];
  private phaseOffsets = new Float32Array(0);
  private pointsX = new Float32Array(0);
  private pointsY = new Float32Array(0);
  private fillStyles: string[] = [];
  private strokeStyles: string[] = [];
  private segments = 120;
  private resFactor = 1;
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "waves") {
      throw new Error(
        `WaveGeneratorAlgorithm received mismatched algorithm: ${config.algorithm}`,
      );
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.noise = new SeededNoise2D(config.seed);
    this.elapsed = 0;

    const rand = createPrng(config.seed ^ 0x2545f491);
    const layers = config.parameters.particleCount;
    this.phaseOffsets = new Float32Array(layers);
    for (let i = 0; i < layers; i++) {
      this.phaseOffsets[i] = rand() * Math.PI * 2;
    }

    this.rebuildGeometryCache();
    this.rebuildStyleCache(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "waves") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.particleCount !== this.config.parameters.particleCount
    ) {
      return false;
    }
    this.config = nextConfig;
    this.rebuildStyleCache(nextConfig);
    return true;
  }

  private rebuildGeometryCache(): void {
    this.resFactor = Math.max(0.65, Math.min(2.2, this.height / 750));
    this.segments = Math.max(80, Math.min(220, Math.floor(this.width / 6)));
    this.pointsX = new Float32Array(this.segments + 1);
    this.pointsY = new Float32Array(this.segments + 1);
    for (let s = 0; s <= this.segments; s++) {
      this.pointsX[s] = (s / this.segments) * this.width;
    }
  }

  private rebuildStyleCache(config: WavesConfig): void {
    this.paletteRgb = config.palette.map(parseHexColor);
    const layers = config.parameters.particleCount;
    const fillOpacity = config.parameters.fillOpacity ?? 0.07;
    this.fillStyles = new Array(layers);
    this.strokeStyles = new Array(layers);
    for (let layer = 0; layer < layers; layer++) {
      const t = layers === 1 ? 0.5 : layer / (layers - 1);
      const color = samplePaletteRgb(this.paletteRgb, t);
      const fillAlpha = fillOpacity * (0.5 + (1 - Math.abs(t - 0.5) * 2) * 0.5);
      const strokeAlpha = 0.34 + 0.56 * Math.sin(t * Math.PI * 0.85 + 0.15);
      this.fillStyles[layer] = rgbToRgbaString(color, fillAlpha);
      this.strokeStyles[layer] = rgbToRgbaString(color, strokeAlpha);
    }
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt * this.config.parameters.speed;
  }

  render(): void {
    if (!this.ctx || !this.config || !this.noise) return;
    const ctx = this.ctx;
    const { particleCount: layers, scale, noiseStrength, amplitude, strokeWidth } =
      this.config.parameters;

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, this.width, this.height);

    const resFactor = this.resFactor;
    const segments = this.segments;
    const invSegments = 1 / segments;
    const verticalSpan = this.config.parameters.verticalSpan ?? 0.72;
    const phaseSpread = this.config.parameters.phaseSpread ?? 0.35;
    const renderMode = this.config.parameters.renderMode ?? "hybrid";
    const topMargin = this.height * ((1 - verticalSpan) * 0.5);
    const span = this.height * verticalSpan;
    const baseAmp = amplitude * resFactor * 0.7;
    const pointsX = this.pointsX;
    const pointsY = this.pointsY;
    const noise = this.noise;
    const timeDrift = this.elapsed * 0.12;
    const hasNoise = noiseStrength > 0;

    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    for (let layer = 0; layer < layers; layer++) {
      const t = layers === 1 ? 0.5 : layer / (layers - 1);
      const baseY = topMargin + t * span;
      const phase = this.elapsed * (0.65 + t * 0.55) + this.phaseOffsets[layer]! * phaseSpread;
      const freq = (1.6 + t * 1.4) * scale;
      const freq2pi = Math.PI * 2 * freq;
      const freq4pi = Math.PI * 4 * freq * 0.63;
      const phase2 = -phase * 0.72 + t * 3.1;
      const noiseFreqX = freq * 1.8;
      const noiseY = t * 3.4;

      // Single-pass vertex computation reused for both polygon wash and contour stroke
      for (let s = 0; s <= segments; s++) {
        const u = s * invSegments;
        const envelope = 0.35 + Math.sin(u * Math.PI) * 0.65;
        const harmonic =
          Math.sin(u * freq2pi + phase) * 0.58 +
          Math.sin(u * freq4pi + phase2) * 0.28;
        const organic = hasNoise
          ? noise.fbm(u * noiseFreqX + timeDrift, noiseY, 2) * noiseStrength * 1.15
          : 0;
        pointsY[s] = baseY + (harmonic + organic) * baseAmp * envelope;
      }

      if (renderMode !== "lines") {
        // Fill translucent horizon wash behind the contour first
        ctx.beginPath();
        ctx.moveTo(pointsX[0]!, pointsY[0]!);
        for (let s = 1; s <= segments; s++) {
          ctx.lineTo(pointsX[s]!, pointsY[s]!);
        }
        ctx.lineTo(this.width, this.height);
        ctx.lineTo(0, this.height);
        ctx.closePath();
        ctx.fillStyle = this.fillStyles[layer]!;
        ctx.fill();
      }

      if (renderMode !== "filled") {
        ctx.beginPath();
        ctx.moveTo(pointsX[0]!, pointsY[0]!);
        for (let s = 1; s <= segments; s++) {
          ctx.lineTo(pointsX[s]!, pointsY[s]!);
        }
        ctx.strokeStyle = this.strokeStyles[layer]!;
        ctx.lineWidth = Math.max(0.6, strokeWidth * resFactor * (0.72 + t * 0.45));
        ctx.stroke();
      }
    }
  }

  resize(width: number, height: number): void {
    if (!this.canvas) return;
    const nextW = Math.max(1, Math.floor(width));
    const nextH = Math.max(1, Math.floor(height));
    if (nextW === this.width && nextH === this.height) return;
    this.width = nextW;
    this.height = nextH;
    this.canvas.width = nextW;
    this.canvas.height = nextH;
    this.rebuildGeometryCache();
    this.render();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.noise = null;
    this.paletteRgb = [];
    this.phaseOffsets = new Float32Array(0);
    this.pointsX = new Float32Array(0);
    this.pointsY = new Float32Array(0);
    this.fillStyles = [];
    this.strokeStyles = [];
  }
}
