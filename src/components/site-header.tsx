"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Palette, Sun } from "lucide-react";
import { useThemeStore } from "@/stores/theme-store";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  variant?: "overlay" | "solid";
  fluid?: boolean;
}

export function SiteHeader({ variant = "solid", fluid = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const setDrawerOpen = useThemeStore((s) => s.setDrawerOpen);
  const mode = useThemeStore((s) => s.theme.mode);
  const toggleMode = useThemeStore((s) => s.toggleMode);

  useEffect(() => {
    if (variant !== "overlay") return;
    const onScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const showSolidBar = variant === "solid" || scrolled;

  return (
    <header
      className={cn(
        "z-30 w-full shrink-0 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[var(--ease-out)]",
        variant === "overlay" ? "fixed top-0 left-0 right-0" : "sticky top-0",
        showSolidBar
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-background/85 via-background/35 to-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-16 items-center justify-between gap-2 px-3 sm:px-6 lg:px-8",
          fluid ? "w-full max-w-none" : "max-w-[1440px] md:px-10",
        )}
      >
        <Link
          href="/"
          className="flux-press flex shrink-0 items-baseline gap-2 whitespace-nowrap text-foreground focus-visible:rounded"
        >
          <span className="font-serif text-[22px] tracking-[-0.02em] sm:text-2xl">Vexel</span>
          <span className="hidden font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase min-[400px]:inline">
            UI
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex shrink-0 items-center gap-1.5 sm:gap-4 md:gap-5">
          <Link
            href="/components"
            aria-current={pathname?.startsWith("/components") ? "page" : undefined}
            className={cn(
              "flux-press inline-flex min-h-8 shrink-0 items-center rounded px-2 py-1 font-mono text-[11px] tracking-[0.06em] whitespace-nowrap uppercase transition-colors sm:text-xs sm:tracking-[0.08em]",
              pathname?.startsWith("/components")
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Components
          </Link>
          <Link
            href="/docs"
            aria-current={pathname === "/docs" ? "page" : undefined}
            className={cn(
              "flux-press hidden min-h-8 shrink-0 items-center rounded px-2 py-1 font-mono text-xs tracking-[0.08em] whitespace-nowrap uppercase transition-colors md:inline-flex",
              pathname === "/docs"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Docs
          </Link>
          <Link
            href="/presets"
            aria-current={pathname === "/presets" ? "page" : undefined}
            className={cn(
              "flux-press hidden min-h-8 shrink-0 items-center rounded px-2 py-1 font-mono text-xs tracking-[0.08em] whitespace-nowrap uppercase transition-colors sm:inline-flex",
              pathname === "/presets"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            BG Presets
          </Link>
          <button
            type="button"
            onClick={toggleMode}
            aria-pressed={mode === "light"}
            aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={mode === "dark" ? "Light theme" : "Dark theme"}
            className="flux-press inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface/75 text-foreground transition-colors hover:border-signal/60"
          >
            {mode === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open theme configurator"
            className="flux-press inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface/75 font-mono text-[11px] whitespace-nowrap text-foreground uppercase transition-colors hover:border-signal/60 sm:w-auto sm:px-3"
          >
            <Palette className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span className="hidden sm:inline">Theme</span>
          </button>
          <Link
            href="/studio"
            aria-current={pathname === "/studio" ? "page" : undefined}
            className="flux-press inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-border-strong bg-foreground px-2.5 font-mono text-[11px] font-medium tracking-[0.05em] whitespace-nowrap text-stage uppercase transition-colors hover:border-signal hover:bg-signal sm:gap-1.5 sm:px-3.5 sm:text-xs sm:tracking-[0.06em]"
          >
            <span className="sm:hidden">Studio</span>
            <span className="hidden sm:inline">BG Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
