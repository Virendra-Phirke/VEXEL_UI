import type { ArtworkConfig, FinishMirrorMode } from "@/schemas/artwork-config";
import type { EngineMetrics, GenerativeAlgorithm } from "@/engine/types";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import { drawMirroredCanvas, resolveFinishFx } from "@/engine/finish";

export interface SchedulerOptions {
  onMetrics?: (metrics: EngineMetrics) => void;
  startPaused?: boolean;
}

/**
 * Framework-independent animation loop controller.
 * Manages requestAnimationFrame, delta-time clamping, DPR scaling,
 * in-place live config updates, tab-visibility auto-pause,
 * throttled telemetry callbacks (~2 Hz), and deterministic disposal.
 */
export class RenderingScheduler {
  private readonly canvas: HTMLCanvasElement;
  private readonly displayCtx: CanvasRenderingContext2D | null;
  private readonly onMetrics?: (metrics: EngineMetrics) => void;
  private workCanvas: HTMLCanvasElement | null = null;
  private mirrorMode: FinishMirrorMode = "none";
  private algorithm: GenerativeAlgorithm | null = null;
  private config: ArtworkConfig | null = null;
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private running = false;
  private externallyPaused = false;
  private tabHidden = false;
  private disposed = false;
  private elapsedSeconds = 0;
  private frameCount = 0;
  private metricsAccumulator = 0;
  private framesInWindow = 0;
  private lastFrameMs = 0;
  private width = 1;
  private height = 1;

  private readonly handleVisibilityChange = () => {
    if (typeof document === "undefined") return;
    this.tabHidden = document.visibilityState === "hidden";
    this.syncLoopState();
  };

  constructor(canvas: HTMLCanvasElement, options?: SchedulerOptions) {
    this.canvas = canvas;
    this.displayCtx = canvas.getContext("2d", { alpha: false });
    this.onMetrics = options?.onMetrics;
    this.running = !(options?.startPaused ?? false);
    if (typeof document !== "undefined") {
      this.tabHidden = document.visibilityState === "hidden";
      document.addEventListener("visibilitychange", this.handleVisibilityChange);
    }
  }

  private renderFrame(): void {
    if (!this.algorithm) return;
    this.algorithm.render();
    if (this.mirrorMode !== "none" && this.workCanvas && this.displayCtx) {
      const w = this.width;
      const h = this.height;
      this.displayCtx.save();
      this.displayCtx.translate(w / 2, h / 2);
      drawMirroredCanvas(this.displayCtx, this.workCanvas, w, h, this.mirrorMode);
      this.displayCtx.restore();
    }
  }

  private releaseWorkCanvas(): void {
    if (this.workCanvas) {
      this.workCanvas.width = 0;
      this.workCanvas.height = 0;
      this.workCanvas = null;
    }
  }

  /**
   * Attempts to update the running algorithm in place (preserving trails and
   * avoiding expensive re-initialization/warmup during live slider drags).
   * Falls back to full loadConfig when algorithm, seed, particleCount, mirror mode, or canvas size changes.
   */
  applyConfig(config: ArtworkConfig, warmupSteps = 0): void {
    if (this.disposed) return;

    const nextMirror = resolveFinishFx(config.fx).mirror;
    const mirrorTargetChanged =
      (nextMirror === "none") !== (this.mirrorMode === "none");

    const canUpdateInPlace =
      !mirrorTargetChanged &&
      this.algorithm !== null &&
      this.config !== null &&
      this.config.algorithm === config.algorithm &&
      this.config.canvas.width === config.canvas.width &&
      this.config.canvas.height === config.canvas.height &&
      this.algorithm.updateConfig?.(config) === true;

    if (canUpdateInPlace && this.algorithm) {
      this.config = config;
      this.mirrorMode = nextMirror;
      // Redraw immediately when paused, stateless, or mirror mode changed so feedback feels instant
      if (
        !this.running ||
        this.algorithm.accumulatesTrails === false ||
        nextMirror !== "none"
      ) {
        this.renderFrame();
      }
      return;
    }

    this.loadConfig(config, warmupSteps);
  }

  loadConfig(config: ArtworkConfig, warmupSteps = 0): void {
    if (this.disposed) return;

    this.algorithm?.dispose();
    this.algorithm = null;
    this.config = config;
    this.mirrorMode = resolveFinishFx(config.fx).mirror;
    this.elapsedSeconds = 0;
    this.frameCount = 0;
    this.metricsAccumulator = 0;
    this.framesInWindow = 0;

    const definition = ALGORITHM_REGISTRY[config.algorithm];
    const instance = definition.create();
    this.syncCanvasBackingSize();
    let targetCanvas: HTMLCanvasElement = this.canvas;
    if (this.mirrorMode !== "none" && typeof document !== "undefined") {
      if (!this.workCanvas) this.workCanvas = document.createElement("canvas");
      this.workCanvas.width = this.width;
      this.workCanvas.height = this.height;
      targetCanvas = this.workCanvas;
    } else {
      this.releaseWorkCanvas();
    }
    instance.initialize(targetCanvas, config);
    this.algorithm = instance;

    if (warmupSteps > 0) {
      const fixedDt = 1 / 60;
      const accumulates = instance.accumulatesTrails !== false;
      for (let i = 0; i < warmupSteps; i++) {
        instance.update(fixedDt);
        if (accumulates) {
          instance.render();
        }
        this.elapsedSeconds += fixedDt;
        this.frameCount += 1;
      }
      this.renderFrame();
    } else {
      this.renderFrame();
    }

    this.emitMetrics(0);
    this.syncLoopState();
  }

  private syncCanvasBackingSize(): void {
    if (!this.config) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const maxW = this.config.canvas.width;
    const maxH = this.config.canvas.height;
    const rect = this.canvas.getBoundingClientRect();

    let targetW = maxW;
    let targetH = maxH;
    if (rect.width > 0 && rect.height > 0) {
      const rawW = rect.width * dpr;
      const rawH = rect.height * dpr;
      // Scale uniformly when clamping to maxW/maxH so shapes never stretch horizontally or vertically.
      const scale = Math.min(1, maxW / rawW, maxH / rawH);
      targetW = Math.max(128, Math.round(rawW * scale));
      targetH = Math.max(128, Math.round(rawH * scale));
    }

    this.width = targetW;
    this.height = targetH;
    this.canvas.width = targetW;
    this.canvas.height = targetH;
  }

  resize(): void {
    if (this.disposed || !this.algorithm || !this.config) return;
    const prevW = this.width;
    const prevH = this.height;
    this.syncCanvasBackingSize();
    if (this.width !== prevW || this.height !== prevH) {
      this.algorithm.resize(this.width, this.height);
      if (this.mirrorMode !== "none" && this.workCanvas && this.displayCtx) {
        this.displayCtx.save();
        this.displayCtx.translate(this.width / 2, this.height / 2);
        drawMirroredCanvas(this.displayCtx, this.workCanvas, this.width, this.height, this.mirrorMode);
        this.displayCtx.restore();
      }
    }
  }

  start(): void {
    if (this.disposed || this.running) return;
    this.running = true;
    this.syncLoopState();
  }

  pause(): void {
    this.running = false;
    this.syncLoopState();
  }

  /**
   * Used by viewport observers (e.g., landing hero scrolled off-screen)
   * without overwriting the user's explicit play/pause preference.
   */
  setSuspended(suspended: boolean): void {
    this.externallyPaused = suspended;
    this.syncLoopState();
  }

  private syncLoopState(): void {
    const shouldAnimate =
      !this.disposed && this.running && !this.externallyPaused && !this.tabHidden;

    if (shouldAnimate && this.rafId === null) {
      this.startLoop();
    } else if (!shouldAnimate && this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  step(deltaTime = 1 / 60): void {
    if (this.disposed || !this.algorithm) return;
    const dt = Math.min(Math.max(deltaTime, 0.001), 0.05);
    const t0 = performance.now();
    this.algorithm.update(dt);
    this.renderFrame();
    this.lastFrameMs = performance.now() - t0;
    this.elapsedSeconds += dt;
    this.frameCount += 1;
    this.emitMetrics(0);
  }

  reset(warmupSteps = 0): void {
    if (!this.config) return;
    this.loadConfig(this.config, warmupSteps);
  }

  isRunning(): boolean {
    return this.running;
  }

  getMetrics(): EngineMetrics {
    return {
      fps:
        this.metricsAccumulator > 0
          ? Math.round(this.framesInWindow / this.metricsAccumulator)
          : 0,
      frameMs: this.lastFrameMs,
      elapsedSeconds: this.elapsedSeconds,
      frameCount: this.frameCount,
    };
  }

  private startLoop(): void {
    if (this.disposed || this.rafId !== null) return;
    this.lastTimestamp = performance.now();

    const tick = (now: number) => {
      if (this.disposed || !this.running || this.externallyPaused || this.tabHidden) {
        this.rafId = null;
        return;
      }

      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      if (this.algorithm) {
        const frameStart = performance.now();
        this.algorithm.update(dt);
        this.renderFrame();
        this.lastFrameMs = performance.now() - frameStart;
        this.elapsedSeconds += dt;
        this.frameCount += 1;
        this.framesInWindow += 1;
        this.metricsAccumulator += Math.max(rawDt, 0.001);

        if (this.metricsAccumulator >= 0.45) {
          const fps = Math.round(this.framesInWindow / this.metricsAccumulator);
          this.emitMetrics(fps);
          this.framesInWindow = 0;
          this.metricsAccumulator = 0;
        }
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private emitMetrics(fps: number): void {
    if (!this.onMetrics) return;
    this.onMetrics({
      fps,
      frameMs: Number(this.lastFrameMs.toFixed(1)),
      elapsedSeconds: this.elapsedSeconds,
      frameCount: this.frameCount,
    });
  }

  dispose(): void {
    this.disposed = true;
    this.running = false;
    this.syncLoopState();
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    }
    this.algorithm?.dispose();
    this.algorithm = null;
    this.releaseWorkCanvas();
    this.config = null;
  }
}
