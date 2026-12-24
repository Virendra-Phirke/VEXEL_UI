"use client";

import { Activity, FolderOpen, Layers, Trash2, Waves, X } from "lucide-react";
import type { AlgorithmId } from "@/schemas/artwork-config";
import { ALGORITHM_LIST } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { useStudioStore } from "@/stores/studio-store";
import { cn } from "@/lib/utils";

const ALGO_ICONS: Record<AlgorithmId, typeof Waves> = {
  "flow-field": Activity,
  particles: Layers,
  waves: Waves,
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
  const removeDraft = useStudioStore((s) => s.removeDraft);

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

      <div className="flux-scroll flex-1 space-y-7 overflow-y-auto px-4 py-5">
        {/* Algorithms */}
        <section aria-labelledby="sidebar-algorithms-heading">
          <h2
            id="sidebar-algorithms-heading"
            className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            Algorithms
          </h2>
          <div className="space-y-1.5">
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
                    "flux-press flex w-full items-start gap-3 rounded-md border px-3 py-2.5 text-left transition-colors",
                    active
                      ? "border-border-strong bg-surface-elevated text-foreground"
                      : "border-transparent text-muted-foreground hover:bg-surface-elevated/60 hover:text-foreground",
                  )}
                >
                  <Icon
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      active ? "text-signal" : "text-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-tight">
                      {algo.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                      {algo.tagline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Presets */}
        <section aria-labelledby="sidebar-presets-heading" className="border-t border-border pt-6">
          <h2
            id="sidebar-presets-heading"
            className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            Presets
          </h2>
          <ul className="space-y-1">
            {STUDIO_PRESETS.map((preset) => (
              <li key={preset.id}>
                <button
                  type="button"
                  onClick={() => {
                    loadConfig(preset.config, { title: preset.name });
                    onCloseMobile?.();
                  }}
                  className="flux-press group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-surface-elevated"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-foreground/90 group-hover:text-foreground">
                      {preset.name}
                    </span>
                    <span className="block font-mono text-[10px] text-muted-foreground uppercase">
                      {preset.category.replace("-", " ")}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center -space-x-1" aria-hidden="true">
                    {preset.config.palette.slice(0, 3).map((hex) => (
                      <span
                        key={hex}
                        className="h-3 w-3 rounded-full border border-surface"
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
        <section aria-labelledby="sidebar-drafts-heading" className="border-t border-border pt-6">
          <div className="mb-3 flex items-center justify-between gap-2">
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
            <div className="rounded-md border border-dashed border-border px-3 py-4 text-center">
              <FolderOpen
                className="mx-auto mb-1.5 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-xs text-muted-foreground">
                No local drafts yet. Press Save to store compositions in this browser.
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
                      "group flex items-center gap-1 rounded-md px-1 transition-colors",
                      isActive
                        ? "bg-surface-elevated"
                        : "hover:bg-surface-elevated/70",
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
                      <span className="block font-mono text-[10px] text-muted-foreground tabular-nums">
                        {draft.config.algorithm.replace("-", " ")} · #{draft.config.seed}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeDraft(draft.id)}
                      aria-label={`Delete draft ${draft.title}`}
                      className="flux-press rounded p-1.5 text-muted-foreground opacity-60 transition-colors hover:bg-danger/15 hover:text-danger hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="mt-3 text-[11px] leading-snug text-muted-foreground/80">
            Stored locally in your browser while user accounts are disabled.
          </p>
        </section>
      </div>
    </aside>
  );
}
