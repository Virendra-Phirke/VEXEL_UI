"use client";

import { useState } from "react";
import {
  Activity,
  CloudRain,
  Compass,
  Copy,
  Cpu,
  Droplets,
  Flower2,
  FolderOpen,
  Grid,
  Hexagon,
  Layers,
  Mountain,
  Orbit,
  Sparkles,
  Sun,
  Trash2,
  Waves,
  X,
} from "lucide-react";
import type { AlgorithmId } from "@/schemas/artwork-config";
import { ALGORITHM_LIST } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { useStudioStore } from "@/stores/studio-store";
import { cn } from "@/lib/utils";

const ALGO_ICONS: Record<AlgorithmId, typeof Waves> = {
  "flow-field": Activity,
  particles: Layers,
  waves: Waves,
  "aurora-mesh": Sparkles,
  "voronoi-cells": Hexagon,
  topography: Mountain,
  "dot-matrix": Grid,
  "grid-horizon": Compass,
  "prism-beams": Sun,
  "starfield-warp": Orbit,
  "circuit-traces": Cpu,
  metaballs: Droplets,
  "rain-bokeh": CloudRain,
  "silk-lissajous": Flower2,
  "hex-pulse": Hexagon,
};

interface StudioLeftSidebarProps {
  onCloseMobile?: () => void;
}

export function StudioLeftSidebar({ onCloseMobile }: StudioLeftSidebarProps) {
  const config = useStudioStore((s) => s.config);
  const draftId = useStudioStore((s) => s.draftId);
  const drafts = useStudioStore((s) => s.drafts);
  const draftsLoaded = useStudioStore((s) => s.draftsLoaded);
  const setAlgorithm = useStudioStore((s) => s.setAlgorithm);
  const loadConfig = useStudioStore((s) => s.loadConfig);
  const openDraft = useStudioStore((s) => s.openDraft);
  const duplicateDraft = useStudioStore((s) => s.duplicateDraft);
  const removeDraft = useStudioStore((s) => s.removeDraft);

  const [presetScope, setPresetScope] = useState<"match" | "all">("all");
  const visiblePresets =
    presetScope === "match"
      ? STUDIO_PRESETS.filter((p) => p.category === config.algorithm)
      : STUDIO_PRESETS;

  return (
    <aside
      aria-label="Algorithms, presets, and local drafts"
      className="flex h-full w-full flex-col bg-surface"
    >
      {onCloseMobile && (
        <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            Library
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close library drawer"
            className="flux-press rounded p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="flux-scroll flex-1 space-y-6 overflow-y-auto px-3.5 py-4">
        {/* Algorithms (15 distinct engines) */}
        <section aria-labelledby="sidebar-algorithms-heading">
          <div className="mb-2.5 flex items-center justify-between">
            <h2
              id="sidebar-algorithms-heading"
              className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
            >
              Engines
            </h2>
            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
              {ALGORITHM_LIST.length}
            </span>
          </div>
          <div className="space-y-1">
            {ALGORITHM_LIST.map((algo) => {
              const Icon = ALGO_ICONS[algo.id];
              const active = config.algorithm === algo.id;
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => {
                    setAlgorithm(algo.id);
                    onCloseMobile?.();
                  }}
                  aria-pressed={active}
                  className={cn(
                    "flux-press flex w-full items-start gap-2.5 rounded-md border px-2.5 py-2 text-left transition-colors",
                    active
                      ? "border-border-strong bg-surface-elevated text-foreground"
                      : "border-transparent text-muted-foreground hover:bg-surface-elevated/60 hover:text-foreground",
                  )}
                >
                  <Icon
                    className={cn(
                      "mt-0.5 h-3.5 w-3.5 shrink-0",
                      active ? "text-signal" : "text-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-medium leading-tight">
                      {algo.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10.5px] leading-snug text-muted-foreground">
                      {algo.tagline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Presets */}
        <section aria-labelledby="sidebar-presets-heading" className="border-t border-border pt-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h2
              id="sidebar-presets-heading"
              className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
            >
              Presets ({visiblePresets.length})
            </h2>
            <div className="inline-flex rounded border border-border bg-stage p-0.5 font-mono text-[9px] uppercase">
              <button
                type="button"
                onClick={() => setPresetScope("all")}
                aria-pressed={presetScope === "all"}
                className={cn(
                  "rounded px-1.5 py-0.5",
                  presetScope === "all"
                    ? "bg-surface-elevated text-foreground"
                    : "text-muted-foreground",
                )}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setPresetScope("match")}
                aria-pressed={presetScope === "match"}
                className={cn(
                  "rounded px-1.5 py-0.5",
                  presetScope === "match"
                    ? "bg-surface-elevated text-foreground"
                    : "text-muted-foreground",
                )}
              >
                Active
              </button>
            </div>
          </div>

          <ul className="space-y-0.5">
            {visiblePresets.map((preset) => (
              <li key={preset.id}>
                <button
                  type="button"
                  onClick={() => {
                    loadConfig(preset.config, { title: preset.name });
                    onCloseMobile?.();
                  }}
                  className="flux-press group flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-surface-elevated"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-foreground/90 group-hover:text-foreground">
                      {preset.name}
                    </span>
                    <span className="block font-mono text-[9.5px] text-muted-foreground uppercase">
                      {preset.category.replace("-", " ")}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center -space-x-1" aria-hidden="true">
                    {preset.config.palette.slice(0, 3).map((hex) => (
                      <span
                        key={hex}
                        className="h-2.5 w-2.5 rounded-full border border-surface"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Local Browser Drafts */}
        <section aria-labelledby="sidebar-drafts-heading" className="border-t border-border pt-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h2
              id="sidebar-drafts-heading"
              className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
            >
              Local Drafts
            </h2>
            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
              {drafts.length}
            </span>
          </div>

          {!draftsLoaded ? (
            <p className="text-xs text-muted-foreground">Loading browser storage…</p>
          ) : drafts.length === 0 ? (
            <div className="rounded-md border border-dashed border-border px-3 py-3.5 text-center">
              <FolderOpen
                className="mx-auto mb-1.5 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-[11px] text-muted-foreground">
                Save compositions to store them locally in your browser.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {drafts.map((draft) => {
                const isActive = draft.id === draftId;
                return (
                  <li
                    key={draft.id}
                    className={cn(
                      "group flex items-center gap-0.5 rounded-md px-1 transition-colors",
                      isActive ? "bg-surface-elevated" : "hover:bg-surface-elevated/70",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        openDraft(draft.id);
                        onCloseMobile?.();
                      }}
                      className="min-w-0 flex-1 px-1.5 py-2 text-left"
                    >
                      <span className="block truncate text-xs font-medium text-foreground">
                        {draft.title}
                      </span>
                      <span className="block font-mono text-[9.5px] text-muted-foreground tabular-nums">
                        {draft.config.algorithm.replace("-", " ")} · #{draft.config.seed}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateDraft(draft.id)}
                      aria-label={`Duplicate draft ${draft.title}`}
                      title="Duplicate"
                      className="flux-press rounded p-1 text-muted-foreground opacity-60 transition-colors hover:bg-surface hover:text-foreground hover:opacity-100"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeDraft(draft.id)}
                      aria-label={`Delete draft ${draft.title}`}
                      title="Delete"
                      className="flux-press rounded p-1 text-muted-foreground opacity-60 transition-colors hover:bg-danger/15 hover:text-danger hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </aside>
  );
}
