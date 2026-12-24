"use client";

import { useEffect, useRef } from "react";
import type { ArtworkConfig } from "@/schemas/artwork-config";
import { renderStaticSnapshot } from "@/engine/export";

interface CanvasPreviewProps {
  config: ArtworkConfig;
  width?: number;
  height?: number;
  steps?: number;
  className?: string;
  label: string;
}

export function CanvasPreview({
  config,
  width = 440,
  height = 330,
  steps = 64,
  className,
  label,
}: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const paint = () => {
      if (cancelled) return;
      canvas.width = width;
      canvas.height = height;
      const scaledConfig: ArtworkConfig = {
        ...config,
        canvas: {
          ...config.canvas,
          width,
          height,
        },
      };
      renderStaticSnapshot(canvas, scaledConfig, steps);
    };

    const schedulePaint = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(paint, { timeout: 250 });
      } else {
        timeoutHandle = window.setTimeout(paint, 0);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          schedulePaint();
        }
      },
      { rootMargin: "220px" },
    );
    observer.observe(canvas);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (idleHandle !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [config, width, height, steps]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      style={{ backgroundColor: config.canvas.background }}
      className={className}
    />
  );
}
