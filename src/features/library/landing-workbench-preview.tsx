"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

type SpecimenId = "magnetic" | "aurora" | "doodle";

const SPECIMENS: readonly { id: SpecimenId; label: string; slug: string; note: string }[] = [
  {
    id: "magnetic",
    label: "Magnetic CTA",
    slug: "magnetic-button",
    note: "Ref-driven pointer attraction with zero React re-renders per frame.",
  },
  {
    id: "aurora",
    label: "Aurora Shader",
    slug: "sb-northern-curtain",
    note: "Full-bleed atmospheric surface paused automatically off-screen.",
  },
  {
    id: "doodle",
    label: "Doodle Sketch",
    slug: "doodle-arrow-loop-de-loop",
    note: "Hand-drawn SVG vector path with click-to-redraw stroke motion.",
  },
];

// Ultra-lightweight standalone interactive specimens so `/` loads zero registry packs.
function InteractiveSpecimen({ id }: { id: SpecimenId }) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [redraw, setRedraw] = useState(0);

  if (id === "aurora") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-stage">
        <span
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, transparent, color-mix(in srgb, var(--signal) 42%, transparent), rgba(52,211,153,0.34), transparent)",
            animation: "vx-extra-drift 6500ms ease-in-out infinite",
          }}
          className="vx-next-anim absolute inset-x-[-18%] top-8 h-48 blur-3xl"
        />
        <span
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(196,167,255,0.34), color-mix(in srgb, var(--signal) 36%, transparent), transparent)",
            animation: "vx-extra-drift 7800ms ease-in-out infinite reverse",
          }}
          className="vx-next-anim absolute inset-x-[-18%] bottom-6 h-44 blur-3xl"
        />
        <span className="relative flex h-full items-center justify-center font-serif text-3xl text-foreground md:text-4xl">
          Full-bleed ambient light
        </span>
      </div>
    );
  }

  if (id === "doodle") {
    return (
      <button
        type="button"
        onClick={() => setRedraw((n) => n + 1)}
        aria-label="Replay loop arrow sketch"
        className="vx-doodle-btn vx-doodle-draw-once flex flex-col items-center gap-3 p-4"
      >
        <svg
          key={redraw}
          viewBox="0 0 80 80"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="vx-doodle-svg h-28 w-28"
          aria-hidden="true"
        >
          <path
            pathLength={1}
            className="vx-doodle-ink"
            d="M10 52 C24 54, 40 38, 36 24 C32 12, 20 20, 26 32 C32 44, 52 42, 68 28"
          />
          <path pathLength={1} className="vx-doodle-ink" d="M58 24 L69 27 L64 38" />
        </svg>
        <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          Click to redraw
        </span>
      </button>
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onPointerMove={(e) => {
        const el = btnRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 20;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 20;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }}
      onPointerLeave={() => {
        if (btnRef.current) btnRef.current.style.transform = "translate3d(0,0,0)";
      }}
      style={{
        transition: "transform 220ms cubic-bezier(0.23,1,0.32,1), border-color 180ms ease",
      }}
      className="flux-press rounded-full border border-signal bg-surface-elevated px-9 py-4 text-base font-medium text-foreground shadow-[0_14px_38px_rgba(0,0,0,0.28)]"
    >
      Move pointer here
    </button>
  );
}

export function LandingWorkbenchPreview() {
  const [activeId, setActiveId] = useState<SpecimenId>("magnetic");
  const current = SPECIMENS.find((s) => s.id === activeId) ?? SPECIMENS[0]!;

  return (
    <section
      aria-label="Interactive component preview"
      className="mx-auto max-w-[1160px] px-5 py-16 md:px-10 md:py-24"
    >
      <ScrollReveal variant="rise" className="mb-8 flex flex-col items-center gap-5 text-center">
        <h2 className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl [text-wrap:balance]">
          Interact before you copy.
        </h2>

        <div
          role="tablist"
          aria-label="Featured live previews"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-border-strong bg-surface p-1"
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
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-[background-color,color] duration-150",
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
        <div className="overflow-hidden rounded-2xl border border-border-strong bg-stage shadow-[0_24px_70px_rgba(0,0,0,0.2)]">
          <div
            className={cn(
              "relative flex h-[320px] items-center justify-center overflow-hidden sm:h-[380px]",
              activeId !== "aurora" && "p-8",
            )}
          >
            <InteractiveSpecimen id={activeId} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-5 py-3.5">
            <span className="text-xs text-muted-foreground">{current.note}</span>
            <Link
              href={`/components/${current.slug}`}
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-signal"
            >
              <span>Open in Workbench</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
