"use client";

import { useRef, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  Copy,
  Dices,
  Plus,
  RotateCcw,
  Shuffle,
  SunMoon,
  Trash2,
  X,
} from "lucide-react";
import {
  hexColorSchema,
  MAX_CANVAS_DIMENSION,
  MAX_PALETTE_SIZE,
  MAX_SEED,
  MIN_CANVAS_DIMENSION,
  type ArtworkConfig,
  type FinishBlendMode,
  type FinishMirrorMode,
} from "@/schemas/artwork-config";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import type { ParameterGroup } from "@/engine/types";
import { resolveFinishFx } from "@/engine/finish";
import { CURATED_PALETTES } from "@/features/presets/catalog";
import { useStudioStore } from "@/stores/studio-store";
import { cn, copyTextSafe } from "@/lib/utils";

type InspectorTab = "design" | "color" | "finish" | "canvas";

const ASPECT_PRESETS = [
  { label: "1:1", width: 1200, height: 1200 },
  { label: "4:3", width: 1200, height: 900 },
  { label: "16:9", width: 1600, height: 900 },
  { label: "16:10", width: 1440, height: 900 },
  { label: "4:5", width: 1080, height: 1350 },
  { label: "9:16", width: 900, height: 1600 },
  { label: "21:9", width: 2100, height: 900 },
] as const;

const BLEND_OPTIONS: readonly { label: string; value: FinishBlendMode }[] = [
  { label: "Normal", value: "source-over" },
  { label: "Screen", value: "screen" },
  { label: "Add", value: "lighter" },
  { label: "Multiply", value: "multiply" },
  { label: "Overlay", value: "overlay" },
];

const MIRROR_OPTIONS: readonly { label: string; value: FinishMirrorMode }[] = [
  { label: "None", value: "none" },
  { label: "X", value: "x" },
  { label: "Y", value: "y" },
  { label: "Quad", value: "quad" },
];

function formatParameterValue(
  value: number,
  format: "int" | "decimal2" | "decimal3" | "px" | "percent" | "deg" | undefined,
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
    case "deg":
      return `${Math.round(value)}°`;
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
  const resetAlgorithmParams = useStudioStore((s) => s.resetAlgorithmParams);
  const updateFx = useStudioStore((s) => s.updateFx);
  const resetFx = useStudioStore((s) => s.resetFx);
  const commitHistorySnapshot = useStudioStore((s) => s.commitHistorySnapshot);
  const setSeed = useStudioStore((s) => s.setSeed);
  const randomizeSeed = useStudioStore((s) => s.randomizeSeed);
  const randomizeDesign = useStudioStore((s) => s.randomizeDesign);
  const setCanvasSize = useStudioStore((s) => s.setCanvasSize);
  const setBackground = useStudioStore((s) => s.setBackground);
  const toggleGroundPolarity = useStudioStore((s) => s.toggleGroundPolarity);
  const setPalette = useStudioStore((s) => s.setPalette);
  const updatePaletteColor = useStudioStore((s) => s.updatePaletteColor);
  const addPaletteColor = useStudioStore((s) => s.addPaletteColor);
  const removePaletteColor = useStudioStore((s) => s.removePaletteColor);
  const reversePalette = useStudioStore((s) => s.reversePalette);
  const shufflePalette = useStudioStore((s) => s.shufflePalette);

  const sliderSnapshotRef = useRef<ArtworkConfig | null>(null);
  const [hexDrafts, setHexDrafts] = useState<Record<string, string>>({});
  const [tab, setTab] = useState<InspectorTab>("design");
  const [copiedJson, setCopiedJson] = useState(false);

  const definition = ALGORITHM_REGISTRY[config.algorithm];
  const parameters = config.parameters as Record<string, number | string | boolean | undefined>;
  const defaults = definition.createDefaultConfig(config.seed).parameters as Record<
    string,
    number | string | boolean | undefined
  >;
  const fx = resolveFinishFx(config.fx);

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

  const copyJsonConfig = async () => {
    const ok = await copyTextSafe(JSON.stringify(config, null, 2));
    if (ok) {
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1500);
    }
  };

  const groups: readonly ParameterGroup[] = ["Structure", "Motion", "Detail"];

  return (
    <aside
      aria-label="Rendering parameters, palette, finish effects, and canvas settings"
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

      {/* Inspector Tabs */}
      <div
        role="tablist"
        aria-label="Inspector sections"
        className="grid shrink-0 grid-cols-4 border-b border-border bg-stage/60 px-2 pt-2"
      >
        {(
          [
            ["design", "Design"],
            ["color", "Color"],
            ["finish", "Finish"],
            ["canvas", "Canvas"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "border-b-2 px-1 pb-2 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors",
              tab === id
                ? "border-signal text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flux-scroll flex-1 overflow-y-auto px-4 py-4">
        {tab === "design" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                {definition.shortName} · {definition.parameters.length} controls
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={randomizeDesign}
                  title="Shuffle parameters & palette"
                  className="flux-press inline-flex items-center gap-1 rounded border border-border-strong bg-surface-elevated px-2 py-1 font-mono text-[9.5px] text-foreground uppercase hover:border-signal/60"
                >
                  <Dices className="h-3 w-3 text-signal" aria-hidden="true" />
                  <span>Mix</span>
                </button>
                <button
                  type="button"
                  onClick={resetAlgorithmParams}
                  title="Reset parameters to defaults"
                  aria-label="Reset design parameters"
                  className="flux-press inline-flex h-6 w-6 items-center justify-center rounded border border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            {groups.map((group) => {
              const items = definition.parameters.filter(
                (p) => (p.group ?? "Structure") === group,
              );
              if (items.length === 0) return null;
              return (
                <section key={group} className="space-y-3.5 border-t border-border pt-4 first:border-t-0 first:pt-0">
                  <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    {group}
                  </h2>

                  {items.map((param) => {
                    const current = parameters[param.key] ?? defaults[param.key];
                    const inputId = `param-${param.key}`;

                    if (param.kind === "select") {
                      return (
                        <div key={param.key} className="space-y-1.5">
                          <span
                            title={param.description}
                            className="block text-xs font-medium text-foreground/90"
                          >
                            {param.label}
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {param.options.map((opt) => {
                              const active = String(current) === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => updateParameter(param.key, opt.value, true)}
                                  className={cn(
                                    "flux-press rounded border px-2 py-1 font-mono text-[9.5px] uppercase transition-colors",
                                    active
                                      ? "border-signal/70 bg-foreground text-stage font-medium"
                                      : "border-border bg-stage text-muted-foreground hover:border-border-strong hover:text-foreground",
                                  )}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }

                    if (param.kind === "toggle") {
                      const on = Boolean(current);
                      return (
                        <div key={param.key} className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={inputId}
                            title={param.description}
                            className="text-xs font-medium text-foreground/90"
                          >
                            {param.label}
                          </label>
                          <button
                            id={inputId}
                            type="button"
                            role="switch"
                            aria-checked={on}
                            onClick={() => updateParameter(param.key, !on, true)}
                            className={cn(
                              "relative h-5 w-9 shrink-0 rounded-full border transition-colors",
                              on
                                ? "border-signal bg-signal"
                                : "border-border-strong bg-stage",
                            )}
                          >
                            <span
                              style={{
                                transform: on ? "translateX(16px)" : "translateX(2px)",
                                transition: "transform 160ms cubic-bezier(0.23,1,0.32,1)",
                              }}
                              className="block h-3.5 w-3.5 rounded-full bg-background shadow"
                            />
                          </button>
                        </div>
                      );
                    }

                    const numVal = typeof current === "number" ? current : param.min;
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
                            className="font-mono text-[10.5px] text-muted-foreground tabular-nums"
                          >
                            {formatParameterValue(numVal, param.format)}
                          </output>
                        </div>
                        <input
                          id={inputId}
                          type="range"
                          min={param.min}
                          max={param.max}
                          step={param.step}
                          value={numVal}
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
                </section>
              );
            })}
          </div>
        )}

        {tab === "color" && (
          <div className="space-y-6">
            {/* Ground */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Canvas Ground
                </h2>
                <button
                  type="button"
                  onClick={toggleGroundPolarity}
                  className="flux-press inline-flex items-center gap-1 rounded border border-border px-2 py-0.5 font-mono text-[9.5px] text-muted-foreground uppercase hover:border-border-strong hover:text-foreground"
                >
                  <SunMoon className="h-3 w-3" aria-hidden="true" />
                  <span>Flip</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="canvas-bg-picker" className="sr-only">
                  Canvas background color
                </label>
                <input
                  id="canvas-bg-picker"
                  type="color"
                  value={config.canvas.background}
                  onChange={(event) => {
                    clearHexDraft("bg");
                    setBackground(event.target.value);
                  }}
                  className="h-8 w-8 shrink-0 cursor-pointer rounded border border-border bg-transparent p-0"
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
                  className="h-8 flex-1 rounded border border-border bg-stage px-2.5 font-mono text-xs text-foreground uppercase focus:border-signal focus:outline-none"
                />
              </div>
            </section>

            {/* Curated strips */}
            <section className="space-y-2.5 border-t border-border pt-5">
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Curated Palettes ({CURATED_PALETTES.length})
              </h2>
              <div className="grid grid-cols-3 gap-1.5">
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
                    className="flux-press overflow-hidden rounded border border-border p-0.5 transition-colors hover:border-signal/60"
                  >
                    <span className="flex h-4 w-full overflow-hidden rounded-[2px]">
                      {strip.colors.map((hex) => (
                        <span key={hex} className="h-full flex-1" style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Individual Swatches */}
            <section className="space-y-3 border-t border-border pt-5">
              <div className="flex items-center justify-between gap-1">
                <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Stops ({config.palette.length})
                </h2>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={reversePalette}
                    title="Reverse palette order"
                    aria-label="Reverse palette order"
                    className="flux-press rounded border border-border p-1 text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={shufflePalette}
                    title="Shuffle swatch order"
                    aria-label="Shuffle swatch order"
                    className="flux-press rounded border border-border p-1 text-muted-foreground hover:text-foreground"
                  >
                    <Shuffle className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={addPaletteColor}
                    disabled={config.palette.length >= MAX_PALETTE_SIZE}
                    className="flux-press inline-flex items-center gap-1 rounded border border-border px-1.5 py-0.5 font-mono text-[9.5px] text-foreground uppercase hover:border-signal/60 disabled:opacity-40"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              <ul className="space-y-2">
                {config.palette.map((hex, index) => {
                  const draftKey = `swatch-${index}`;
                  const displayValue = hexDrafts[draftKey] ?? hex;
                  return (
                    <li key={draftKey} className="flex items-center gap-2">
                      <label htmlFor={`color-picker-${index}`} className="sr-only">
                        {`Color swatch ${index + 1}`}
                      </label>
                      <input
                        id={`color-picker-${index}`}
                        type="color"
                        value={hex}
                        onFocus={startSliderDrag}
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
                        onFocus={startSliderDrag}
                        onChange={(event) =>
                          handleHexChange(draftKey, event.target.value, (valid) =>
                            updatePaletteColor(index, valid),
                          )
                        }
                        onBlur={() => {
                          clearHexDraft(draftKey);
                          endSliderDrag();
                        }}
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
          </div>
        )}

        {tab === "finish" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                Post-FX &amp; Finish
              </span>
              <button
                type="button"
                onClick={resetFx}
                className="flux-press inline-flex items-center gap-1 rounded border border-border px-2 py-0.5 font-mono text-[9.5px] text-muted-foreground uppercase hover:text-foreground"
              >
                <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-foreground/90">Blend Mode</span>
              <div className="flex flex-wrap gap-1">
                {BLEND_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={fx.blendMode === opt.value}
                    onClick={() => updateFx("blendMode", opt.value, true)}
                    className={cn(
                      "flux-press rounded border px-2 py-1 font-mono text-[9.5px] uppercase",
                      fx.blendMode === opt.value
                        ? "border-signal/70 bg-foreground text-stage font-medium"
                        : "border-border bg-stage text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-foreground/90">Mirror Symmetry</span>
              <div className="grid grid-cols-4 gap-1">
                {MIRROR_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={fx.mirror === opt.value}
                    onClick={() => updateFx("mirror", opt.value, true)}
                    className={cn(
                      "flux-press rounded border py-1 font-mono text-[9.5px] uppercase",
                      fx.mirror === opt.value
                        ? "border-signal/70 bg-foreground text-stage font-medium"
                        : "border-border bg-stage text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {fx.mirror === "quad" && (
                <p className="text-[10px] text-muted-foreground">
                  4-way quadrant mirroring composites during high-res PNG export.
                </p>
              )}
            </div>

            {(
              [
                ["opacity", "Layer Opacity", 0.1, 1, 0.02, "percent"],
                ["rotation", "Canvas Rotation", -180, 180, 2, "deg"],
                ["blur", "Optical Blur", 0, 24, 0.5, "px"],
                ["contrast", "Contrast", 0.5, 1.8, 0.05, "percent"],
                ["saturate", "Saturation", 0, 2.2, 0.05, "percent"],
                ["brightness", "Exposure", 0.5, 1.6, 0.05, "percent"],
                ["glow", "Center Glow", 0, 1, 0.02, "percent"],
                ["vignette", "Vignette", 0, 0.95, 0.02, "percent"],
                ["grain", "Film Grain", 0, 0.35, 0.01, "percent"],
                ["scanlines", "Scanlines", 0, 0.5, 0.02, "percent"],
              ] as const
            ).map(([key, label, min, max, step, fmt]) => (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={`fx-${key}`} className="text-xs font-medium text-foreground/90">
                    {label}
                  </label>
                  <output htmlFor={`fx-${key}`} className="font-mono text-[10.5px] text-muted-foreground tabular-nums">
                    {formatParameterValue(fx[key], fmt)}
                  </output>
                </div>
                <input
                  id={`fx-${key}`}
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={fx[key]}
                  onPointerDown={startSliderDrag}
                  onPointerUp={endSliderDrag}
                  onPointerCancel={endSliderDrag}
                  onBlur={endSliderDrag}
                  onChange={(e) => updateFx(key, Number(e.target.value), false)}
                  className="flux-slider"
                />
              </div>
            ))}
          </div>
        )}

        {tab === "canvas" && (
          <div className="space-y-6">
            <section className="space-y-2.5">
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Deterministic Seed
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
                  className="h-9 min-w-0 flex-1 rounded-md border border-border bg-stage px-3 font-mono text-xs text-foreground tabular-nums focus:border-signal focus:outline-none"
                />
                <button
                  type="button"
                  onClick={randomizeSeed}
                  aria-label="Randomize seed"
                  className="flux-press inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3 font-mono text-[11px] text-foreground hover:border-signal/60"
                >
                  <Dices className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Roll</span>
                </button>
              </div>
            </section>

            <section className="space-y-3 border-t border-border pt-5">
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Aspect Ratio &amp; Size
              </h2>
              <div className="flex flex-wrap gap-1.5">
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
                        "flux-press rounded border px-2 py-1 font-mono text-[10px] tabular-nums transition-colors",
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
                  <label htmlFor="canvas-width" className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase">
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
                  <label htmlFor="canvas-height" className="mb-1 block font-mono text-[10px] text-muted-foreground uppercase">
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
            </section>

            <section className="space-y-2.5 border-t border-border pt-5">
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Quick Config JSON
              </h2>
              <button
                type="button"
                onClick={() => void copyJsonConfig()}
                className="flux-press inline-flex h-9 w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-elevated font-mono text-[11px] text-foreground hover:border-signal/60"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    <span className="text-success">Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Full Config JSON</span>
                  </>
                )}
              </button>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Drag and drop any exported JSON file directly onto the center canvas to restore the exact artwork.
              </p>
            </section>
          </div>
        )}
      </div>
    </aside>
  );
}
