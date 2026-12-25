import type {
  FinishBlendMode,
  FinishFxConfig,
  FinishMirrorMode,
} from "@/schemas/artwork-config";
import { createPrng } from "@/engine/prng";

export function toCssBlendMode(
  mode: FinishBlendMode,
): "normal" | "plus-lighter" | "screen" | "multiply" | "overlay" {
  if (mode === "lighter") return "plus-lighter";
  if (mode === "source-over") return "normal";
  return mode;
}

export function drawMirroredCanvas(
  ctx: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  w: number,
  h: number,
  mirror: FinishMirrorMode,
): void {
  if (mirror === "quad") {
    const hw = w / 2;
    const hh = h / 2;
    ctx.drawImage(sourceCanvas, 0, 0, hw, hh, -hw, -hh, hw, hh);
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(sourceCanvas, 0, 0, hw, hh, -hw, -hh, hw, hh);
    ctx.restore();
    ctx.save();
    ctx.scale(1, -1);
    ctx.drawImage(sourceCanvas, 0, 0, hw, hh, -hw, -hh, hw, hh);
    ctx.restore();
    ctx.save();
    ctx.scale(-1, -1);
    ctx.drawImage(sourceCanvas, 0, 0, hw, hh, -hw, -hh, hw, hh);
    ctx.restore();
  } else if (mirror === "x") {
    ctx.drawImage(sourceCanvas, 0, 0, w / 2, h, -w / 2, -h / 2, w / 2, h);
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(sourceCanvas, 0, 0, w / 2, h, -w / 2, -h / 2, w / 2, h);
    ctx.restore();
  } else if (mirror === "y") {
    ctx.drawImage(sourceCanvas, 0, 0, w, h / 2, -w / 2, -h / 2, w, h / 2);
    ctx.save();
    ctx.scale(1, -1);
    ctx.drawImage(sourceCanvas, 0, 0, w, h / 2, -w / 2, -h / 2, w, h / 2);
    ctx.restore();
  } else {
    ctx.drawImage(sourceCanvas, -w / 2, -h / 2);
  }
}

export const DEFAULT_FINISH_FX: FinishFxConfig = {
  opacity: 1,
  blendMode: "source-over",
  rotation: 0,
  blur: 0,
  contrast: 1,
  saturate: 1,
  brightness: 1,
  vignette: 0,
  grain: 0,
  glow: 0,
  scanlines: 0,
  mirror: "none",
};

export function resolveFinishFx(fx: Partial<FinishFxConfig> | undefined): FinishFxConfig {
  if (!fx) return DEFAULT_FINISH_FX;
  return { ...DEFAULT_FINISH_FX, ...fx };
}

export function isDefaultFinishFx(fx: Partial<FinishFxConfig> | undefined): boolean {
  const r = resolveFinishFx(fx);
  return (
    r.opacity === 1 &&
    r.blendMode === "source-over" &&
    r.rotation === 0 &&
    r.blur === 0 &&
    r.contrast === 1 &&
    r.saturate === 1 &&
    r.brightness === 1 &&
    r.vignette === 0 &&
    r.grain === 0 &&
    r.glow === 0 &&
    r.scanlines === 0 &&
    r.mirror === "none"
  );
}

export function buildFinishCssFilter(fx: FinishFxConfig): string {
  const parts: string[] = [];
  if (fx.blur > 0.05) parts.push(`blur(${fx.blur.toFixed(1)}px)`);
  if (Math.abs(fx.contrast - 1) > 0.01) parts.push(`contrast(${fx.contrast.toFixed(2)})`);
  if (Math.abs(fx.saturate - 1) > 0.01) parts.push(`saturate(${fx.saturate.toFixed(2)})`);
  if (Math.abs(fx.brightness - 1) > 0.01) parts.push(`brightness(${fx.brightness.toFixed(2)})`);
  return parts.length > 0 ? parts.join(" ") : "none";
}

export function buildMirrorCssTransform(fx: FinishFxConfig): string {
  // Mirror symmetry (x/y/quad) is composited identically on Canvas 2D in both preview and export.
  return Math.abs(fx.rotation) > 0.1 ? `rotate(${fx.rotation}deg)` : "none";
}

/**
 * Applies post-processing finish passes (mirror symmetry, rotation, CSS tone filter,
 * glow, vignette, scanlines, and seeded analog grain) onto a destination export canvas.
 */
export function compositeFinishedCanvas(
  sourceCanvas: HTMLCanvasElement,
  background: string,
  rawFx: Partial<FinishFxConfig> | undefined,
  seed: number,
  primaryHex: string,
): HTMLCanvasElement {
  const fx = resolveFinishFx(rawFx);
  if (isDefaultFinishFx(fx)) return sourceCanvas;

  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const ctx = out.getContext("2d", { alpha: false });
  if (!ctx) return sourceCanvas;

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalAlpha = fx.opacity;
  ctx.globalCompositeOperation = fx.blendMode;
  const filter = buildFinishCssFilter(fx);
  if (filter !== "none" && "filter" in ctx) {
    ctx.filter = filter;
  }

  ctx.translate(w / 2, h / 2);
  if (Math.abs(fx.rotation) > 0.1) {
    ctx.rotate((fx.rotation * Math.PI) / 180);
  }

  drawMirroredCanvas(ctx, sourceCanvas, w, h, fx.mirror);
  ctx.restore();

  // Center luminous glow halo
  if (fx.glow > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.55);
    const alphaHex = Math.round(fx.glow * 0.35 * 255).toString(16).padStart(2, "0");
    grad.addColorStop(0, `${primaryHex}${alphaHex}`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // Optical vignette
  if (fx.vignette > 0.01) {
    const inner = Math.max(w, h) * 0.22;
    const outer = Math.hypot(w, h) * 0.55;
    const vig = ctx.createRadialGradient(w / 2, h / 2, inner, w / 2, h / 2, outer);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, `rgba(0,0,0,${fx.vignette.toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  // Crisp scanlines
  if (fx.scanlines > 0.01) {
    ctx.fillStyle = `rgba(0,0,0,${fx.scanlines.toFixed(3)})`;
    const step = Math.max(2, Math.round(h / 240));
    for (let y = 0; y < h; y += step * 2) {
      ctx.fillRect(0, y, w, Math.max(1, Math.round(step * 0.65)));
    }
  }

  // Deterministic analog film grain tile
  if (fx.grain > 0.005) {
    const tile = document.createElement("canvas");
    tile.width = 96;
    tile.height = 96;
    const tCtx = tile.getContext("2d");
    if (tCtx) {
      const img = tCtx.createImageData(96, 96);
      const rand = createPrng(seed ^ 0x5f3759df);
      const alpha = Math.round(Math.min(1, fx.grain * 1.1) * 255);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.floor(rand() * 255);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = alpha;
      }
      tCtx.putImageData(img, 0, 0);
      const pat = ctx.createPattern(tile, "repeat");
      if (pat) {
        ctx.save();
        ctx.globalCompositeOperation = "overlay";
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      tile.width = 0;
      tile.height = 0;
    }
  }

  return out;
}
