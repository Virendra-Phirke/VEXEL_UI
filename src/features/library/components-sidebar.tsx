"use client";

import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight, LayoutGrid, Search, Sparkles, X } from "lucide-react";
import type { CategoryId } from "@/library/types";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { cn } from "@/lib/utils";

// Module-level persistence keeps expanded packs, search filter, and exact scroll
// position intact when navigating between /components/[slug] routes.
let persistedExpanded: Set<CategoryId> | null = null;
let persistedScrollTop = 0;
let persistedQuery = "";

const SIDEBAR_SECTIONS: readonly { label: string; ids: readonly CategoryId[] }[] = [
  {
    label: "Backgrounds & Patterns",
    ids: ["backgrounds", "magic-surfaces", "shader-bgs"],
  },
  {
    label: "UI Primitives",
    ids: [
      "buttons",
      "toggles",
      "inputs",
      "cards",
      "navigation",
      "feedback",
      "badges",
      "text",
      "overlays",
      "cursors",
      "media",
      "marquees",
      "metrics",
      "social",
      "timelines",
      "callouts",
      "dividers",
    ],
  },
  {
    label: "Extended App UI",
    ids: [
      "sliders",
      "pickers",
      "charts",
      "tables",
      "code",
      "media-players",
      "commerce",
      "editors",
      "dashboards",
      "onboarding",
      "motion-fx",
      "layout-shells",
    ],
  },
  {
    label: "Magic & Kinetic FX",
    ids: [
      "magic-text",
      "magic-cards",
      "magic-mockups",
      "animate-primitives",
      "animate-numbers",
      "reactbits-motion",
      "reactbits-media",
      "ai-ui",
      "halo-widgets",
      "motion-blocks",
    ],
  },
  {
    label: "Portfolio & Social",
    ids: ["doodle-social", "doodle-hero", "doodle-scenes", "portfolio-blocks", "case-study-ui"],
  },
  {
    label: "Product & App Suites",
    ids: ["workflow-ui", "saas-ui", "studio-ui", "mobile-ui"],
  },
  {
    label: "Pro App Systems",
    ids: ["collab-ui", "data-ops", "spatial-3d", "media-lab", "maps-geo"],
  },
  {
    label: "Enterprise & Docs UI",
    ids: ["auth-security", "fintech-ui", "dev-observability", "a11y-controls", "workspace-ops"],
  },
  {
    label: "Everyday App Flows",
    ids: ["chat-messaging", "calendar-time", "ecommerce-store", "analytics-kpis", "system-states"],
  },
  {
    label: "Hand-Drawn Doodles",
    ids: [
      "doodle-arrows",
      "doodle-shapes",
      "doodle-annotations",
      "doodle-icons",
      "doodle-nature",
      "doodle-expressions",
      "doodle-tech",
      "doodle-dividers",
    ],
  },
];

interface ComponentsSidebarProps {
  activeSlug?: string;
  mode: "docs" | "grid";
  onModeChange?: (mode: "docs" | "grid") => void;
  activeCategory?: "all" | CategoryId;
  onSelectCategory?: (category: "all" | CategoryId) => void;
  onNavigate?: () => void;
  className?: string;
}

export function ComponentsSidebar({
  activeSlug,
  mode,
  onModeChange,
  activeCategory = "all",
  onSelectCategory,
  onNavigate,
  className,
}: ComponentsSidebarProps) {
  const [query, setQuery] = useState(() => persistedQuery);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const searchRef = useRef<HTMLInputElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const activeItemRef = useRef<HTMLAnchorElement | null>(null);

  const activeItemCategory = useMemo(() => {
    if (!activeSlug) return null;
    return ALL_COMPONENT_META.find((m) => m.slug === activeSlug)?.category ?? null;
  }, [activeSlug]);

  const [expanded, setExpanded] = useState<Set<CategoryId>>(() => {
    const base = persistedExpanded
      ? new Set(persistedExpanded)
      : new Set<CategoryId>(["backgrounds", "magic-surfaces", "buttons", "toggles", "inputs", "cards", "navigation"]);
    if (activeItemCategory) base.add(activeItemCategory);
    persistedExpanded = base;
    return base;
  });
  const [collapsedActive, setCollapsedActive] = useState<CategoryId | null>(null);

  // Restore exact scroll offset before paint so clicking deep items never jumps upward.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (nav && persistedScrollTop > 0) {
      nav.scrollTop = persistedScrollTop;
    }
  }, []);

  useEffect(() => {
    persistedQuery = query;
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const t = event.target;
      if (
        t instanceof HTMLElement &&
        (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const item = activeItemRef.current;
    if (!nav || !item) return;
    const navRect = nav.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const isOutOfView = itemRect.top < navRect.top || itemRect.bottom > navRect.bottom;
    if (isOutOfView) {
      item.scrollIntoView({ block: "nearest" });
      persistedScrollTop = nav.scrollTop;
    }
  }, [activeSlug]);

  const grouped = useMemo(() => {
    const buckets = new Map<CategoryId, (typeof ALL_COMPONENT_META)[number][]>();
    for (const item of ALL_COMPONENT_META) {
      if (deferredQuery) {
        const match =
          item.name.toLowerCase().includes(deferredQuery) ||
          item.slug.toLowerCase().includes(deferredQuery) ||
          item.tags.some((t) => t.toLowerCase().includes(deferredQuery));
        if (!match) continue;
      }
      const list = buckets.get(item.category);
      if (list) list.push(item);
      else buckets.set(item.category, [item]);
    }
    return buckets;
  }, [deferredQuery]);

  const toggleGroup = (id: CategoryId, currentlyOpen: boolean) => {
    if (id === activeItemCategory) {
      setCollapsedActive(currentlyOpen ? id : null);
    }
    setExpanded((prev) => {
      const next = new Set(prev);
      if (currentlyOpen) next.delete(id);
      else next.add(id);
      persistedExpanded = next;
      return next;
    });
  };

  const totalMatches = useMemo(() => {
    let n = 0;
    for (const list of grouped.values()) n += list.length;
    return n;
  }, [grouped]);

  return (
    <aside
      aria-label="Component browser navigation"
      className={cn(
        "flex h-full flex-col bg-background",
        className,
      )}
    >
      {/* Top mode switcher pill (matches Animate UI Docs shell) */}
      <div className="space-y-3 border-b border-border px-4 pt-4 pb-3.5">
        <div
          role="group"
          aria-label="Browse view mode"
          className="grid grid-cols-2 rounded-full border border-border-strong bg-surface p-0.5"
        >
          {onModeChange ? (
            <>
              <button
                type="button"
                aria-pressed={mode === "docs"}
                onClick={() => onModeChange("docs")}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-medium transition-colors",
                  mode === "docs"
                    ? "bg-surface-elevated text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Sparkles className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                <span>React Docs</span>
              </button>
              <button
                type="button"
                aria-pressed={mode === "grid"}
                onClick={() => onModeChange("grid")}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-medium transition-colors",
                  mode === "grid"
                    ? "bg-surface-elevated text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </>
          ) : (
            <>
              <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-elevated py-2 text-[12.5px] font-medium text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                <span>React Docs</span>
              </span>
              <Link
                href="/components?view=grid"
                onClick={onNavigate}
                className="inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All {ALL_COMPONENT_META.length.toLocaleString("en-US")}</span>
              </Link>
            </>
          )}
        </div>

        {/* Search box */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ALL_COMPONENT_META.length.toLocaleString("en-US")} components…`}
            aria-label="Filter component sidebar"
            className="h-9 w-full rounded-lg border border-border-strong bg-surface pl-8 pr-8 text-[13px] text-foreground placeholder:text-muted-foreground/80 focus:border-signal focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear sidebar search"
              className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Scrollable category + component tree */}
      <nav
        ref={navRef}
        onScroll={(e) => {
          persistedScrollTop = e.currentTarget.scrollTop;
        }}
        aria-label="Components index"
        className="flux-scroll flex-1 overflow-y-auto px-3 py-3"
      >
        {mode === "grid" && onSelectCategory && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory("all");
              onNavigate?.();
            }}
            className={cn(
              "mb-2 flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-[13.5px] transition-colors",
              activeCategory === "all"
                ? "bg-surface-elevated font-medium text-foreground"
                : "text-muted-foreground hover:bg-surface hover:text-foreground",
            )}
          >
            <span>All Components</span>
            <span className="font-mono text-[12px] tabular-nums">{ALL_COMPONENT_META.length.toLocaleString("en-US")}</span>
          </button>
        )}

        {totalMatches === 0 ? (
          <p className="px-2.5 py-6 text-center text-xs text-muted-foreground">
            No matching components.
          </p>
        ) : (
          <div className="space-y-4">
            {SIDEBAR_SECTIONS.map((section) => {
              const sectionCats = section.ids
                .map((id) => LIBRARY_CATEGORIES.find((c) => c.id === id))
                .filter((c): c is (typeof LIBRARY_CATEGORIES)[number] => Boolean(c && grouped.has(c.id)));
              if (sectionCats.length === 0) return null;

              return (
                <div key={section.label} className="space-y-1.5">
                  <div className="px-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                    {section.label}
                  </div>
                  <div className="space-y-1">
                    {sectionCats.map((cat) => {
                      const items = grouped.get(cat.id);
                      if (!items) return null;
                      const isOpen =
                        Boolean(deferredQuery) ||
                        expanded.has(cat.id) ||
                        (cat.id === activeItemCategory && collapsedActive !== cat.id);

                      if (mode === "grid" && onSelectCategory) {
                        const isActiveCat = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              onSelectCategory(cat.id);
                              onNavigate?.();
                            }}
                            className={cn(
                              "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13.5px] transition-colors",
                              isActiveCat
                                ? "bg-surface-elevated font-medium text-foreground"
                                : "text-muted-foreground hover:bg-surface hover:text-foreground",
                            )}
                          >
                            <span className="truncate">{cat.shortName}</span>
                            <span className="font-mono text-[11.5px] tabular-nums">{items.length}</span>
                          </button>
                        );
                      }

                      return (
                        <div key={cat.id}>
                          <button
                            type="button"
                            onClick={() => toggleGroup(cat.id, isOpen)}
                            aria-expanded={isOpen}
                            aria-controls={`sidebar-group-${cat.id}`}
                            className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[13.5px] font-medium tracking-[0.01em] text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <span className="inline-flex items-center gap-2 truncate">
                              <ChevronRight
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0 transition-transform duration-150",
                                  isOpen && "rotate-90",
                                )}
                                aria-hidden="true"
                              />
                              <span className="truncate">{cat.shortName}</span>
                            </span>
                            <span className="font-mono text-[11.5px] text-muted-foreground/80 tabular-nums">
                              {items.length}
                            </span>
                          </button>

                          {isOpen && (
                            <ul
                              id={`sidebar-group-${cat.id}`}
                              className="mt-1 ml-3.5 space-y-0.5 border-l border-border pl-2.5"
                            >
                              {items.map((item) => {
                                const active = item.slug === activeSlug;
                                return (
                                  <li key={item.slug}>
                                    <Link
                                      ref={active ? activeItemRef : undefined}
                                      href={`/components/${item.slug}`}
                                      onClick={() => {
                                        if (navRef.current) {
                                          persistedScrollTop = navRef.current.scrollTop;
                                        }
                                        onNavigate?.();
                                      }}
                                      aria-current={active ? "page" : undefined}
                                      className={cn(
                                        "block truncate rounded-r-md py-1.5 pl-2.5 pr-2 text-[13.5px] leading-snug transition-colors",
                                        active
                                          ? "-ml-[11px] border-l-2 border-foreground pl-[20px] font-medium text-foreground"
                                          : "text-muted-foreground hover:text-foreground",
                                      )}
                                    >
                                      {item.name}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </nav>

      {/* Quiet footer count */}
      <div className="shrink-0 border-t border-border px-4 py-3 font-mono text-[11.5px] text-muted-foreground">
        <span>{totalMatches.toLocaleString("en-US")} shown</span>
        <span className="mx-1.5 text-border-strong">·</span>
        <span>{LIBRARY_CATEGORIES.length} packs</span>
      </div>
    </aside>
  );
}
