import type { ArtworkConfig, MetaballsConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { parseHexColor, samplePaletteRgb, type RgbColor } from "@/engine/color";

export class MetaballsAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: MetaballsConfig | null = null;
  private offscreen: HTMLCanvasElement | null = null;
  private offCtx: CanvasRenderingContext2D | null = null;
  private imgData: ImageData | null = null;

  private bx = new Float32Array(0);
  private by = new Float32Array(0);
  private bvx = new Float32Array(0);
  private bvy = new Float32Array(0);
  private br = new Float32Array(0);
  private sr = new Uint8Array(0);
  private sg = new Uint8Array(0);
  private sb = new Uint8Array(0);
  private bgRgb: RgbColor = { r: 8, g: 9, b: 12 };

  private width = 1;
  private height = 1;
  private bufW = 140;
  private bufH = 105;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "metaballs") {
      throw new Error(`MetaballsAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);

    if (typeof document !== "undefined") {
      this.offscreen = document.createElement("canvas");
      this.offCtx = this.offscreen.getContext("2d");
    }

    this.initBlobs(config);
    this.rebuildBuffer(config);
    this.render();
  }

  private initBlobs(config: MetaballsConfig): void {
    const rand = createPrng(config.seed ^ 0xd6e8feb8);
    const n = config.parameters.blobCount;
    this.bx = new Float32Array(n);
    this.by = new Float32Array(n);
    this.bvx = new Float32Array(n);
    this.bvy = new Float32Array(n);
    this.br = new Float32Array(n);
    this.sr = new Uint8Array(n);
    this.sg = new Uint8Array(n);
    this.sb = new Uint8Array(n);

    for (let i = 0; i < n; i++) {
      this.bx[i] = 0.22 + rand() * 0.56;
      this.by[i] = 0.22 + rand() * 0.56;
      const a = rand() * Math.PI * 2;
      const spd = 0.08 + rand() * 0.14;
      this.bvx[i] = Math.cos(a) * spd;
      this.bvy[i] = Math.sin(a) * spd;
      this.br[i] = 0.72 + rand() * 0.58;
    }
    this.applyPalette(config);
  }

  private applyPalette(config: MetaballsConfig): void {
    this.bgRgb = parseHexColor(config.canvas.background);
    const paletteRgb = config.palette.map(parseHexColor);
    const n = this.bx.length;
    for (let i = 0; i < n; i++) {
      const c = samplePaletteRgb(paletteRgb, n <= 1 ? 0 : i / (n - 1));
      this.sr[i] = c.r;
      this.sg[i] = c.g;
      this.sb[i] = c.b;
    }
  }

  private rebuildBuffer(config: MetaballsConfig): void {
    const scale = Math.min(0.38, Math.max(0.14, config.parameters.resolution ?? 0.2));
    const maxW = 240;
    const ratio = this.height / Math.max(1, this.width);
    const nw = Math.max(56, Math.min(maxW, Math.round(this.width * scale)));
    const nh = Math.max(42, Math.min(Math.round(maxW * ratio), Math.round(nw * ratio)));
    if (nw === this.bufW && nh === this.bufH && this.imgData) return;
    this.bufW = nw;
    this.bufH = nh;
    if (this.offscreen && this.offCtx) {
      this.offscreen.width = nw;
      this.offscreen.height = nh;
      this.imgData = this.offCtx.createImageData(nw, nh);
    }
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "metaballs") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.blobCount !== this.config.parameters.blobCount
    ) {
      return false;
    }
    this.config = nextConfig;
    this.applyPalette(nextConfig);
    this.rebuildBuffer(nextConfig);
    return true;
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05) * this.config.parameters.speed;
    const pull = (this.config.parameters.orbitPull ?? 0.35) * dt * 0.4;
    const n = this.bx.length;
    for (let i = 0; i < n; i++) {
      let vx = this.bvx[i]! + (0.5 - this.bx[i]!) * pull;
      let vy = this.bvy[i]! + (0.5 - this.by[i]!) * pull;
      const spd = Math.hypot(vx, vy);
      if (spd > 0.32) {
        vx = (vx / spd) * 0.32;
        vy = (vy / spd) * 0.32;
      }
      let nx = this.bx[i]! + vx * dt;
      let ny = this.by[i]! + vy * dt;
      if (nx < 0.12 || nx > 0.88) {
        nx = Math.min(0.88, Math.max(0.12, nx));
        vx *= -1;
      }
      if (ny < 0.12 || ny > 0.88) {
        ny = Math.min(0.88, Math.max(0.12, ny));
        vy *= -1;
      }
      this.bx[i] = nx;
      this.by[i] = ny;
      this.bvx[i] = vx;
      this.bvy[i] = vy;
    }
  }

  render(): void {
    if (!this.ctx || !this.config || !this.offscreen || !this.offCtx || !this.imgData) return;
    const { blobRadius, threshold, softness } = this.config.parameters;
    const renderStyle = this.config.parameters.renderStyle ?? "liquid";
    const bw = this.bufW;
    const bh = this.bufH;
    const asp = bw / Math.max(1, bh);
    const data = this.imgData.data;
    const bg = this.bgRgb;
    const n = this.bx.length;
    const invSoft = 1 / Math.max(0.03, softness);

    for (let py = 0; py < bh; py++) {
      const uy = (py + 0.5) / bh;
      for (let px = 0; px < bw; px++) {
        const ux = ((px + 0.5) / bw) * asp;
        let field = 0;
        let cr = 0;
        let cg = 0;
        let cb = 0;

        for (let i = 0; i < n; i++) {
          const dx = ux - this.bx[i]! * asp;
          const dy = uy - this.by[i]!;
          const r = blobRadius * this.br[i]!;
          const contrib = (r * r) / (dx * dx + dy * dy + 0.0025);
          field += contrib;
          cr += this.sr[i]! * contrib;
          cg += this.sg[i]! * contrib;
          cb += this.sb[i]! * contrib;
        }

        const invF = 1 / Math.max(0.0001, field);
        const mr = cr * invF;
        const mg = cg * invF;
        const mb = cb * invF;
        const off = (py * bw + px) * 4;

        if (renderStyle === "outline") {
          const distEdge = Math.abs(field - threshold) * invSoft;
          const band = Math.max(0, 1 - distEdge * 2.2);
          data[off] = Math.min(255, Math.max(0, bg.r + (mr - bg.r) * band));
          data[off + 1] = Math.min(255, Math.max(0, bg.g + (mg - bg.g) * band));
          data[off + 2] = Math.min(255, Math.max(0, bg.b + (mb - bg.b) * band));
        } else if (renderStyle === "iridescent") {
          const iso = Math.max(0, Math.min(1, (field - threshold + softness) * invSoft * 0.5));
          const rim = Math.max(0, 1 - Math.abs(field - threshold) * invSoft * 1.8);
          const sheen = Math.sin(field * 4.2) * 0.5 + 0.5;
          const rVal = bg.r + (mr - bg.r) * (iso * 0.72 + rim * 0.55) + sheen * iso * 48;
          const gVal = bg.g + (mg - bg.g) * (iso * 0.72 + rim * 0.55) + (1 - sheen) * iso * 38;
          const bVal = bg.b + (mb - bg.b) * (iso * 0.72 + rim * 0.55) + rim * 60;
          data[off] = Math.min(255, Math.max(0, rVal));
          data[off + 1] = Math.min(255, Math.max(0, gVal));
          data[off + 2] = Math.min(255, Math.max(0, bVal));
        } else {
          const iso = Math.max(0, Math.min(1, (field - threshold + softness) * invSoft * 0.5));
          const highlight = Math.max(0, Math.min(0.45, (field - threshold - 0.35) * 0.22));
          data[off] = Math.min(255, Math.max(0, bg.r + (mr - bg.r) * iso + highlight * 140));
          data[off + 1] = Math.min(255, Math.max(0, bg.g + (mg - bg.g) * iso + highlight * 140));
          data[off + 2] = Math.min(255, Math.max(0, bg.b + (mb - bg.b) * iso + highlight * 155));
        }
        data[off + 3] = 255;
      }
    }

    this.offCtx.putImageData(this.imgData, 0, 0);
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(this.offscreen, 0, 0, this.width, this.height);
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
  }
}
