import type { ArtworkConfig, VoronoiCellsConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { parseHexColor, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class VoronoiCellsAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: VoronoiCellsConfig | null = null;
  private offscreen: HTMLCanvasElement | null = null;
  private offCtx: CanvasRenderingContext2D | null = null;
  private imgData: ImageData | null = null;

  private sx = new Float32Array(0);
  private sy = new Float32Array(0);
  private svx = new Float32Array(0);
  private svy = new Float32Array(0);
  private sr = new Uint8Array(0);
  private sg = new Uint8Array(0);
  private sb = new Uint8Array(0);
  private bgRgb: RgbColor = { r: 8, g: 9, b: 12 };

  private width = 1;
  private height = 1;
  private bufW = 160;
  private bufH = 120;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "voronoi-cells") {
      throw new Error(`VoronoiCellsAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.elapsed = 0;

    if (typeof document !== "undefined") {
      this.offscreen = document.createElement("canvas");
      this.offCtx = this.offscreen.getContext("2d");
    }

    this.initSites(config);
    this.rebuildBuffer(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "voronoi-cells") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.cellCount !== this.config.parameters.cellCount
    ) {
      return false;
    }
    this.config = nextConfig;
    this.applyPalette(nextConfig);
    this.rebuildBuffer(nextConfig);
    return true;
  }

  private initSites(config: VoronoiCellsConfig): void {
    const count = config.parameters.cellCount;
    const rand = createPrng(config.seed ^ 0x6c8e9cf5);
    this.sx = new Float32Array(count);
    this.sy = new Float32Array(count);
    this.svx = new Float32Array(count);
    this.svy = new Float32Array(count);
    this.sr = new Uint8Array(count);
    this.sg = new Uint8Array(count);
    this.sb = new Uint8Array(count);

    for (let i = 0; i < count; i++) {
      this.sx[i] = rand();
      this.sy[i] = rand();
      const angle = rand() * Math.PI * 2;
      const spd = 0.04 + rand() * 0.09;
      this.svx[i] = Math.cos(angle) * spd;
      this.svy[i] = Math.sin(angle) * spd;
    }
    this.applyPalette(config);
  }

  private applyPalette(config: VoronoiCellsConfig): void {
    this.bgRgb = parseHexColor(config.canvas.background);
    const paletteRgb = config.palette.map(parseHexColor);
    const count = this.sx.length;
    for (let i = 0; i < count; i++) {
      const c = samplePaletteRgb(paletteRgb, count <= 1 ? 0 : i / (count - 1));
      this.sr[i] = c.r;
      this.sg[i] = c.g;
      this.sb[i] = c.b;
    }
  }

  private rebuildBuffer(config: VoronoiCellsConfig): void {
    const scale = Math.min(0.45, Math.max(0.15, config.parameters.resolution ?? 0.24));
    const maxW = 280;
    const ratio = this.height / Math.max(1, this.width);
    const nextW = Math.max(64, Math.min(maxW, Math.round(this.width * scale)));
    const nextH = Math.max(48, Math.min(Math.round(maxW * ratio), Math.round(nextW * ratio)));
    if (nextW === this.bufW && nextH === this.bufH && this.imgData) return;
    this.bufW = nextW;
    this.bufH = nextH;
    if (this.offscreen && this.offCtx) {
      this.offscreen.width = nextW;
      this.offscreen.height = nextH;
      this.imgData = this.offCtx.createImageData(nextW, nextH);
    }
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05) * this.config.parameters.speed;
    this.elapsed += dt;
    const n = this.sx.length;
    for (let i = 0; i < n; i++) {
      let nx = this.sx[i]! + this.svx[i]! * dt;
      let ny = this.sy[i]! + this.svy[i]! * dt;
      if (nx < 0) {
        nx = 0;
        this.svx[i] = Math.abs(this.svx[i]!);
      } else if (nx > 1) {
        nx = 1;
        this.svx[i] = -Math.abs(this.svx[i]!);
      }
      if (ny < 0) {
        ny = 0;
        this.svy[i] = Math.abs(this.svy[i]!);
      } else if (ny > 1) {
        ny = 1;
        this.svy[i] = -Math.abs(this.svy[i]!);
      }
      this.sx[i] = nx;
      this.sy[i] = ny;
    }
  }

  render(): void {
    if (!this.ctx || !this.config || !this.offscreen || !this.offCtx || !this.imgData) return;
    const { edgeSharpness, edgeGlow, contrast } = this.config.parameters;
    const metric = this.config.parameters.metric ?? "euclidean";
    const cellStyle = this.config.parameters.cellStyle ?? "stained";
    const showSites = this.config.parameters.showSites ?? false;

    const bw = this.bufW;
    const bh = this.bufH;
    const aspect = bw / Math.max(1, bh);
    const data = this.imgData.data;
    const n = this.sx.length;
    const bg = this.bgRgb;
    const sx = this.sx;
    const sy = this.sy;
    const sr = this.sr;
    const sg = this.sg;
    const sb = this.sb;
    const invSharp = 1 / Math.max(0.005, edgeSharpness);

    for (let py = 0; py < bh; py++) {
      const uy = (py + 0.5) / bh;
      for (let px = 0; px < bw; px++) {
        const ux = ((px + 0.5) / bw) * aspect;
        let d1 = 1e9;
        let d2 = 1e9;
        let nearest = 0;

        for (let i = 0; i < n; i++) {
          const dx = ux - sx[i]! * aspect;
          const dy = uy - sy[i]!;
          let d: number;
          if (metric === "manhattan") {
            d = (Math.abs(dx) + Math.abs(dy)) * 0.72;
          } else if (metric === "chebyshev") {
            d = Math.max(Math.abs(dx), Math.abs(dy));
          } else {
            d = Math.sqrt(dx * dx + dy * dy);
          }
          if (d < d1) {
            d2 = d1;
            d1 = d;
            nearest = i;
          } else if (d < d2) {
            d2 = d;
          }
        }

        const edge = Math.max(0, 1 - (d2 - d1) * invSharp);
        const ridge = edge * edge * edgeGlow;
        const depth = Math.max(0, Math.min(1, 1 - d1 * 2.2 * contrast));
        const off = (py * bw + px) * 4;

        if (cellStyle === "ridge") {
          const cr = bg.r + (sr[nearest]! - bg.r) * (ridge + depth * 0.14);
          const cg = bg.g + (sg[nearest]! - bg.g) * (ridge + depth * 0.14);
          const cb = bg.b + (sb[nearest]! - bg.b) * (ridge + depth * 0.14);
          data[off] = Math.min(255, Math.max(0, cr));
          data[off + 1] = Math.min(255, Math.max(0, cg));
          data[off + 2] = Math.min(255, Math.max(0, cb));
        } else if (cellStyle === "crystal") {
          const facet = Math.pow(d2 - d1, 0.55) * 1.9;
          const shade = Math.min(1.25, 0.28 + facet * 0.65 * contrast + ridge);
          data[off] = Math.min(255, Math.max(0, bg.r + (sr[nearest]! - bg.r) * shade));
          data[off + 1] = Math.min(255, Math.max(0, bg.g + (sg[nearest]! - bg.g) * shade));
          data[off + 2] = Math.min(255, Math.max(0, bg.b + (sb[nearest]! - bg.b) * shade));
        } else {
          // Stained glass fill + glowing cell seams
          const fillMix = 0.26 + depth * 0.56;
          const rBase = bg.r + (sr[nearest]! - bg.r) * fillMix;
          const gBase = bg.g + (sg[nearest]! - bg.g) * fillMix;
          const bBase = bg.b + (sb[nearest]! - bg.b) * fillMix;
          data[off] = Math.min(255, Math.max(0, rBase + edge * edgeGlow * 120));
          data[off + 1] = Math.min(255, Math.max(0, gBase + edge * edgeGlow * 120));
          data[off + 2] = Math.min(255, Math.max(0, bBase + edge * edgeGlow * 135));
        }
        data[off + 3] = 255;
      }
    }

    this.offCtx.putImageData(this.imgData, 0, 0);
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(this.offscreen, 0, 0, this.width, this.height);

    if (showSites) {
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      const r = Math.max(1.5, this.width * 0.0025);
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const x = sx[i]! * this.width;
        const y = sy[i]! * this.height;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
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
    this.rebuildBuffer(this.config);
    this.render();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.offscreen = null;
    this.offCtx = null;
    this.imgData = null;
    this.sx = new Float32Array(0);
    this.sy = new Float32Array(0);
    this.svx = new Float32Array(0);
    this.svy = new Float32Array(0);
  }
}
