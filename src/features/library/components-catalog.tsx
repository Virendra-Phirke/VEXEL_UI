"use client";

import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Copy, Search, SlidersHorizontal, X } from "lucide-react";
import type { CategoryId, LibraryComponentDef } from "@/library/types";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { ALL_LIBRARY_COMPONENTS, getCategoryCount } from "@/library/registry";
import { generateComponentSnippet } from "@/library/codegen";
import { ViewportStage } from "@/components/viewport-stage";
import { cn, copyTextSafe } from "@/lib/utils";

type TriggerFilter = "all" | LibraryComponentDef["trigger"];

const TRIGGER_FILTERS: readonly { id: TriggerFilter; label: string }[] = [
  { id: "all", label: "Any trigger" },
  { id: "hover", label: "Hover" },
  { id: "click", label: "Click" },
  { id: "press", label: "Press" },
  { id: "pointer", label: "Pointer" },
  { id: "drag", label: "Drag" },
  { id: "input", label: "Input" },
  { id: "loop", label: "Loop" },
];

const CatalogCard = memo(function CatalogCard({
  item,
}: {
  item: LibraryComponentDef;
}) {
  const Preview = item.preview;
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");

  const handleCopy = async () => {
    const snippet = generateComponentSnippet(item, item.defaults);
    const ok = await copyTextSafe(snippet.tsx);
    setCopyState(ok ? "ok" : "err");
    window.setTimeout(() => setCopyState("idle"), 1600);
  };

  return (
    <article className="fx-card-item group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-border-strong">
      {/* Lazy-mounted, viewport-paused preview stage */}
      <ViewportStage
        className={cn(
          "fx-dot-mat relative flex h-44 items-center justify-center overflow-hidden border-b border-border bg-stage",
          (item.category === "backgrounds" ||
            item.category === "magic-surfaces" ||
            item.category === "shader-bgs") &&
            item.slug !== "live-canvas-portal"
            ? "p-0"
            : "px-4",
        )}
        fallback={
          <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/50 uppercase">
            {item.name}
          </span>
        }
      >
        {(item.category === "backgrounds" ||
          item.category === "magic-surfaces" ||
          item.category === "shader-bgs") &&
        item.slug !== "live-canvas-portal" ? (
          <div data-fx-stage-mode="fill" className="vx-config-scope">
            <Preview config={item.defaults} compact />
          </div>
        ) : (
          <Preview config={item.defaults} compact />
        )}
        <span className="pointer-events-none absolute top-2.5 left-3 z-10 rounded bg-surface/80 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase backdrop-blur-xs">
          {item.trigger}
        </span>
        <span className="pointer-events-none absolute top-2.5 right-3 z-10 rounded bg-surface/80 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase backdrop-blur-xs">
          {item.category}
        </span>
      </ViewportStage>

      {/* Metadata & actions */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-sm font-medium text-foreground">{item.name}</h2>
            <span className="shrink-0 font-mono text-[9px] tracking-[0.08em] text-signal uppercase">
              {item.properties[0]}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-live="polite"
            className="flux-press inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-muted-foreground uppercase transition-colors hover:bg-surface-elevated hover:text-foreground"
          >
            {copyState === "ok" ? (
              <>
                <Check className="h-3 w-3 text-success" aria-hidden="true" />
                <span className="text-success">Copied</span>
              </>
            ) : copyState === "err" ? (
              <span className="text-danger">Blocked</span>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy TSX</span>
              </>
            )}
          </button>

          <Link
            href={`/components/${item.slug}`}
            className="flux-press inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-foreground uppercase transition-colors hover:border-signal/60"
          >
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
            <span>Configure</span>
          </Link>
        </div>
      </div>
    </article>
  );
});

const PAGE_SIZE = 36;

export function ComponentsCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const tabRailRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const rawCat = searchParams.get("category") as CategoryId | null;
  const activeCategory: "all" | CategoryId =
    rawCat && LIBRARY_CATEGORIES.some((c) => c.id === rawCat) ? rawCat : "all";

  const [trigger, setTrigger] = useState<TriggerFilter>("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  // Keyboard "/" focuses search quickly (zero animation)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const rail = tabRailRef.current;
    if (!rail) return;
    const syncScrollEdges = () => {
      setCanScrollLeft(rail.scrollLeft > 4);
      setCanScrollRight(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
    };
    syncScrollEdges();
    rail.addEventListener("scroll", syncScrollEdges, { passive: true });
    window.addEventListener("resize", syncScrollEdges, { passive: true });
    return () => {
      rail.removeEventListener("scroll", syncScrollEdges);
      window.removeEventListener("resize", syncScrollEdges);
    };
  }, []);

  useEffect(() => {
    const rail = tabRailRef.current;
    if (!rail) return;
    const activeTab = rail.querySelector<HTMLElement>('[aria-selected="true"]');
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  }, [activeCategory]);

  const railFadeMask =
    canScrollLeft && canScrollRight
      ? "linear-gradient(to right, transparent, black 20px, black calc(100% - 28px), transparent)"
      : canScrollRight
        ? "linear-gradient(to right, black 0%, black calc(100% - 28px), transparent)"
        : canScrollLeft
          ? "linear-gradient(to right, transparent, black 20px, black 100%)"
          : undefined;

  const scrollCategoryRail = (delta: number) => {
    tabRailRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const selectCategory = (next: "all" | CategoryId) => {
    setLimit(PAGE_SIZE);
    const url =
      next === "all"
        ? "/components?view=grid"
        : `/components?view=grid&category=${next}`;
    router.replace(url, { scroll: false });
  };

  const filtered = useMemo(() => {
    return ALL_LIBRARY_COMPONENTS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (trigger !== "all" && item.trigger !== trigger) return false;
      if (!deferredQuery) return true;
      return (
        item.name.toLowerCase().includes(deferredQuery) ||
        item.description.toLowerCase().includes(deferredQuery) ||
        item.category.toLowerCase().includes(deferredQuery) ||
        item.trigger.toLowerCase().includes(deferredQuery) ||
        item.tags.some((t) => t.toLowerCase().includes(deferredQuery)) ||
        item.properties.some((p) => p.toLowerCase().includes(deferredQuery))
      );
    });
  }, [activeCategory, trigger, deferredQuery]);

  const visibleItems = useMemo(() => filtered.slice(0, limit), [filtered, limit]);
  const hasMore = visibleItems.length < filtered.length;

  return (
    <div className="space-y-6">
      {/* Sticky compact filter toolbar — pinned at top-0 inside desktop <main> scroll pane, top-16 below fixed mobile header */}
      <div className="sticky top-16 z-20 -mx-4 border-y border-border bg-background/95 px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 lg:top-0 lg:-mx-10 lg:px-10">
        <div className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search components, tags, properties…"
                aria-label="Search UI components"
                className="h-9 w-full rounded-full border border-border-strong bg-surface pl-9 pr-14 text-xs text-foreground placeholder:text-muted-foreground focus:border-signal focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground sm:inline-block"
                >
                  /
                </kbd>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <label htmlFor="trigger-filter" className="sr-only">
                Filter by interaction trigger
              </label>
              <select
                id="trigger-filter"
                value={trigger}
                onChange={(e) => {
                  setTrigger(e.target.value as TriggerFilter);
                  setLimit(PAGE_SIZE);
                }}
                className="h-9 rounded-full border border-border-strong bg-surface px-3 font-mono text-[10px] tracking-[0.06em] text-foreground uppercase focus:border-signal focus:outline-none"
              >
                {TRIGGER_FILTERS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <p
                aria-live="polite"
                className="shrink-0 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase tabular-nums"
              >
                {visibleItems.length} / {filtered.length}
              </p>
            </div>
          </div>

          {/* Single-row horizontal scrollable category rail with desktop scroll buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollCategoryRail(-280)}
              disabled={!canScrollLeft}
              aria-label="Scroll categories left"
              className="flux-press hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-opacity hover:border-signal/60 disabled:opacity-30 sm:inline-flex"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div
              ref={tabRailRef}
              role="tablist"
              aria-label="Filter components by category"
              style={{ maskImage: railFadeMask, WebkitMaskImage: railFadeMask }}
              className="fx-no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => selectCategory("all")}
                className={cn(
                  "flux-press min-h-8 shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase tabular-nums transition-colors sm:min-h-0 sm:py-1",
                  activeCategory === "all"
                    ? "bg-foreground text-stage font-medium"
                    : "border border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                All ({ALL_LIBRARY_COMPONENTS.length.toLocaleString("en-US")})
              </button>

              {LIBRARY_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(cat.id)}
                    className={cn(
                      "flux-press min-h-8 shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase transition-colors sm:min-h-0 sm:py-1",
                      active
                        ? "bg-foreground text-stage font-medium"
                        : "border border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                    )}
                  >
                    {cat.shortName} ({getCategoryCount(cat.id)})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollCategoryRail(280)}
              disabled={!canScrollRight}
              aria-label="Scroll categories right"
              className="flux-press hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-opacity hover:border-signal/60 disabled:opacity-30 sm:inline-flex"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Component Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong px-6 py-16 text-center">
          <p className="text-sm font-medium text-foreground">
            No components matched your current filters.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Reset the search query, category, or trigger filter to browse all {ALL_LIBRARY_COMPONENTS.length.toLocaleString("en-US")} items.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTrigger("all");
              setLimit(PAGE_SIZE);
              selectCategory("all");
            }}
            className="flux-press mt-4 rounded-full border border-border-strong bg-surface-elevated px-4 py-1.5 font-mono text-[11px] text-foreground uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((item) => (
              <CatalogCard key={item.slug} item={item} />
            ))}
          </div>

          {hasMore && (
            <div className="flex flex-col items-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
                className="flux-press rounded-full border border-border-strong bg-surface-elevated px-6 py-2.5 font-mono text-xs tracking-[0.08em] text-foreground uppercase transition-colors hover:border-signal/60"
              >
                Load {Math.min(PAGE_SIZE, filtered.length - visibleItems.length)} more ({filtered.length - visibleItems.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
