"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PanelLeft, X } from "lucide-react";
import type { CategoryId } from "@/library/types";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { ComponentsSidebar } from "@/features/library/components-sidebar";
import { ComponentDocsView } from "@/features/library/component-docs-view";
import { ComponentsCatalog } from "@/features/library/components-catalog";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";

interface ComponentsBrowserShellProps {
  activeSlug?: string;
  footer?: ReactNode;
}

export function ComponentsBrowserShell({ activeSlug, footer }: ComponentsBrowserShellProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  // Reset only the right content pane when switching components; the sidebar stays locked.
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [activeSlug]);

  useEffect(() => {
    if (!mobileOpen) return;
    const trigger = mobileTriggerRef.current;
    const drawer = mobileDrawerRef.current;
    drawer?.querySelector<HTMLElement>('button, a[href], input')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [mobileOpen]);

  const rawView = searchParams.get("view");
  const rawCat = searchParams.get("category") as CategoryId | null;
  const validCat: "all" | CategoryId =
    rawCat && LIBRARY_CATEGORIES.some((c) => c.id === rawCat) ? rawCat : "all";

  // Dedicated /components/[slug] always opens Docs mode; /components defaults to Docs
  // unless ?view=grid or ?category=... explicitly requests Grid mode.
  const isGridMode = !activeSlug && (rawView === "grid" || Boolean(rawCat));
  const mode: "docs" | "grid" = isGridMode ? "grid" : "docs";
  const currentSlug = activeSlug ?? "magnetic-button";

  const handleModeChange = (nextMode: "docs" | "grid") => {
    setMobileOpen(false);
    if (nextMode === "grid") {
      router.replace("/components?view=grid", { scroll: false });
    } else {
      router.replace(`/components/${currentSlug}`, { scroll: false });
    }
  };

  const handleSelectCategory = (cat: "all" | CategoryId) => {
    const url =
      cat === "all"
        ? "/components?view=grid"
        : `/components?view=grid&category=${cat}`;
    router.replace(url, { scroll: false });
  };

  return (
    <div className="flex w-full flex-1 lg:min-h-0 lg:overflow-hidden">
      {/* Desktop persistent, independently scrollable docs sidebar */}
      <div className="hidden lg:flex lg:h-full lg:w-[292px] lg:shrink-0 lg:flex-col lg:overflow-hidden lg:border-r lg:border-border xl:w-[312px]">
        <ComponentsSidebar
          activeSlug={mode === "docs" ? currentSlug : undefined}
          mode={mode}
          onModeChange={handleModeChange}
          activeCategory={validCat}
          onSelectCategory={handleSelectCategory}
        />
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="vx-backdrop-in fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close component menu backdrop"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/70 backdrop-blur-xs"
          />
          <div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Component navigation menu"
            className="vx-drawer-in-right relative flex h-full w-[280px] max-w-[85vw] flex-col border-l border-border-strong bg-background shadow-2xl will-change-transform"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close component navigation"
              className="absolute top-3.5 right-3 z-10 rounded-md p-1.5 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <ComponentsSidebar
              activeSlug={mode === "docs" ? currentSlug : undefined}
              mode={mode}
              onModeChange={handleModeChange}
              activeCategory={validCat}
              onSelectCategory={handleSelectCategory}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Independently scrollable main content pane */}
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="flux-scroll flex min-w-0 flex-1 flex-col focus:outline-none lg:h-full lg:overflow-y-auto"
      >
        <div className="w-full flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10 lg:py-8">
          {/* Mobile sidebar trigger */}
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <button
              ref={mobileTriggerRef}
              type="button"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground"
            >
              <PanelLeft className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <span>Browse {ALL_COMPONENT_META.length}</span>
            </button>
            <span className="font-mono text-[10px] text-muted-foreground uppercase">
              {mode === "docs" ? "Docs" : "Grid"}
            </span>
          </div>

          {mode === "docs" ? (
            <ComponentDocsView key={currentSlug} slug={currentSlug} />
          ) : (
            <div className="space-y-6">
              <header className="max-w-3xl space-y-2">
                <h1 className="font-sans text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl md:text-4xl">
                  {validCat === "all"
                    ? `All ${ALL_COMPONENT_META.length} components`
                    : `${LIBRARY_CATEGORIES.find((c) => c.id === validCat)?.name ?? validCat}`}
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  GPU-composited micro-interactions across {LIBRARY_CATEGORIES.length}{" "}
                  categories. Click Configure on any card to open the full interactive docs view.
                </p>
              </header>
              <ComponentsCatalog />
            </div>
          )}
        </div>
        {footer}
      </main>
    </div>
  );
}
