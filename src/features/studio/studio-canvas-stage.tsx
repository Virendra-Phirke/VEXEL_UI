"use client";

import { useState, type DragEvent } from "react";
import { LayoutTemplate, Upload } from "lucide-react";
import type { ArtworkConfig } from "@/schemas/artwork-config";
import {
  buildFinishCssFilter,
  buildMirrorCssTransform,
  resolveFinishFx,
  toCssBlendMode,
} from "@/engine/finish";
import { isLightColor } from "@/engine/color";
import { cn } from "@/lib/utils";

interface StudioCanvasStageProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  config: ArtworkConfig;
  onImportFile: (file: File) => void;
}

export function StudioCanvasStage({
  canvasRef,
  config,
  onImportFile,
}: StudioCanvasStageProps) {
  const [draggingJson, setDraggingJson] = useState(false);
  const [showUiOverlay, setShowUiOverlay] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!draggingJson) setDraggingJson(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setDraggingJson(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingJson(false);
    const file = event.dataTransfer.files?.[0];
    if (file) onImportFile(file);
  };

  const aspectRatio = `${config.canvas.width} / ${config.canvas.height}`;
  const fx = resolveFinishFx(config.fx);
  const filterCss = buildFinishCssFilter(fx);
  const transformCss = buildMirrorCssTransform(fx);
  const lightGround = isLightColor(config.canvas.background);
  const primaryHex = config.palette[0] ?? "#8fa2ff";

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-stage p-5 md:p-8"
    >
      {/* Subtle darkroom dot grid behind the mat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Quick Hero UI Contrast Preview Toggle */}
      <button
        type="button"
        onClick={() => setShowUiOverlay((v) => !v)}
        aria-pressed={showUiOverlay}
        aria-label={showUiOverlay ? "Hide UI contrast overlay" : "Test UI contrast overlay"}
        title="Preview how hero text & buttons read over this background"
        className={cn(
          "flux-press absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-full border font-mono text-[10px] uppercase backdrop-blur-sm transition-colors sm:top-3.5 sm:right-3.5 sm:h-auto sm:w-auto sm:px-3 sm:py-1",
          showUiOverlay
            ? "border-signal/70 bg-foreground text-stage"
            : "border-border-strong bg-surface/85 text-muted-foreground hover:text-foreground",
        )}
      >
        <LayoutTemplate className="h-3 w-3" aria-hidden="true" />
        <span className="hidden sm:inline">{showUiOverlay ? "Hide UI Mock" : "Test UI Overlay"}</span>
      </button>

      {/* Aspect-ratio constrained artwork frame with optical registration marks */}
      <div
        style={{
          width: `min(100%, 980px, calc((100svh - 12.5rem) * ${(config.canvas.width / config.canvas.height).toFixed(4)}))`,
        }}
        className="relative flex max-h-full items-center justify-center"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -left-2.5 h-3 w-3 border-t border-l border-border-strong" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -right-2.5 h-3 w-3 border-t border-r border-border-strong" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-3 w-3 border-b border-l border-border-strong" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-3 w-3 border-b border-r border-border-strong" />

        <div
          style={{
            aspectRatio,
            backgroundColor: config.canvas.background,
          }}
          className="relative w-full overflow-hidden shadow-2xl ring-1 ring-border"
        >
          <canvas
            ref={canvasRef}
            aria-label={`Live ${config.algorithm.replace("-", " ")} composition canvas, ${config.canvas.width} by ${config.canvas.height}`}
            style={{
              opacity: fx.opacity,
              mixBlendMode: toCssBlendMode(fx.blendMode),
              filter: filterCss === "none" ? undefined : filterCss,
              transform: transformCss === "none" ? undefined : transformCss,
            }}
            className="block h-full w-full"
          />

          {/* Center glow halo */}
          {fx.glow > 0.01 && (
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle, ${primaryHex} 0%, transparent 65%)`,
                opacity: fx.glow * 0.35,
                mixBlendMode: "screen",
              }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Optical Vignette */}
          {fx.vignette > 0.01 && (
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle, rgba(0,0,0,0) 32%, rgba(0,0,0,${fx.vignette.toFixed(2)}) 100%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Scanlines */}
          {fx.scanlines > 0.01 && (
            <div
              aria-hidden="true"
              style={{
                backgroundImage: `repeating-linear-gradient(to bottom, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 0px, rgba(0,0,0,${fx.scanlines.toFixed(2)}) 1px, transparent 1px, transparent 4px)`,
              }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Subtle CSS Grain Texture */}
          {fx.grain > 0.005 && (
            <div
              aria-hidden="true"
              style={{
                opacity: fx.grain,
                backgroundImage:
                  "repeating-radial-gradient(circle at 17% 32%, rgba(255,255,255,0.6) 0 0.7px, transparent 0.8px 2px), repeating-radial-gradient(circle at 83% 68%, rgba(0,0,0,0.6) 0 0.7px, transparent 0.8px 2px)",
                backgroundSize: "5px 5px",
                mixBlendMode: "overlay",
              }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Optional Hero UI Readability Overlay */}
          {showUiOverlay && (
            <div
              aria-hidden="true"
              style={{ color: lightGround ? "#0a0b0e" : "#f8f9fb" }}
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            >
              <span className="rounded-full border border-current/25 px-3 py-1 font-mono text-[9px] tracking-[0.16em] uppercase opacity-80 backdrop-blur-xs">
                Hero Preview
              </span>
              <p className="mt-3 max-w-md font-serif text-2xl leading-tight sm:text-4xl">
                Built for calm, unmistakable interfaces.
              </p>
              <p className="mt-2 max-w-sm text-xs opacity-75">
                Test foreground contrast directly against your live generative canvas.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: lightGround ? "#0a0b0e" : "#f8f9fb",
                    color: lightGround ? "#f8f9fb" : "#0a0b0e",
                  }}
                  className="rounded-full px-4 py-1.5 font-mono text-[10px] font-semibold uppercase"
                >
                  Get Started
                </span>
                <span className="rounded-full border border-current/35 px-4 py-1.5 font-mono text-[10px] uppercase backdrop-blur-xs">
                  Learn More
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Dimensions & seed readout */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 left-0 right-0 flex items-center justify-between gap-3 font-mono text-[9.5px] tracking-[0.06em] text-muted-foreground/85 uppercase tabular-nums sm:text-[10px] sm:tracking-[0.1em]"
        >
          <span className="shrink-0">
            {config.canvas.width} × {config.canvas.height}
          </span>
          <span className="truncate text-right">
            {config.algorithm.toUpperCase()} · SEED {String(config.seed).padStart(6, "0")}
          </span>
        </div>
      </div>

      {/* JSON drag-and-drop overlay */}
      <div
        aria-hidden={!draggingJson}
        className={cn(
          "pointer-events-none absolute inset-4 flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-signal bg-background/85 backdrop-blur-sm transition-opacity duration-150",
          draggingJson ? "opacity-100" : "opacity-0",
        )}
      >
        <Upload className="h-6 w-6 text-signal" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.12em] text-foreground uppercase">
          Drop JSON configuration to load
        </p>
      </div>
    </div>
  );
}
