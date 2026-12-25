"use client";

import { useEffect, useState } from "react";
import { Download, FileJson, Loader2, X } from "lucide-react";
import {
  MAX_EXPORT_DIMENSION,
  MIN_CANVAS_DIMENSION,
  type ArtworkConfig,
} from "@/schemas/artwork-config";
import {
  exportArtworkJson,
  exportArtworkPng,
  sanitizeFilename,
} from "@/engine/export";
import { ALGORITHM_REGISTRY } from "@/engine/registry";

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
  config: ArtworkConfig;
  title: string;
}

const RES_PRESETS = [
  { label: "1× Canvas", mult: 1 },
  { label: "2× Print", mult: 2 },
  { label: "4K Wide", width: 3840, height: 2160 },
  { label: "2K Square", width: 2048, height: 2048 },
] as const;

export function ExportDialog({ open, onClose, config, title }: ExportDialogProps) {
  if (!open) return null;
  return (
    <ExportDialogContent
      key={`${title}-${config.algorithm}-${config.canvas.width}x${config.canvas.height}`}
      onClose={onClose}
      config={config}
      title={title}
    />
  );
}

function ExportDialogContent({
  onClose,
  config,
  title,
}: Omit<ExportDialogProps, "open">) {
  const [filename, setFilename] = useState(title);
  const [width, setWidth] = useState(config.canvas.width);
  const [height, setHeight] = useState(config.canvas.height);
  const [steps, setSteps] = useState(
    ALGORITHM_REGISTRY[config.algorithm].defaultExportSteps,
  );
  const [exporting, setExporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleExportPng = async () => {
    setExporting(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await exportArtworkPng(config, {
        width: Math.round(width),
        height: Math.round(height),
        steps: Math.round(steps),
        filename,
      });
      setStatusMessage(`Exported ${sanitizeFilename(filename, "png")}`);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to render PNG export.",
      );
    } finally {
      setExporting(false);
    }
  };

  const handleExportJson = () => {
    setErrorMessage(null);
    try {
      exportArtworkJson(config, filename);
      setStatusMessage(`Exported ${sanitizeFilename(filename, "json")}`);
    } catch {
      setErrorMessage("Could not serialize artwork configuration.");
    }
  };

  return (
    <div
      className="vx-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-dialog-title"
        className="vx-dialog-in w-full max-w-md rounded-xl border border-border-strong bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="export-dialog-title"
              className="font-serif text-2xl font-normal text-foreground"
            >
              Export composition
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Rendered deterministically offscreen from seed #{config.seed}, including active Finish FX.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="flux-press rounded p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="export-filename"
              className="mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
            >
              Filename
            </label>
            <input
              id="export-filename"
              type="text"
              value={filename}
              onChange={(event) => setFilename(event.target.value)}
              className="h-9 w-full rounded-md border border-border bg-stage px-3 text-sm text-foreground focus:border-signal focus:outline-none"
            />
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              Output: {sanitizeFilename(filename, "png")}
            </p>
          </div>

          <div>
            <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
              Resolution
            </span>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {RES_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    if ("mult" in preset) {
                      setWidth(
                        Math.min(MAX_EXPORT_DIMENSION, config.canvas.width * preset.mult),
                      );
                      setHeight(
                        Math.min(MAX_EXPORT_DIMENSION, config.canvas.height * preset.mult),
                      );
                    } else {
                      setWidth(preset.width);
                      setHeight(preset.height);
                    }
                  }}
                  className="flux-press rounded border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="export-width"
                  className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase"
                >
                  Width (px)
                </label>
                <input
                  id="export-width"
                  type="number"
                  min={MIN_CANVAS_DIMENSION}
                  max={MAX_EXPORT_DIMENSION}
                  value={width}
                  onChange={(event) => setWidth(Number(event.target.value))}
                  className="h-9 w-full rounded-md border border-border bg-stage px-3 font-mono text-xs text-foreground tabular-nums focus:border-signal focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="export-height"
                  className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase"
                >
                  Height (px)
                </label>
                <input
                  id="export-height"
                  type="number"
                  min={MIN_CANVAS_DIMENSION}
                  max={MAX_EXPORT_DIMENSION}
                  value={height}
                  onChange={(event) => setHeight(Number(event.target.value))}
                  className="h-9 w-full rounded-md border border-border bg-stage px-3 font-mono text-xs text-foreground tabular-nums focus:border-signal focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="export-steps"
                className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
              >
                Simulation Steps
              </label>
              <output
                htmlFor="export-steps"
                className="font-mono text-[11px] text-muted-foreground tabular-nums"
              >
                {steps} frames
              </output>
            </div>
            <input
              id="export-steps"
              type="range"
              min={10}
              max={300}
              step={10}
              value={steps}
              onChange={(event) => setSteps(Number(event.target.value))}
              className="flux-slider"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger"
            >
              {errorMessage}
            </p>
          )}

          {statusMessage && (
            <p
              aria-live="polite"
              className="rounded-md border border-success/40 bg-success/10 px-3 py-2 text-xs text-success"
            >
              {statusMessage}
            </p>
          )}

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={handleExportPng}
              disabled={exporting}
              className="flux-press inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-stage transition-colors hover:bg-signal disabled:opacity-60"
            >
              {exporting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{exporting ? "Rendering…" : "Download PNG"}</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              disabled={exporting}
              className="flux-press inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/45 disabled:opacity-60"
            >
              <FileJson className="h-4 w-4" aria-hidden="true" />
              <span>JSON</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
