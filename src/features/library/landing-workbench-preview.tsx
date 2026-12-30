"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, Sparkles } from "lucide-react";
import type { ArtworkConfig } from "@/schemas/artwork-config";
import { RenderingScheduler } from "@/engine/scheduler";
import { ScrollReveal } from "@/components/scroll-reveal";
import { useThemeStore } from "@/stores/theme-store";
import { cn } from "@/lib/utils";

type SpecimenId = "aurora" | "horizon" | "hex" | "metaballs" | "controls" | "doodles";

interface ShowcasePalette {
  readonly id: string;
  readonly label: string;
  readonly bg: string;
  readonly colors: readonly [string, string, string, string];
}

const SHOWCASE_PALETTES: readonly ShowcasePalette[] = [
  { id: "indigo", label: "Indigo Aura", bg: "#070812", colors: ["#8fa2ff", "#c4a7ff", "#34d399", "#f472b6"] },
  { id: "sunset", label: "Sunset Prism", bg: "#0b0612", colors: ["#fde68a", "#fb7185", "#a855f7", "#312e81"] },
  { id: "emerald", label: "Boreal Jade", bg: "#050c0a", colors: ["#ecfeff", "#2dd4bf", "#34d399", "#2563eb"] },
  { id: "paper", label: "Archival Light", bg: "#f4f2ec", colors: ["#1e293b", "#3b82f6", "#ec4899", "#10b981"] },
];

const SPECIMENS: readonly {
  id: SpecimenId;
  label: string;
  href: string;
  cta: string;
  note: string;
  isCanvas?: boolean;
}[] = [
  {
    id: "hex",
    label: "Hex Pulse",
    href: "/studio?preset=cobalt-honeycomb",
    cta: "Open in BG Studio",
    note: "Beveled honeycomb lattice rippling from an orbiting epicenter.",
    isCanvas: true,
  },
  {
    id: "aurora",
    label: "Aurora Mesh",
    href: "/studio?preset=velvet-aurora",
    cta: "Open in BG Studio",
    note: "Multi-pole Lissajous mesh gradients with live palette switching.",
    isCanvas: true,
  },
  {
    id: "horizon",
    label: "3D Horizon",
    href: "/studio?preset=vapor-horizon",
    cta: "Open in BG Studio",
    note: "Receding perspective wireframe plane with banded solar disk.",
    isCanvas: true,
  },
  {
    id: "metaballs",
    label: "Metaballs",
    href: "/studio?preset=mercury-chrome",
    cta: "Open in BG Studio",
    note: "Implicit merging liquid droplets over an upscaled scalar field.",
    isCanvas: true,
  },
  {
    id: "controls",
    label: "Interactive UI",
    href: "/components/magnetic-button",
    cta: "Open in Workbench",
    note: "Magnetic pull, 3D tilt plate, and live theme-linked controls.",
  },
  {
    id: "doodles",
    label: "Doodle Art",
    href: "/components?view=grid&category=doodle-social",
    cta: "Browse Doodles",
    note: "Click any hand-drawn vector sketch to replay its stroke animation.",
  },
];

function buildCanvasConfig(id: SpecimenId, pal: ShowcasePalette): ArtworkConfig {
  const palette = [...pal.colors];
  const canvas = { width: 2048, height: 1024, background: pal.bg };
  if (id === "horizon") {
    return {
      version: 1,
      algorithm: "grid-horizon",
      seed: 44291,
      canvas,
      parameters: {
        gridDensity: 18,
        speed: 0.85,
        horizonY: 0.48,
        fov: 1.35,
        ridgeHeight: 0.62,
        sunRadius: 0.22,
        lineWidth: 1.25,
        vanishX: 0,
        showSunBands: true,
        showStars: true,
      },
      palette,
    };
  }
  if (id === "hex") {
    return {
      version: 1,
      algorithm: "hex-pulse",
      seed: 95023,
      canvas,
      parameters: {
        hexSize: 44,
        speed: 0.9,
        waveFreq: 1.5,
        gap: 0.14,
        glowStrength: 0.82,
        tileStyle: "bevel",
        waveType: "radial",
        lineWidth: 1.25,
        baseAlpha: 0.16,
      },
      palette,
    };
  }
  if (id === "metaballs") {
    return {
      version: 1,
      algorithm: "metaballs",
      seed: 48120,
      canvas,
      parameters: {
        blobCount: 7,
        speed: 0.82,
        blobRadius: 0.16,
        threshold: 1.04,
        softness: 0.26,
        renderStyle: "iridescent",
        resolution: 0.2,
        orbitPull: 0.36,
      },
      palette,
    };
  }
  return {
    version: 1,
    algorithm: "aurora-mesh",
    seed: 30419,
    canvas,
    parameters: {
      orbCount: 6,
      speed: 0.78,
      orbRadius: 0.56,
      softness: 0.78,
      spread: 0.64,
      intensity: pal.id === "paper" ? 0.52 : 0.9,
      wobble: 0.48,
      blendStyle: pal.id === "paper" ? "source-over" : "screen",
      sheen: 0.26,
    },
    palette,
  };
}

function LiveCanvasStage({
  id,
  palette,
  paused,
  onTogglePause,
}: {
  id: SpecimenId;
  palette: ShowcasePalette;
  paused: boolean;
  onTogglePause: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const schedulerRef = useRef<RenderingScheduler | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scheduler = new RenderingScheduler(canvas, { startPaused: reduced || paused });
    schedulerRef.current = scheduler;
    scheduler.loadConfig(buildCanvasConfig(id, palette), reduced ? 16 : 8);

    const resizeObserver = new ResizeObserver(() => scheduler.resize());
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        scheduler.setSuspended(!entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.04 },
    );
    viewObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      viewObserver.disconnect();
      scheduler.dispose();
      schedulerRef.current = null;
    };
    // Re-init cleanly when switching engine type; live palette & pause updates run below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    schedulerRef.current?.applyConfig(buildCanvasConfig(id, palette), 0);
  }, [id, palette]);

  useEffect(() => {
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    if (paused) scheduler.pause();
    else scheduler.start();
  }, [paused]);

  const isLight = palette.id === "paper";
  const headlineMap: Record<string, string> = {
    aurora: "Luminous atmospheric depth",
    horizon: "Infinite kinetic horizons",
    hex: "Precision geometric waves",
    metaballs: "Fluid organic motion",
  };
  const labelMap: Record<string, string> = {
    aurora: "Aurora Mesh",
    horizon: "Perspective Grid",
    hex: "Hexagon Pulse",
    metaballs: "Liquid Metaballs",
  };

  return (
    <div
      style={{ backgroundColor: palette.bg }}
      className="relative h-full w-full overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        aria-label={`Live ${labelMap[id] ?? id} generative background preview`}
        className="block h-full w-full"
      />

      {/* Optical radial vignette + soft center cushion so display type stays effortless to read */}
      <div
        aria-hidden="true"
        style={{
          background: isLight
            ? `radial-gradient(ellipse 68% 60% at 50% 50%, color-mix(in srgb, ${palette.bg} 78%, transparent) 0%, color-mix(in srgb, ${palette.bg} 25%, transparent) 46%, color-mix(in srgb, ${palette.bg} 50%, transparent) 100%)`
            : `radial-gradient(ellipse 64% 58% at 50% 50%, color-mix(in srgb, ${palette.bg} 74%, transparent) 0%, color-mix(in srgb, ${palette.bg} 12%, transparent) 48%, color-mix(in srgb, ${palette.bg} 64%, transparent) 100%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Quiet optical specimen corner controls */}
      <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
        <span
          style={{
            color: isLight ? "#14161a" : "#f2f0ec",
            backgroundColor: isLight ? "rgba(255,255,255,0.68)" : "rgba(8,9,14,0.52)",
            borderColor: isLight ? "rgba(20,22,26,0.12)" : "rgba(255,255,255,0.14)",
          }}
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase backdrop-blur-sm"
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              paused ? "bg-muted-foreground" : "bg-signal",
            )}
          />
          <span>{labelMap[id]}</span>
        </span>

        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={paused}
          aria-label={paused ? "Resume preview animation" : "Pause preview animation"}
          style={{
            color: isLight ? "#14161a" : "#f2f0ec",
            backgroundColor: isLight ? "rgba(255,255,255,0.72)" : "rgba(8,9,14,0.56)",
            borderColor: isLight ? "rgba(20,22,26,0.14)" : "rgba(255,255,255,0.16)",
          }}
          className="flux-press inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm hover:opacity-100"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Pure centered editorial title without busy kicker pills */}
      <div
        aria-hidden="true"
        style={{
          color: isLight ? "#0c0e12" : "#f7f6f2",
          textShadow: isLight ? "none" : "0 10px 36px rgba(0,0,0,0.45)",
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
      >
        <p className="max-w-2xl font-serif text-4xl leading-[1.02] font-normal tracking-[-0.025em] sm:text-5xl md:text-[3.5rem] [text-wrap:balance]">
          {headlineMap[id]}
        </p>
      </div>
    </div>
  );
}

function InteractiveControlsTrio() {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [toggleOn, setToggleOn] = useState(true);
  const mode = useThemeStore((s) => s.theme.mode);
  const toggleMode = useThemeStore((s) => s.toggleMode);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-stage p-6 sm:p-10">
      <div className="relative grid w-full max-w-4xl items-stretch gap-4 sm:grid-cols-3">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-7">
          <button
            ref={btnRef}
            type="button"
            onPointerMove={(e) => {
              const el = btnRef.current;
              if (!el) return;
              const r = el.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width - 0.5) * 20;
              const y = ((e.clientY - r.top) / r.height - 0.5) * 18;
              el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
            }}
            onPointerLeave={() => {
              if (btnRef.current) btnRef.current.style.transform = "translate3d(0,0,0)";
            }}
            style={{
              transition: "transform 220ms cubic-bezier(0.23,1,0.32,1), border-color 180ms ease",
            }}
            className="flux-press rounded-full border border-signal bg-surface-elevated px-7 py-3 text-sm font-medium text-foreground"
          >
            Magnetic Pull
          </button>
          <span className="text-xs text-muted-foreground">Pointer tracking</span>
        </div>

        <div
          ref={cardRef}
          onPointerMove={(e) => {
            const el = cardRef.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(700px) rotateX(${(-py * 14).toFixed(1)}deg) rotateY(${(px * 16).toFixed(1)}deg)`;
          }}
          onPointerLeave={() => {
            if (cardRef.current) {
              cardRef.current.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg)";
            }
          }}
          style={{
            transition: "transform 240ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="flex flex-col justify-between gap-8 rounded-2xl border border-signal/45 bg-surface-elevated p-7 text-left"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-signal/35 bg-signal/12 text-signal">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-serif text-2xl leading-tight text-foreground">3D Tilt Card</p>
            <p className="mt-1 text-xs text-muted-foreground">Move across surface</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-surface p-7">
          <button
            type="button"
            role="switch"
            aria-checked={toggleOn}
            aria-label="Preview spring switch"
            onClick={() => setToggleOn((v) => !v)}
            className={cn(
              "relative h-8 w-14 rounded-full border p-1 transition-colors duration-200",
              toggleOn ? "border-signal bg-signal" : "border-border-strong bg-stage",
            )}
          >
            <span
              style={{
                transform: toggleOn ? "translateX(24px)" : "translateX(0px)",
                transition: "transform 240ms cubic-bezier(0.34,1.56,0.64,1)",
              }}
              className="block h-5.5 w-5.5 rounded-full bg-stage"
            />
          </button>

          <button
            type="button"
            onClick={toggleMode}
            className="flux-press rounded-full border border-border-strong bg-surface-elevated px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-signal/60"
          >
            Switch to {mode === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </div>
  );
}

function DoodleTriptych() {
  const [counts, setCounts] = useState([0, 0, 0]);
  const bump = (idx: number) =>
    setCounts((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));

  const items = [
    {
      label: "Loop Arrow",
      color: "var(--signal)",
      paths: [
        "M10 52 C24 54, 40 38, 36 24 C32 12, 20 20, 26 32 C32 44, 52 42, 68 28",
        "M58 24 L69 27 L64 38",
      ],
    },
    {
      label: "WhatsApp Chat",
      color: "#34d399",
      paths: [
        "M40 12 C24 12, 12 24, 12 39 C12 45, 14 51, 18 55 L14 68 L28 63 C32 65, 36 66, 40 66 C56 66, 68 54, 68 39 C68 24, 56 12, 40 12 Z",
        "M30 30 C28 34, 31 44, 39 50 C44 53, 49 52, 51 48 L47 44 L43 46 C39 44, 35 40, 34 36 L36 33 Z",
      ],
    },
    {
      label: "Shipped Rocket",
      color: "#e3b261",
      paths: [
        "M40 10 C50 20, 52 34, 49 48 L31 48 C28 34, 30 20, 40 10 Z",
        "M40 24 A4 4 0 1 0 40 32 A4 4 0 1 0 40 24",
        "M31 40 L21 50 L31 48",
        "M49 40 L59 50 L49 48",
        "M34 52 L40 68 L46 52",
      ],
    },
  ] as const;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-stage p-6 sm:p-10">
      <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            onClick={() => bump(idx)}
            aria-label={`Replay ${item.label} doodle`}
            className="vx-doodle-btn vx-doodle-draw-once flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-border-strong"
          >
            <svg
              key={counts[idx]}
              viewBox="0 0 80 80"
              fill="none"
              stroke={item.color}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="vx-doodle-svg h-24 w-24 sm:h-28 sm:w-28"
              aria-hidden="true"
            >
              {item.paths.map((d, pIdx) => (
                <path key={pIdx} pathLength={1} className="vx-doodle-ink" d={d} />
              ))}
            </svg>
            <span className="text-xs font-medium text-muted-foreground">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function LandingWorkbenchPreview() {
  const [activeId, setActiveId] = useState<SpecimenId>("hex");
  const [paletteId, setPaletteId] = useState<string>("indigo");
  const [paused, setPaused] = useState(false);
  const current = SPECIMENS.find((s) => s.id === activeId) ?? SPECIMENS[0]!;
  const activePalette =
    SHOWCASE_PALETTES.find((p) => p.id === paletteId) ?? SHOWCASE_PALETTES[0]!;

  return (
    <section
      aria-label="Interactive component showcase"
      className="mx-auto w-full max-w-[1280px] px-5 py-20 md:px-10 md:py-28"
    >
      <ScrollReveal variant="rise" className="mb-9 flex flex-col items-center gap-6 text-center">
        <h2 className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] font-normal leading-[1.02] tracking-[-0.028em] text-foreground [text-wrap:balance]">
          Interact <em className="italic text-foreground/85">before</em> you copy.
        </h2>

        <div
          role="tablist"
          aria-label="Featured live previews"
          className="fx-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border-strong bg-surface p-1"
        >
          {SPECIMENS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "flux-press shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-[background-color,color] duration-150",
                  active
                    ? "bg-foreground text-stage"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      <ScrollReveal variant="clip" delayMs={60}>
        <div className="overflow-hidden rounded-2xl border border-border-strong bg-stage">
          <div
            key={activeId}
            className={cn(
              "vx-stage-swap relative w-full overflow-hidden",
              current.isCanvas
                ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]"
                : "min-h-[300px] sm:aspect-[16/9] lg:aspect-[2/1]",
            )}
          >
            {current.isCanvas ? (
              <LiveCanvasStage
                id={activeId}
                palette={activePalette}
                paused={paused}
                onTogglePause={() => setPaused((v) => !v)}
              />
            ) : activeId === "controls" ? (
              <InteractiveControlsTrio />
            ) : (
              <DoodleTriptych />
            )}
          </div>

          {/* Balanced 3-zone specimen metadata bar */}
          <div className="grid grid-cols-1 items-center gap-3 border-t border-border bg-surface px-5 py-3.5 md:grid-cols-[1fr_auto_1fr] md:px-6">
            <p className="text-xs leading-relaxed text-muted-foreground">
              {current.note}
            </p>

            <div className="flex items-center md:justify-center">
              {current.isCanvas ? (
                <div
                  role="group"
                  aria-label="Preview palette"
                  className="inline-flex items-center gap-2.5 rounded-full border border-border bg-stage px-3 py-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    {SHOWCASE_PALETTES.map((pal) => {
                      const selected = pal.id === paletteId;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setPaletteId(pal.id)}
                          title={pal.label}
                          aria-label={`Apply ${pal.label} palette`}
                          aria-pressed={selected}
                          style={{
                            background: `linear-gradient(135deg, ${pal.colors[0]}, ${pal.colors[2]})`,
                          }}
                          className={cn(
                            "h-4 w-4 rounded-full border transition-transform duration-150 hover:scale-110",
                            selected
                              ? "scale-110 border-foreground ring-2 ring-signal/55"
                              : "border-border-strong",
                          )}
                        />
                      );
                    })}
                  </div>
                  <span className="hidden text-[11px] font-medium text-foreground/85 sm:inline">
                    {activePalette.label}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="flex md:justify-end">
              <Link
                href={current.href}
                className="group flux-press inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-signal/60 hover:text-signal"
              >
                <span>{current.cta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
