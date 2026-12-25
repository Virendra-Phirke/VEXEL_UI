import type { ArtworkConfig, FlowFieldConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng, SeededNoise2D } from "@/engine/prng";
import {
  parseHexColor,
  rgbToRgbaString,
  samplePaletteRgb,
  type RgbColor,
} from "@/engine/color";

interface ParticleState {
  x: Float32Array;
  y: Float32Array;
  px: Float32Array;
  py: Float32Array;
  life: Float32Array;
  maxLife: Float32Array;
  colorIndex: Uint16Array;
  bucketNext: Int32Array;
}

const TAU = Math.PI * 2;

export class FlowFieldAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = true;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: FlowFieldConfig | null = null;
  private noise: SeededNoise2D | null = null;
  private rand: () => number = () => 0;
  private state: ParticleState | null = null;
  private paletteRgb: RgbColor[] = [];
  private paletteBuckets: string[] = [];
  private bucketHead = new Int32Array(0);
  private bgRgb: RgbColor = { r: 8, g: 8, b: 10 };
  private width = 1;
  private height = 1;
  private dprScale = 1;
  private elapsed = 0;
  private needsInitialFill = true;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "flow-field") {
      throw new Error(`FlowFieldAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.updateDprScale();
    this.noise = new SeededNoise2D(config.seed);
    this.rand = createPrng(config.seed ^ 0x9e3779b9);
    this.rebuildPalette(config);
    this.elapsed = 0;
    this.needsInitialFill = true;

    const count = config.parameters.particleCount;
    this.state = {
      x: new Float32Array(count),
      y: new Float32Array(count),
      px: new Float32Array(count),
      py: new Float32Array(count),
      life: new Float32Array(count),
      maxLife: new Float32Array(count),
      colorIndex: new Uint16Array(count),
      bucketNext: new Int32Array(count),
    };

    for (let i = 0; i < count; i++) {
      this.spawnParticle(i, true);
    }

    this.fillBackground(1);
  }

  /**
   * Mutates live parameters/palette/background in place without rebuilding
   * the permutation table or wiping trails. Returns false if full re-init is needed.
   */
  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || !this.state || nextConfig.algorithm !== "flow-field") {
      return false;
    }
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.particleCount !== this.config.parameters.particleCount
    ) {
      return false;
    }

    const prevBg = this.config.canvas.background;
    const prevPaletteLen = this.paletteBuckets.length;
    this.config = nextConfig;
    this.rebuildPalette(nextConfig);

    if (this.paletteBuckets.length !== prevPaletteLen) {
      const count = nextConfig.parameters.particleCount;
      const maxBucket = this.paletteBuckets.length - 1;
      for (let i = 0; i < count; i++) {
        const norm = (this.state.x[i]! / this.width) * 0.65 + (this.state.y[i]! / this.height) * 0.35;
        this.state.colorIndex[i] = Math.min(maxBucket, Math.max(0, Math.floor((norm % 1) * this.paletteBuckets.length)));
      }
    }

    if (nextConfig.canvas.background !== prevBg) {
      this.needsInitialFill = true;
    }
    return true;
  }

  private rebuildPalette(config: FlowFieldConfig): void {
    this.bgRgb = parseHexColor(config.canvas.background);
    this.paletteRgb = config.palette.map(parseHexColor);
    const strokeAlpha = config.parameters.strokeAlpha ?? 0.56;
    const bucketCount = Math.max(24, config.palette.length * 6);
    this.paletteBuckets = Array.from({ length: bucketCount }, (_, i) => {
      const color = samplePaletteRgb(this.paletteRgb, i / (bucketCount - 1));
      return rgbToRgbaString(color, strokeAlpha);
    });
    if (this.bucketHead.length !== bucketCount) {
      this.bucketHead = new Int32Array(bucketCount);
    }
  }

  private updateDprScale(): void {
    const clientW = this.canvas?.clientWidth || this.width;
    this.dprScale = Math.min(2, Math.max(1, this.width / Math.max(1, clientW)));
  }

  private spawnParticle(i: number, randomAge: boolean): void {
    if (!this.state) return;
    const x = this.rand() * this.width;
    const y = this.rand() * this.height;
    const maxLife = 70 + this.rand() * 190;
    this.state.x[i] = x;
    this.state.y[i] = y;
    this.state.px[i] = x;
    this.state.py[i] = y;
    this.state.maxLife[i] = maxLife;
    this.state.life[i] = randomAge ? this.rand() * maxLife : 0;
    const norm = ((x / this.width) * 0.65 + (y / this.height) * 0.35 + this.rand() * 0.14) % 1;
    this.state.colorIndex[i] = Math.min(
      this.paletteBuckets.length - 1,
      Math.max(0, Math.floor(norm * this.paletteBuckets.length)),
    );
  }

  private fillBackground(alpha: number): void {
    if (!this.ctx || !this.config) return;
    this.ctx.fillStyle =
      alpha >= 1
        ? this.config.canvas.background
        : rgbToRgbaString(this.bgRgb, alpha);
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  update(deltaTime: number): void {
    if (!this.config || !this.state || !this.noise) return;

    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    const stepFactor = dt * 60;
    this.elapsed += dt;

    const { scale, speed, noiseStrength, particleCount } = this.config.parameters;
    const octaves = this.config.parameters.octaves ?? 3;
    const angleBias = ((this.config.parameters.angleOffset ?? 0) * Math.PI) / 180;
    const timeDrift = this.elapsed * 0.045;
    const driftY = timeDrift * 0.6;
    const stepLength = speed * 1.45 * stepFactor * Math.max(0.75, Math.min(2, this.width / 1000));
    const angleMult = TAU * noiseStrength;
    const widthLimit = this.width + 4;
    const heightLimit = this.height + 4;
    const { x, y, px, py, life, maxLife } = this.state;
    const noise = this.noise;

    for (let i = 0; i < particleCount; i++) {
      const cx = x[i]!;
      const cy = y[i]!;
      px[i] = cx;
      py[i] = cy;

      const angle = noise.fbm(cx * scale + timeDrift, cy * scale - driftY, octaves) * angleMult + angleBias;
      const nx = cx + Math.cos(angle) * stepLength;
      const ny = cy + Math.sin(angle) * stepLength;
      const nextLife = life[i]! + stepFactor;

      if (
        nextLife >= maxLife[i]! ||
        nx < -4 ||
        nx > widthLimit ||
        ny < -4 ||
        ny > heightLimit
      ) {
        this.spawnParticle(i, false);
      } else {
        x[i] = nx;
        y[i] = ny;
        life[i] = nextLife;
      }
    }
  }

  render(): void {
    if (!this.ctx || !this.config || !this.state) return;

    const { trailFade, strokeWidth, particleCount } = this.config.parameters;

    if (this.needsInitialFill) {
      this.fillBackground(1);
      this.needsInitialFill = false;
    } else {
      this.fillBackground(trailFade);
    }

    const { x, y, px, py, colorIndex, bucketNext } = this.state;
    const bucketHead = this.bucketHead;
    const bucketCount = this.paletteBuckets.length;
    bucketHead.fill(-1);

    // Zero-allocation intrusive linked lists grouped by palette bucket
    for (let i = 0; i < particleCount; i++) {
      const dx = x[i]! - px[i]!;
      const dy = y[i]! - py[i]!;
      if (dx * dx + dy * dy < 0.01) continue;
      const b = colorIndex[i]!;
      bucketNext[i] = bucketHead[b]!;
      bucketHead[b] = i;
    }

    const ctx = this.ctx;
    ctx.lineCap = this.config.parameters.lineCap ?? "round";
    ctx.lineWidth = strokeWidth * this.dprScale;

    for (let b = 0; b < bucketCount; b++) {
      let idx = bucketHead[b]!;
      if (idx === -1) continue;
      ctx.beginPath();
      ctx.strokeStyle = this.paletteBuckets[b]!;
      while (idx !== -1) {
        ctx.moveTo(px[idx]!, py[idx]!);
        ctx.lineTo(x[idx]!, y[idx]!);
        idx = bucketNext[idx]!;
      }
      ctx.stroke();
    }
  }

  resize(width: number, height: number): void {
    if (!this.canvas || !this.config) return;
    const nextW = Math.max(1, Math.floor(width));
    const nextH = Math.max(1, Math.floor(height));
    if (nextW === this.width && nextH === this.height) {
      this.updateDprScale();
      return;
    }

    const scaleX = nextW / this.width;
    const scaleY = nextH / this.height;
    this.width = nextW;
    this.height = nextH;
    this.canvas.width = nextW;
    this.canvas.height = nextH;
    this.updateDprScale();

    if (this.state) {
      const count = this.config.parameters.particleCount;
      for (let i = 0; i < count; i++) {
        this.state.x[i] = this.state.x[i]! * scaleX;
        this.state.y[i] = this.state.y[i]! * scaleY;
        this.state.px[i] = this.state.x[i]!;
        this.state.py[i] = this.state.y[i]!;
      }
    }
    this.needsInitialFill = true;
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.state = null;
    this.noise = null;
    this.paletteRgb = [];
    this.paletteBuckets = [];
    this.bucketHead = new Int32Array(0);
  }
}
