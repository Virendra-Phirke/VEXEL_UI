"use client";

import { useState, type DragEvent } from "react";
import { Upload } from "lucide-react";
import type { ArtworkConfig } from "@/schemas/artwork-config";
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

      {/* Aspect-ratio constrained artwork frame with optical registration marks */}
      <div className="relative flex max-h-full max-w-full items-center justify-center">
        {/* Corner crop ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 -left-2.5 h-3 w-3 border-t border-l border-border-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 -right-2.5 h-3 w-3 border-t border-r border-border-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-3 w-3 border-b border-l border-border-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-3 w-3 border-b border-r border-border-strong"
        />

        <div
          style={{
            aspectRatio,
            backgroundColor: config.canvas.background,
          }}
          className="relative h-auto max-h-[calc(100svh-12rem)] w-auto max-w-[min(calc(100vw-3rem),960px)] overflow-hidden shadow-2xl ring-1 ring-border lg:max-w-[min(calc(100vw-38rem),1040px)]"
        >
          <canvas
            ref={canvasRef}
            aria-label={`Live ${config.algorithm.replace("-", " ")} composition canvas, ${config.canvas.width} by ${config.canvas.height}`}
            className="block h-full w-full"
          />
        </div>

        {/* Dimensions & algorithm readout tucked cleanly beneath bottom-left corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 left-0 right-0 flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-muted-foreground/80 uppercase tabular-nums"
        >
          <span>
            {config.canvas.width} × {config.canvas.height}
          </span>
          <span>SEED {String(config.seed).padStart(6, "0")}</span>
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
