"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Dices, Pause, Play } from "lucide-react";
import type { AlgorithmId, ArtworkConfig } from "@/schemas/artwork-config";
import { ALGORITHM_LIST } from "@/engine/registry";
import { RenderingScheduler } from "@/engine/scheduler";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { MAX_SEED } from "@/schemas/artwork-config";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const HERO_PRESETS: Record<AlgorithmId, ArtworkConfig> = {
  "flow-field": STUDIO_PRESETS.find((p) => p.id === "obsidian-current")!.config,
  particles: STUDIO_PRESETS.find((p) => p.id === "sodium-constellation")!.config,
  waves: STUDIO_PRESETS.find((p) => p.id === "lichen-harmonics")!.config,
};

export function LandingHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const schedulerRef = useRef<RenderingScheduler | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const [algorithm, setAlgorithm] = useState<AlgorithmId>("flow-field");
  const [seed, setSeed] = useState<number>(HERO_PRESETS["flow-field"].seed);
  const [playingOverride, setPlayingOverride] = useState<boolean | null>(null);
  const isPlaying = playingOverride ?? !reducedMotion;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scheduler = new RenderingScheduler(canvas, {
      startPaused: prefersReduced,
    });
    schedulerRef.current = scheduler;

    const base = HERO_PRESETS["flow-field"];
    scheduler.loadConfig(
      {
        ...base,
        canvas: { ...base.canvas, width: 1600, height: 900 },
      },
      prefersReduced ? 88 : 42,
    );

    const resizeObserver = new ResizeObserver(() => {
      scheduler.resize();
    });
    resizeObserver.observe(canvas);

    // Pause hero rendering automatically when scrolled out of view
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

  // Subtle composite-only scroll parallax on hero canvas (zero React re-renders)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = parallaxRef.current;
    if (!layer) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(180, window.scrollY * 0.24);
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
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

  const applyHero = (nextAlgo: AlgorithmId, nextSeed: number) => {
    setAlgorithm(nextAlgo);
    setSeed(nextSeed);
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    const base = HERO_PRESETS[nextAlgo];
    scheduler.loadConfig(
      {
        ...base,
        seed: nextSeed,
        canvas: { ...base.canvas, width: 1600, height: 900 },
      },
      nextAlgo === "waves" ? 18 : 52,
    );
  };

  const handleRandomSeed = () => {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const nextSeed = (buf[0] ?? 9182) & MAX_SEED;
    applyHero(algorithm, nextSeed);
  };

  const handleTogglePlay = () => {
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    if (scheduler.isRunning()) {
      scheduler.pause();
      setPlayingOverride(false);
    } else {
      scheduler.start();
      setPlayingOverride(true);
    }
  };

  const matchingPreset =
    STUDIO_PRESETS.find((p) => p.category === algorithm)?.id ?? "obsidian-current";

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-stage">
      {/* Live procedural artwork background with passive scroll parallax */}
      <div ref={parallaxRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <canvas
          ref={canvasRef}
          aria-label={`Live ${algorithm.replace("-", " ")} generative artwork canvas`}
          className="h-full w-full"
        />
      </div>

      {/* Asymmetric darkroom vignette so editorial typography remains effortlessly readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_38%,transparent_0%,rgba(8,8,10,0.48)_58%,rgba(8,8,10,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background via-background/70 to-transparent"
      />

      {/* Optical registration corner marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-20 bottom-6 hidden border-border/0 md:inset-x-10 md:block"
      >
        <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-foreground/25" />
        <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-foreground/25" />
      </div>

      {/* Main editorial copy — crisp display headline without kicker/eyebrow */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-28 pb-10 md:px-10 md:pb-14">
        <div className="max-w-3xl space-y-6">
          <h1 className="flux-enter font-serif text-[clamp(3.2rem,8.4vw,6.4rem)] leading-[0.94] font-normal tracking-[-0.028em] text-foreground [text-wrap:balance]">
            Interface motion,{" "}
            <em className="italic text-foreground/90">tuned by hand.</em>
          </h1>

          <p className="flux-enter flux-enter-delay-1 max-w-xl text-base leading-relaxed text-foreground/78 md:text-lg">
            656 distinct, GPU-composited UI components across 30 categories —
            configured live inside a calm docs workbench with copy-ready TSX,
            CSS tokens, and a deterministic Canvas 2D background studio.
          </p>

          <div className="flux-enter flux-enter-delay-2 flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/components"
              className="flux-press inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-stage transition-colors hover:bg-signal"
            >
              <span>Browse 656 Components</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/studio?preset=${matchingPreset}`}
              className="flux-press inline-flex items-center rounded-full border border-border-strong bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-xs transition-colors hover:border-foreground/50 hover:bg-surface/85"
            >
              Open BG Studio
            </Link>
          </div>
        </div>

        {/* Live interactive instrument strip */}
        <div className="flux-enter flux-enter-delay-2 flex flex-col gap-3 border-t border-border/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Preview algorithm"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ALGORITHM_LIST.map((algo) => {
              const active = algo.id === algorithm;
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => applyHero(algo.id, seed)}
                  aria-pressed={active}
                  className={cn(
                    "flux-press rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors",
                    active
                      ? "bg-foreground/15 text-foreground border border-foreground/35"
                      : "border border-transparent text-muted-foreground hover:text-foreground hover:bg-foreground/5",
                  )}
                >
                  {algo.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="tabular-nums tracking-[0.08em]">
              SEED {String(seed).padStart(6, "0")}
            </span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <button
              type="button"
              onClick={handleRandomSeed}
              className="flux-press inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-background/60 px-3 py-1 text-foreground transition-colors hover:border-foreground/45"
              aria-label="Generate random seed"
            >
              <Dices className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Re-seed</span>
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="flux-press inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-background/60 text-foreground transition-colors hover:border-foreground/45"
              aria-label={isPlaying ? "Pause background artwork" : "Play background artwork"}
              title={reducedMotion ? "Motion paused per system preference" : undefined}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
