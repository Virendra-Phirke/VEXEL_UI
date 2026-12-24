"use client";

import { useRef, useState } from "react";
import { Dices, Plus, Trash2, X } from "lucide-react";
import {
  hexColorSchema,
  MAX_CANVAS_DIMENSION,
  MAX_PALETTE_SIZE,
  MAX_SEED,
  MIN_CANVAS_DIMENSION,
  type ArtworkConfig,
} from "@/schemas/artwork-config";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import { CURATED_PALETTES } from "@/features/presets/catalog";
import { useStudioStore } from "@/stores/studio-store";
import { cn } from "@/lib/utils";

const ASPECT_PRESETS = [
  { label: "1:1", width: 1200, height: 1200 },
  { label: "4:3", width: 1200, height: 900 },
  { label: "16:9", width: 1600, height: 900 },
  { label: "4:5", width: 1080, height: 1350 },
  { label: "9:16", width: 900, height: 1600 },
] as const;

function formatParameterValue(
  value: number,
  format: "int" | "decimal2" | "decimal3" | "px" | "percent" | undefined,
): string {
  switch (format) {
    case "int":
      return String(Math.round(value));
    case "decimal3":
      return value.toFixed(3);
    case "px":
      return `${value.toFixed(value % 1 === 0 ? 0 : 1)}px`;
    case "percent":
      return `${Math.round(value * 100)}%`;
    case "decimal2":
    default:
      return value.toFixed(2);
  }
}

interface StudioRightInspectorProps {
  onCloseMobile?: () => void;
}

export function StudioRightInspector({ onCloseMobile }: StudioRightInspectorProps) {
  const config = useStudioStore((s) => s.config);
  const updateParameter = useStudioStore((s) => s.updateParameter);
  const commitHistorySnapshot = useStudioStore((s) => s.commitHistorySnapshot);
  const setSeed = useStudioStore((s) => s.setSeed);
  const randomizeSeed = useStudioStore((s) => s.randomizeSeed);
  const setCanvasSize = useStudioStore((s) => s.setCanvasSize);
  const setBackground = useStudioStore((s) => s.setBackground);
  const setPalette = useStudioStore((s) => s.setPalette);
  const updatePaletteColor = useStudioStore((s) => s.updatePaletteColor);
  const addPaletteColor = useStudioStore((s) => s.addPaletteColor);
  const removePaletteColor = useStudioStore((s) => s.removePaletteColor);

  const sliderSnapshotRef = useRef<ArtworkConfig | null>(null);
  const [hexDrafts, setHexDrafts] = useState<Record<string, string>>({});

  const definition = ALGORITHM_REGISTRY[config.algorithm];
  const parameters = config.parameters as Record<string, number>;

  const startSliderDrag = () => {
    sliderSnapshotRef.current = structuredClone(useStudioStore.getState().config);
  };

  const endSliderDrag = () => {
    if (sliderSnapshotRef.current) {
      commitHistorySnapshot(sliderSnapshotRef.current);
      sliderSnapshotRef.current = null;
    }
  };

  const handleHexChange = (key: string, raw: string, apply: (hex: string) => void) => {
    setHexDrafts((prev) => ({ ...prev, [key]: raw }));
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    if (hexColorSchema.safeParse(normalized).success) {
      apply(normalized.toLowerCase());
    }
  };

  const clearHexDraft = (key: string) => {
    setHexDrafts((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  return (
    <aside
      aria-label="Rendering parameters, palette, and canvas settings"
      className="flex h-full w-full flex-col bg-surface"
    >
      {onCloseMobile && (
        <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            Inspector
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close inspector drawer"
            className="flux-press rounded p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="flux-scroll flex-1 space-y-7 overflow-y-auto px-4 py-5">
        {/* Parameters */}
        <section aria-labelledby="inspector-params-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2
              id="inspector-params-heading"
              className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
            >
              Parameters
            </h2>
            <span className="font-mono text-[10px] text-signal uppercase">
              {definition.shortName}
            </span>
          </div>

          <div className="space-y-4">
            {definition.parameters.map((param) => {
              const currentValue = parameters[param.key] ?? param.min;
              const inputId = `param-${param.key}`;
              return (
                <div key={param.key} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={inputId}
                      title={param.description}
                      className="text-xs font-medium text-foreground/90"
                    >
                      {param.label}
                    </label>
                    <output
                      htmlFor={inputId}
                      className="font-mono text-[11px] text-muted-foreground tabular-nums"
                    >
                      {formatParameterValue(currentValue, param.format)}
                    </output>
                  </div>
                  <input
                    id={inputId}
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={currentValue}
                    onPointerDown={startSliderDrag}
                    onPointerUp={endSliderDrag}
                    onPointerCancel={endSliderDrag}
                    onBlur={endSliderDrag}
                    onChange={(event) =>
                      updateParameter(param.key, Number(event.target.value), false)
                    }
                    className="flux-slider"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Deterministic Seed */}
        <section aria-labelledby="inspector-seed-heading" className="border-t border-border pt-6">
          <h2
            id="inspector-seed-heading"
            className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            Seed
          </h2>
          <div className="flex items-center gap-2">
            <label htmlFor="seed-input" className="sr-only">
              Deterministic random seed
            </label>
            <input
              id="seed-input"
              type="number"
              min={0}
              max={MAX_SEED}
              value={config.seed}
              onChange={(event) => setSeed(Number(event.target.value))}
              className="h-9 min-w-0 flex-1 rounded-md border border-border bg-stage px-3 font-mono text-xs text-foreground tabular-nums transition-colors focus:border-signal focus:outline-none"
            />
            <button
              type="button"
              onClick={randomizeSeed}
              aria-label="Randomize seed"
              className="flux-press inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3 font-mono text-[11px] text-foreground transition-colors hover:border-signal/60"
            >
              <Dices className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Roll</span>
            </button>
          </div>
        </section>

        {/* Color Palette */}
        <section aria-labelledby="inspector-palette-heading" className="border-t border-border pt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2
              id="inspector-palette-heading"
              className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
            >
              Palette
            </h2>
            <button
              type="button"
              onClick={addPaletteColor}
              disabled={config.palette.length >= MAX_PALETTE_SIZE}
              className="flux-press inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground uppercase transition-colors hover:bg-surface-elevated hover:text-foreground disabled:opacity-40"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>

          {/* Curated strips */}
          <div className="mb-4 grid grid-cols-3 gap-1.5">
            {CURATED_PALETTES.map((strip) => (
              <button
                key={strip.id}
                type="button"
                onClick={() => {
                  setHexDrafts({});
                  setPalette(strip.colors, strip.background);
                }}
                title={strip.name}
                aria-label={`Apply palette ${strip.name}`}
                className="flux-press overflow-hidden rounded border border-border p-0.5 transition-colors hover:border-border-strong"
              >
                <span className="flex h-4 w-full overflow-hidden rounded-[2px]">
                  {strip.colors.map((hex) => (
                    <span
                      key={hex}
                      className="h-full flex-1"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
              </button>
            ))}
          </div>

          {/* Individual swatches */}
          <ul className="space-y-2">
            {config.palette.map((hex, index) => {
              const draftKey = `swatch-${index}`;
              const displayValue = hexDrafts[draftKey] ?? hex;
              return (
                <li key={draftKey} className="flex items-center gap-2">
                  <label
                    htmlFor={`color-picker-${index}`}
                    className="sr-only"
                  >{`Color swatch ${index + 1}`}</label>
                  <input
                    id={`color-picker-${index}`}
                    type="color"
                    value={hex}
                    onPointerDown={startSliderDrag}
                    onBlur={endSliderDrag}
                    onChange={(event) => {
                      clearHexDraft(draftKey);
                      updatePaletteColor(index, event.target.value);
                    }}
                    className="h-7 w-7 shrink-0 cursor-pointer rounded border border-border bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={displayValue}
                    maxLength={7}
                    aria-label={`Hex code for swatch ${index + 1}`}
                    onChange={(event) =>
                      handleHexChange(draftKey, event.target.value, (valid) =>
                        updatePaletteColor(index, valid),
                      )
                    }
                    onBlur={() => clearHexDraft(draftKey)}
                    className="h-7 min-w-0 flex-1 rounded border border-border bg-stage px-2 font-mono text-[11px] text-foreground uppercase focus:border-signal focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setHexDrafts({});
                      removePaletteColor(index);
                    }}
                    disabled={config.palette.length <= 1}
                    aria-label={`Remove color swatch ${index + 1}`}
                    className="flux-press rounded p-1 text-muted-foreground transition-colors hover:bg-danger/15 hover:text-danger disabled:opacity-30"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Canvas Settings */}
        <section aria-labelledby="inspector-canvas-heading" className="border-t border-border pt-6">
          <h2
            id="inspector-canvas-heading"
            className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            Canvas
          </h2>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {ASPECT_PRESETS.map((preset) => {
              const active =
                config.canvas.width === preset.width &&
                config.canvas.height === preset.height;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setCanvasSize(preset.width, preset.height)}
                  aria-pressed={active}
                  className={cn(
                    "flux-press rounded border px-2.5 py-1 font-mono text-[10px] tabular-nums transition-colors",
                    active
                      ? "border-signal/70 bg-surface-elevated text-foreground"
                      : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="canvas-width"
                className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase"
              >
                Width
              </label>
              <input
                id="canvas-width"
                type="number"
                min={MIN_CANVAS_DIMENSION}
                max={MAX_CANVAS_DIMENSION}
                step={10}
                value={config.canvas.width}
                onChange={(event) =>
                  setCanvasSize(Number(event.target.value), config.canvas.height)
                }
                className="h-8 w-full rounded border border-border bg-stage px-2.5 font-mono text-xs text-foreground tabular-nums focus:border-signal focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="canvas-height"
                className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase"
              >
                Height
              </label>
              <input
                id="canvas-height"
                type="number"
                min={MIN_CANVAS_DIMENSION}
                max={MAX_CANVAS_DIMENSION}
                step={10}
                value={config.canvas.height}
                onChange={(event) =>
                  setCanvasSize(config.canvas.width, Number(event.target.value))
                }
                className="h-8 w-full rounded border border-border bg-stage px-2.5 font-mono text-xs text-foreground tabular-nums focus:border-signal focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <label
              htmlFor="canvas-bg-picker"
              className="text-xs text-muted-foreground"
            >
              Ground
            </label>
            <input
              id="canvas-bg-picker"
              type="color"
              value={config.canvas.background}
              onChange={(event) => {
                clearHexDraft("bg");
                setBackground(event.target.value);
              }}
              className="ml-auto h-7 w-7 shrink-0 cursor-pointer rounded border border-border bg-transparent p-0"
            />
            <input
              type="text"
              value={hexDrafts.bg ?? config.canvas.background}
              maxLength={7}
              aria-label="Canvas background hex code"
              onChange={(event) =>
                handleHexChange("bg", event.target.value, setBackground)
              }
              onBlur={() => clearHexDraft("bg")}
              className="h-7 w-24 rounded border border-border bg-stage px-2 font-mono text-[11px] text-foreground uppercase focus:border-signal focus:outline-none"
            />
          </div>
        </section>
      </div>
    </aside>
  );
}
