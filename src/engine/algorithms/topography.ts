import type { ArtworkConfig, TopographyConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { SeededNoise2D } from "@/engine/prng";
import { parseHexColor, rgbToRgbaString, samplePaletteRgb } from "@/engine/color";

// Marching-squares edge segment lookup table (edge 0=top, 1=right, 2=bottom, 3=left)
const MS_SEGMENTS: readonly (readonly [number, number][])[] = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [
    [0, 3],
    [2, 1],
  ],
  [[0, 2]],
  [[0, 3]],
  [[0, 3]],
  [[0, 2]],
  [
    [0, 1],
    [3, 2],
  ],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  [],
];

export class TopographyAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: TopographyConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private field = new Float32Array(0);
  private levelColors: string[] = [];
  private bandColors: string[] = [];
  private gridW = 52;
  private gridH = 40;
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "topography") {
      throw new Error(`TopographyAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.noise = new SeededNoise2D(config.seed ^ 0x3b9aca07);
    this.elapsed = 0;
    this.rebuildCaches(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "topography") return false;
    if (nextConfig.seed !== this.config.seed) return false;
    this.config = nextConfig;
    this.rebuildCaches(nextConfig);
    return true;
  }

  private rebuildCaches(config: TopographyConfig): void {
    const baseGrid = config.parameters.gridSize ?? 52;
    const ratio = this.height / Math.max(1, this.width);
    this.gridW = Math.max(24, baseGrid);
    this.gridH = Math.max(18, Math.round(baseGrid * ratio));
    const needed = (this.gridW + 1) * (this.gridH + 1);
    if (this.field.length !== needed) {
      this.field = new Float32Array(needed);
    }

    const paletteRgb = config.palette.map(parseHexColor);
    const levels = config.parameters.levels;
    const lineOpacity = config.parameters.lineOpacity ?? 0.85;
    this.levelColors = Array.from({ length: levels }, (_, i) => {
      const t = levels <= 1 ? 0.5 : i / (levels - 1);
      return rgbToRgbaString(samplePaletteRgb(paletteRgb, t), lineOpacity * (0.45 + t * 0.55));
    });
    this.bandColors = Array.from({ length: levels }, (_, i) => {
      const t = levels <= 1 ? 0.5 : i / (levels - 1);
      return rgbToRgbaString(samplePaletteRgb(paletteRgb, t), 0.1 + t * 0.12);
    });
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt * this.config.parameters.speed;
  }

  render(): void {
    if (!this.ctx || !this.config || !this.noise) return;
    const ctx = this.ctx;
    const { levels, scale, strokeWidth } = this.config.parameters;
    const octaves = this.config.parameters.octaves ?? 3;
    const majorEvery = this.config.parameters.majorEvery ?? 4;
    const fillBands = this.config.parameters.fillBands ?? false;

    const w = this.width;
    const h = this.height;
    const gw = this.gridW;
    const gh = this.gridH;
    const stride = gw + 1;
    const cellW = w / gw;
    const cellH = h / gh;
    const aspect = w / Math.max(1, h);
    const driftX = this.elapsed * 0.065;
    const driftY = this.elapsed * 0.038;
    const field = this.field;
    const noise = this.noise;

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    // Sample drifting elevation scalar field once per frame
    for (let gy = 0; gy <= gh; gy++) {
      const ny = (gy / gh) * scale + driftY;
      const row = gy * stride;
      for (let gx = 0; gx <= gw; gx++) {
        const nx = (gx / gw) * scale * aspect + driftX;
        const val = noise.fbm(nx, ny, octaves) * 0.5 + 0.5;
        field[row + gx] = val;
      }
    }

    // Optional tinted hypsometric elevation bands
    if (fillBands) {
      for (let gy = 0; gy < gh; gy++) {
        const row = gy * stride;
        const y0 = gy * cellH;
        for (let gx = 0; gx < gw; gx++) {
          const avg =
            (field[row + gx]! +
              field[row + gx + 1]! +
              field[row + stride + gx]! +
              field[row + stride + gx + 1]!) *
            0.25;
          const band = Math.min(levels - 1, Math.max(0, Math.floor(avg * levels)));
          ctx.fillStyle = this.bandColors[band]!;
          ctx.fillRect(gx * cellW, y0, cellW + 0.6, cellH + 0.6);
        }
      }
    }

    const resFactor = Math.max(0.7, Math.min(2, w / 1100));
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const edgeX = new Float32Array(4);
    const edgeY = new Float32Array(4);

    for (let l = 1; l < levels; l++) {
      const threshold = 0.08 + (l / levels) * 0.84;
      const isMajor = majorEvery > 0 && l % majorEvery === 0;
      ctx.beginPath();
      ctx.strokeStyle = this.levelColors[l]!;
      ctx.lineWidth = Math.max(0.5, strokeWidth * resFactor * (isMajor ? 1.65 : 0.82));

      for (let gy = 0; gy < gh; gy++) {
        const row = gy * stride;
        const y0 = gy * cellH;
        for (let gx = 0; gx < gw; gx++) {
          const v0 = field[row + gx]!;
          const v1 = field[row + gx + 1]!;
          const v2 = field[row + stride + gx + 1]!;
          const v3 = field[row + stride + gx]!;

          let code = 0;
          if (v0 >= threshold) code |= 8;
          if (v1 >= threshold) code |= 4;
          if (v2 >= threshold) code |= 2;
          if (v3 >= threshold) code |= 1;
          if (code === 0 || code === 15) continue;

          const x0 = gx * cellW;
          const tTop = (threshold - v0) / (v1 - v0 || 1e-6);
          const tRight = (threshold - v1) / (v2 - v1 || 1e-6);
          const tBottom = (threshold - v3) / (v2 - v3 || 1e-6);
          const tLeft = (threshold - v0) / (v3 - v0 || 1e-6);

          edgeX[0] = x0 + Math.min(1, Math.max(0, tTop)) * cellW;
          edgeY[0] = y0;
          edgeX[1] = x0 + cellW;
          edgeY[1] = y0 + Math.min(1, Math.max(0, tRight)) * cellH;
          edgeX[2] = x0 + Math.min(1, Math.max(0, tBottom)) * cellW;
          edgeY[2] = y0 + cellH;
          edgeX[3] = x0;
          edgeY[3] = y0 + Math.min(1, Math.max(0, tLeft)) * cellH;

          const segs = MS_SEGMENTS[code]!;
          for (let s = 0; s < segs.length; s++) {
            const pair = segs[s]!;
            ctx.moveTo(edgeX[pair[0]]!, edgeY[pair[0]]!);
            ctx.lineTo(edgeX[pair[1]]!, edgeY[pair[1]]!);
          }
        }
      }
      ctx.stroke();
    }
  }

  resize(width: number, height: number): void {
    if (!this.canvas || !this.config) return;
    const nw = Math.max(1, Math.floor(width));
    const nh = Math.max(1, Math.floor(height));
    if (nw === this.width && nh === this.height) return;
    this.width = nw;
    this.height = nh;
    this.canvas.width = nw;
    this.canvas.height = nh;
    this.rebuildCaches(this.config);
    this.render();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.noise = null;
    this.field = new Float32Array(0);
    this.levelColors = [];
    this.bandColors = [];
  }
}
