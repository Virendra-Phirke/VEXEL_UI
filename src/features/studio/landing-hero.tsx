"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RenderingScheduler } from "@/engine/scheduler";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { useThemeStore } from "@/stores/theme-store";

const BASE_HERO_CONFIG =
  STUDIO_PRESETS.find((p) => p.id === "obsidian-current")?.config ??
  STUDIO_PRESETS[0]!.config;

interface LandingHeroProps {
  componentCount: number;
}

export function LandingHero({ componentCount }: LandingHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const schedulerRef = useRef<RenderingScheduler | null>(null);
  const mode = useThemeStore((s) => s.theme.mode);
  const background = useThemeStore((s) => s.theme.background);
  const signal = useThemeStore((s) => s.theme.signal);
  const foreground = useThemeStore((s) => s.theme.foreground);

  // Initialize once on mount; live theme color edits update in place without rebuilding trails.
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scheduler = new RenderingScheduler(canvas, {
      startPaused: prefersReduced,
    });
    schedulerRef.current = scheduler;

    const initialTheme = useThemeStore.getState().theme;
    const isLight = initialTheme.mode === "light";
    const isNarrow = window.innerWidth < 640;
    scheduler.loadConfig(
      {
        ...BASE_HERO_CONFIG,
        canvas: {
          ...BASE_HERO_CONFIG.canvas,
          width: 1600,
          height: 900,
          background: isLight ? initialTheme.background : "#060608",
        },
        palette: isLight
          ? [initialTheme.signal, initialTheme.foreground, "#64748b", initialTheme.signal]
          : [initialTheme.signal, initialTheme.foreground, "#5b6ea8", "#b9c5ff"],
      },
      prefersReduced ? 70 : isNarrow ? 28 : 44,
    );

    const resizeObserver = new ResizeObserver(() => scheduler.resize());
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        scheduler.setSuspended(!visible);
      },
      { threshold: 0.02 },
    );
    viewObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      viewObserver.disconnect();
      scheduler.dispose();
      schedulerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    const isLight = mode === "light";
    scheduler.applyConfig(
      {
        ...BASE_HERO_CONFIG,
        canvas: {
          ...BASE_HERO_CONFIG.canvas,
          width: 1600,
          height: 900,
          background: isLight ? background : "#060608",
        },
        palette: isLight
          ? [signal, foreground, "#64748b", signal]
          : [signal, foreground, "#5b6ea8", "#b9c5ff"],
      },
      0,
    );
  }, [mode, background, signal, foreground]);

  // Silky composite-only scroll parallax on hero artwork (zero React re-renders)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = parallaxRef.current;
    if (!layer) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(200, window.scrollY * 0.28);
      const scale = 1 + Math.min(0.06, window.scrollY * 0.00008);
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    };
    const onScroll = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-stage px-5 pt-20 pb-16">
      {/* Full-bleed live procedural artwork backdrop */}
      <div
        ref={parallaxRef}
        style={{ transformOrigin: "center top" }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={mode === "light" ? "h-full w-full opacity-35" : "h-full w-full opacity-90"}
        />
      </div>

      {/* Atmospheric radial lighting tuned for both dark and light themes */}
      <div
        aria-hidden="true"
        className={
          mode === "light"
            ? "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,255,255,0.22)_0%,rgba(244,241,234,0.62)_54%,var(--background)_100%)]"
            : "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(6,6,8,0.68)_0%,rgba(6,6,8,0.56)_44%,rgba(6,6,8,0.92)_100%)]"
        }
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-background via-background/80 to-transparent"
      />

      {/* Focused, serene editorial centerpiece */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="flux-enter font-serif text-[clamp(3.3rem,8.8vw,6rem)] leading-[0.92] font-normal tracking-[-0.032em] text-foreground [text-wrap:balance]">
          Crafted motion,{" "}
          <em className="italic text-foreground/88">effortless by default.</em>
        </h1>

        <p className="flux-enter flux-enter-delay-1 mt-6 max-w-lg text-[15px] leading-relaxed text-foreground/80 [text-wrap:balance] md:text-lg">
          {componentCount.toLocaleString("en-US")} distinct, GPU-composited UI components,
          full-bleed shaders, and hand-drawn SVG doodles{"\u00a0—\u00a0"}ready to tune and copy.
        </p>

        <div className="flux-enter flux-enter-delay-2 mt-9">
          <Link
            href="/components"
            className="group flux-press inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-stage transition-[background-color,transform] duration-200 ease-[var(--ease-out)] hover:bg-signal"
          >
            <span>Browse Components</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Quiet scroll cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2"
      >
        <span
          style={{ animation: "fx-upload-arrow 2.2s ease-in-out infinite" }}
          className="block h-7 w-px bg-gradient-to-b from-transparent via-foreground/45 to-foreground/10"
        />
      </div>
    </section>
  );
}
