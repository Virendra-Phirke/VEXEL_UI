"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Layers, Palette, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick a real primitive",
    body: "Browse by section inside the persistent docs rail or search every UI component, full-bleed shader, and SVG doodle with zero duplicate color clones.",
  },
  {
    step: "02",
    title: "Tune it in the darkroom",
    body: "Adjust accent, duration, easing, radius, zoom, and backdrop live. Replay animations and verify light, dark, and reduced-motion modes instantly.",
  },
  {
    step: "03",
    title: "Copy clean TSX & CSS",
    body: "Export self-contained React snippets, CSS token sheets, or standalone Canvas 2D background code with zero external CDN dependencies.",
  },
] as const;

export function LandingMetricsStrip({
  componentCount,
  categoryCount,
}: {
  componentCount: number;
  categoryCount: number;
}) {
  const metrics = [
    { value: componentCount.toLocaleString(), label: "Distinct components" },
    { value: String(categoryCount), label: "Organized categories" },
    { value: "0", label: "Runtime snippet deps" },
    { value: "120Hz", label: "Composite motion target" },
  ] as const;

  return (
    <section
      aria-label="Library overview"
      className="mx-auto max-w-[1160px] border-t border-border px-5 py-14 md:px-10 md:py-16"
    >
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-border">
          {metrics.map((item, idx) => (
            <ScrollReveal key={item.label} variant="rise" delayMs={idx * 45}>
              <div className="space-y-1.5 text-center md:px-6 md:first:pl-0 md:last:pr-0 md:text-left">
                <p className="font-serif text-4xl font-normal tracking-[-0.025em] text-foreground tabular-nums md:text-5xl">
                  {item.value}
                </p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
    </section>
  );
}

export function LandingWorkflowAndSurfaces({
  componentCount,
  engineCount,
  presetCount,
}: {
  componentCount: number;
  engineCount: number;
  presetCount: number;
}) {
  return (
    <>
      {/* 3-Step Workflow Sequence (no unnecessary buttons) */}
      <section
        aria-labelledby="workflow-heading"
        className="mx-auto max-w-[1160px] border-t border-border px-5 py-16 md:px-10 md:py-24"
      >
        <ScrollReveal variant="rise" className="mb-12 max-w-2xl space-y-2.5">
          <h2
            id="workflow-heading"
            className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
          >
            Built for how you actually ship.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            Move from idea to production motion in three quiet steps.
          </p>
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item, i) => (
            <ScrollReveal key={item.step} variant="rise" delayMs={i * 65}>
              <div className="space-y-3 border-t border-border-strong pt-5">
                <span className="font-mono text-xs text-signal tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl font-normal text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Three Core Studios — clean linked cards, no redundant buttons */}
      <section
        aria-labelledby="surfaces-heading"
        className="mx-auto max-w-[1160px] border-t border-border px-5 py-16 md:px-10 md:py-24"
      >
        <ScrollReveal
          variant="rise"
          className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end"
        >
          <h2
            id="surfaces-heading"
            className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
          >
            One toolkit, three studios.
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Components, full-bleed shaders, and procedural backgrounds share one
            calm darkroom system.
          </p>
        </ScrollReveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          <Link
            href="/components"
            className="group flex flex-col justify-between gap-8 bg-surface p-8 transition-colors duration-200 hover:bg-surface-elevated"
          >
            <div className="space-y-3">
              <Layers className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-normal text-foreground">
                Docs Workbench
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Inspect all {componentCount.toLocaleString()} components inside an
                independently scrolling sidebar with live props and syntax-highlighted TSX/CSS.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors group-hover:text-signal">
              <span>Explore Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/components?view=grid&category=shader-bgs"
            className="group flex flex-col justify-between gap-8 bg-surface p-8 transition-colors duration-200 hover:bg-surface-elevated"
          >
            <div className="space-y-3">
              <Palette className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-normal text-foreground">
                Full-Bleed Shaders
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Preview atmospheric beams, liquid metal, heatmaps, dots, and aurora
                surfaces edge-to-edge in both light and dark modes.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors group-hover:text-signal">
              <span>Browse Shaders</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/studio"
            className="group flex flex-col justify-between gap-8 bg-surface p-8 transition-colors duration-200 hover:bg-surface-elevated"
          >
            <div className="space-y-3">
              <Sparkles className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-normal text-foreground">
                BG Studio
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Generate deterministic backgrounds across {engineCount} Canvas 2D
                engines &amp; {presetCount} curated presets. Export PNGs or copy
                standalone React, JS, HTML, or JSON.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors group-hover:text-signal">
              <span>Launch BG Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

export function LandingFaqSection({
  componentCount,
}: {
  componentCount: number;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = [
    {
      q: "Are there repeated color clones inflating the component count?",
      a: `No. Every single one of the ${componentCount.toLocaleString()} components (including 372 hand-drawn SVG doodles, 66 full-bleed background/shader surfaces, and 1,333 lazy-loaded components across 46 packs) has its own distinct structure, artwork, or interaction.`,
    },
    {
      q: "Do I need to install a Vexel UI npm package?",
      a: "No package install is required. Copy the TSX and CSS block from any component page directly into your React or Next.js project.",
    },
    {
      q: "How does Vexel UI keep animations smooth on slower devices?",
      a: "Components animate composite-only properties (transform, opacity, clip-path, and SVG stroke-dashoffset), avoid transition: all, pause off-screen loops via IntersectionObserver, and honor prefers-reduced-motion automatically.",
    },
    {
      q: "Can I use copied snippets and exported backgrounds commercially?",
      a: "Yes. Snippets and procedural PNG/JSON/code exports may be used and modified freely across personal, client, and commercial projects. See the License page for details.",
    },
  ] as const;

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-[820px] border-t border-border px-5 py-16 md:px-10 md:py-24"
    >
      <ScrollReveal variant="rise" className="mb-10 text-center">
        <h2
          id="faq-heading"
          className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
        >
          Common questions.
        </h2>
      </ScrollReveal>

      <div className="divide-y divide-border border-y border-border">
        {faqs.map((item, idx) => {
          const open = openIdx === idx;
          const btnId = `faq-btn-${idx}`;
          const panelId = `faq-panel-${idx}`;
          return (
            <div key={item.q}>
              <button
                id={btnId}
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground transition-colors hover:text-signal md:text-[15px]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)]",
                    open && "rotate-180 text-signal",
                  )}
                  aria-hidden="true"
                />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                style={{
                  display: "grid",
                  gridTemplateRows: open ? "1fr" : "0fr",
                  transition: "grid-template-rows 240ms cubic-bezier(0.23,1,0.32,1), opacity 200ms ease",
                  opacity: open ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[66ch] pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
