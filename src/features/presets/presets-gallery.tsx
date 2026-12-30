"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AlgorithmId } from "@/schemas/artwork-config";
import { ALGORITHM_LIST, ALGORITHM_REGISTRY } from "@/engine/registry";
import { CanvasPreview } from "@/components/canvas-preview";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { cn } from "@/lib/utils";

type FilterValue = "all" | AlgorithmId;

export function PresetsGallery() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const sync = () => {
      setCanScrollLeft(rail.scrollLeft > 4);
      setCanScrollRight(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
    };
    sync();
    rail.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      rail.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    const activeTab = railRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  }, [filter]);

  const fadeMask =
    canScrollLeft && canScrollRight
      ? "linear-gradient(to right, transparent, black 20px, black calc(100% - 28px), transparent)"
      : canScrollRight
        ? "linear-gradient(to right, black 0%, black calc(100% - 28px), transparent)"
        : canScrollLeft
          ? "linear-gradient(to right, transparent, black 20px, black 100%)"
          : undefined;

  const filtered =
    filter === "all"
      ? STUDIO_PRESETS
      : STUDIO_PRESETS.filter((preset) => preset.category === filter);

  return (
    <div className="space-y-10">
      <div
        ref={railRef}
        role="tablist"
        aria-label="Filter presets by algorithm"
        style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        className="fx-no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-border px-5 pb-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === "all"}
          onClick={() => setFilter("all")}
          className={cn(
            "flux-press inline-flex min-h-8 shrink-0 items-center rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.06em] whitespace-nowrap uppercase tabular-nums transition-colors",
            filter === "all"
              ? "bg-foreground text-stage"
              : "border border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
          )}
        >
          All ({STUDIO_PRESETS.length})
        </button>
        {ALGORITHM_LIST.map((algo) => {
          const count = STUDIO_PRESETS.filter((p) => p.category === algo.id).length;
          const active = filter === algo.id;
          return (
            <button
              key={algo.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(algo.id)}
              className={cn(
                "flux-press inline-flex min-h-8 shrink-0 items-center rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.06em] whitespace-nowrap uppercase tabular-nums transition-colors",
                active
                  ? "bg-foreground text-stage"
                  : "border border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              {algo.shortName} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((preset) => (
          <article key={preset.id} className="group flex flex-col">
            <Link
              href={`/studio?preset=${preset.id}`}
              className="relative overflow-hidden rounded-sm border border-border bg-stage transition-colors group-hover:border-border-strong"
            >
              <CanvasPreview
                config={preset.config}
                width={440}
                height={330}
                steps={preset.category === "flow-field" || preset.category === "particles" ? 64 : 20}
                label={`${preset.name} generative preset preview`}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]"
              />
            </Link>

            <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-medium text-foreground">
                    {preset.name}
                  </h2>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase tabular-nums">
                    #{preset.config.seed}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {preset.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {preset.config.palette.slice(0, 5).map((hex) => (
                      <span
                        key={hex}
                        className="h-3 w-3 rounded-full border border-border-strong"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
                    {ALGORITHM_REGISTRY[preset.category].shortName}
                  </span>
                </div>

                <Link
                  href={`/studio?preset=${preset.id}`}
                  className="flux-press inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase transition-colors hover:text-signal"
                >
                  <span>Open</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
