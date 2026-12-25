import type { ArtworkConfig, CircuitTracesConfig } from "@/schemas/artwork-config";
import type { GenerativeAlgorithm } from "@/engine/types";
import { createPrng } from "@/engine/prng";
import { isLightColor, parseHexColor, rgbToRgbaString, samplePaletteRgb, type RgbColor } from "@/engine/color";

interface TracePoint {
  x: number;
  y: number;
}

interface TracePath {
  points: TracePoint[];
  cumLen: number[];
  totalLen: number;
  speedScale: number;
  phase: number;
  color: RgbColor;
}

export class CircuitTracesAlgorithm implements GenerativeAlgorithm {
  readonly accumulatesTrails = false;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private config: CircuitTracesConfig | null = null;
  private traces: TracePath[] = [];
  private width = 1;
  private height = 1;
  private elapsed = 0;

  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void {
    if (config.algorithm !== "circuit-traces") {
      throw new Error(`CircuitTracesAlgorithm received mismatched algorithm: ${config.algorithm}`);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.config = config;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.elapsed = 0;
    this.buildTraces(config);
    this.render();
  }

  updateConfig(nextConfig: ArtworkConfig): boolean {
    if (!this.config || nextConfig.algorithm !== "circuit-traces") return false;
    if (
      nextConfig.seed !== this.config.seed ||
      nextConfig.parameters.traceCount !== this.config.parameters.traceCount ||
      nextConfig.parameters.gridSize !== this.config.parameters.gridSize ||
      Boolean(nextConfig.parameters.diagonalMode) !== Boolean(this.config.parameters.diagonalMode)
    ) {
      return false;
    }
    this.config = nextConfig;
    const paletteRgb = nextConfig.palette.map(parseHexColor);
    for (let i = 0; i < this.traces.length; i++) {
      this.traces[i]!.color = samplePaletteRgb(
        paletteRgb,
        this.traces.length <= 1 ? 0 : i / (this.traces.length - 1),
      );
    }
    return true;
  }

  private buildTraces(config: CircuitTracesConfig): void {
    const rand = createPrng(config.seed ^ 0x7f4a7c15);
    const paletteRgb = config.palette.map(parseHexColor);
    const cell = Math.max(12, config.parameters.gridSize);
    const cols = Math.max(6, Math.floor(this.width / cell));
    const rows = Math.max(6, Math.floor(this.height / cell));
    const diagonal = config.parameters.diagonalMode ?? true;

    const dirs = diagonal
      ? [
          [1, 0], [-1, 0], [0, 1], [0, -1],
          [1, 1], [-1, 1], [1, -1], [-1, -1],
        ]
      : [
          [1, 0], [-1, 0], [0, 1], [0, -1],
        ];

    const traces: TracePath[] = [];
    for (let i = 0; i < config.parameters.traceCount; i++) {
      let gx = Math.floor(rand() * cols);
      let gy = Math.floor(rand() * rows);
      const steps = 4 + Math.floor(rand() * 7);
      const pts: TracePoint[] = [{ x: (gx + 0.5) / cols, y: (gy + 0.5) / rows }];
      let dirIdx = Math.floor(rand() * dirs.length);

      for (let s = 0; s < steps; s++) {
        if (rand() < 0.55) {
          dirIdx = Math.floor(rand() * dirs.length);
        }
        const d = dirs[dirIdx]!;
        const len = 1 + Math.floor(rand() * 4);
        const nx = Math.max(0, Math.min(cols - 1, gx + d[0]! * len));
        const ny = Math.max(0, Math.min(rows - 1, gy + d[1]! * len));
        if (nx === gx && ny === gy) continue;
        gx = nx;
        gy = ny;
        pts.push({ x: (gx + 0.5) / cols, y: (gy + 0.5) / rows });
      }

      if (pts.length < 2) continue;
      const cumLen: number[] = [0];
      let total = 0;
      for (let k = 1; k < pts.length; k++) {
        total += Math.hypot(pts[k]!.x - pts[k - 1]!.x, pts[k]!.y - pts[k - 1]!.y);
        cumLen.push(total);
      }
      if (total < 0.05) continue;

      traces.push({
        points: pts,
        cumLen,
        totalLen: total,
        speedScale: 0.45 + rand() * 0.9,
        phase: rand(),
        color: samplePaletteRgb(paletteRgb, i / Math.max(1, config.parameters.traceCount - 1)),
      });
    }
    this.traces = traces;
  }

  private samplePoint(trace: TracePath, dist: number): TracePoint {
    const clamped = Math.max(0, Math.min(trace.totalLen, dist));
    const cum = trace.cumLen;
    for (let i = 1; i < cum.length; i++) {
      if (clamped <= cum[i]!) {
        const seg = Math.max(1e-5, cum[i]! - cum[i - 1]!);
        const t = (clamped - cum[i - 1]!) / seg;
        const a = trace.points[i - 1]!;
        const b = trace.points[i]!;
        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      }
    }
    return trace.points[trace.points.length - 1]!;
  }

  update(deltaTime: number): void {
    if (!this.config) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    this.elapsed += dt * this.config.parameters.speed;
  }

  render(): void {
    if (!this.ctx || !this.config) return;
    const ctx = this.ctx;
    const { pulseLength, lineWidth } = this.config.parameters;
    const nodeRadius = this.config.parameters.nodeRadius ?? 3.6;
    const baseAlpha = this.config.parameters.baseAlpha ?? 0.2;
    const glowNodes = this.config.parameters.glowNodes ?? true;
    const lightBg = isLightColor(this.config.canvas.background);

    const w = this.width;
    const h = this.height;
    const rf = Math.max(0.7, Math.min(2, w / 1100));

    ctx.fillStyle = this.config.canvas.background;
    ctx.fillRect(0, 0, w, h);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let i = 0; i < this.traces.length; i++) {
      const tr = this.traces[i]!;
      const pts = tr.points;

      // Base PCB copper route
      ctx.beginPath();
      ctx.moveTo(pts[0]!.x * w, pts[0]!.y * h);
      for (let k = 1; k < pts.length; k++) {
        ctx.lineTo(pts[k]!.x * w, pts[k]!.y * h);
      }
      ctx.strokeStyle = rgbToRgbaString(tr.color, lightBg ? baseAlpha * 1.15 : baseAlpha);
      ctx.lineWidth = Math.max(0.7, lineWidth * rf);
      ctx.stroke();

      // Animated data pulse traveling along the route
      const headFrac = (this.elapsed * 0.28 * tr.speedScale + tr.phase) % 1.35;
      const headDist = headFrac * tr.totalLen;
      const tailDist = headDist - tr.totalLen * pulseLength;
      if (headDist > 0 && tailDist < tr.totalLen) {
        const subSteps = 10;
        const start = Math.max(0, tailDist);
        const end = Math.min(tr.totalLen, headDist);
        const p0 = this.samplePoint(tr, start);
        ctx.beginPath();
        ctx.moveTo(p0.x * w, p0.y * h);
        for (let s = 1; s <= subSteps; s++) {
          const d = start + ((end - start) * s) / subSteps;
          const p = this.samplePoint(tr, d);
          ctx.lineTo(p.x * w, p.y * h);
        }
        ctx.strokeStyle = rgbToRgbaString(tr.color, 0.92);
        ctx.lineWidth = Math.max(1.2, lineWidth * rf * 1.65);
        ctx.stroke();

        // Glowing pulse tip spark
        const tip = this.samplePoint(tr, end);
        if (glowNodes) {
          ctx.fillStyle = rgbToRgbaString(tr.color, 0.28);
          ctx.beginPath();
          ctx.arc(tip.x * w, tip.y * h, nodeRadius * rf * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = rgbToRgbaString(tr.color, 0.98);
        ctx.beginPath();
        ctx.arc(tip.x * w, tip.y * h, nodeRadius * rf * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      // Solder pad / via circles at start & end terminals
      for (const endPt of [pts[0]!, pts[pts.length - 1]!]) {
        const ex = endPt.x * w;
        const ey = endPt.y * h;
        ctx.fillStyle = this.config.canvas.background;
        ctx.strokeStyle = rgbToRgbaString(tr.color, Math.min(1, baseAlpha + 0.35));
        ctx.lineWidth = Math.max(1, lineWidth * rf * 0.9);
        ctx.beginPath();
        ctx.arc(ex, ey, nodeRadius * rf, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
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
    this.render();
  }

  dispose(): void {
    this.canvas = null;
    this.ctx = null;
    this.traces = [];
  }
}
