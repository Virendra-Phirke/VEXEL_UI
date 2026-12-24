import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgressRail } from "@/components/scroll-progress-rail";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CanvasPreview } from "@/components/canvas-preview";
import { LandingHero } from "@/features/studio/landing-hero";
import { LandingMarqueeBand } from "@/features/library/landing-marquee-band";
import { LandingWorkbenchPreview } from "@/features/library/landing-workbench-preview";
import { LandingShowcase } from "@/features/library/landing-showcase";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";

const FEATURED_PLATES = STUDIO_PRESETS.slice(0, 3);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader variant="overlay" />
      <ScrollProgressRail />

      <main>
        <LandingHero />

        <LandingMarqueeBand />

        <LandingWorkbenchPreview />

        <LandingShowcase totalCount={ALL_COMPONENT_META.length} />

        {/* Live Generative Background Plates */}
        <section
          aria-labelledby="plates-heading"
          className="mx-auto max-w-[1440px] border-t border-border px-5 py-16 md:px-10 md:py-24"
        >
          <ScrollReveal variant="rise">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-2.5">
                <h2
                  id="plates-heading"
                  className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl"
                >
                  Procedural backgrounds included.
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Deterministic Canvas 2D compositions with zero external dependencies.
                  Copy ready-made React, Vanilla JS, or HTML background code.
                </p>
              </div>
              <Link
                href="/presets"
                className="flux-press inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                <span>All 9 BG presets</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {FEATURED_PLATES.map((preset, i) => (
              <ScrollReveal key={preset.id} variant="clip" delayMs={i * 75}>
                <Link
                  href={`/studio?preset=${preset.id}`}
                  className="group block focus-visible:rounded-lg"
                >
                  <div className="relative overflow-hidden rounded-xl border border-border bg-stage transition-colors duration-200 group-hover:border-border-strong">
                    <CanvasPreview
                      config={preset.config}
                      width={440}
                      height={330}
                      steps={preset.category === "waves" ? 20 : 60}
                      label={`${preset.name} — ${preset.description}`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-signal">
                        {preset.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {ALGORITHM_REGISTRY[preset.category].name} · {preset.mood}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                      {preset.config.palette.slice(0, 4).map((hex) => (
                        <span
                          key={hex}
                          className="h-2.5 w-2.5 rounded-full border border-white/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Closing Editorial Call to Action */}
        <section
          aria-labelledby="cta-heading"
          className="mx-auto max-w-[1440px] border-t border-border px-5 py-20 md:px-10 md:py-28"
        >
          <ScrollReveal variant="settle" className="mx-auto max-w-3xl text-center">
            <h2
              id="cta-heading"
              className="font-serif text-[clamp(2.4rem,5.8vw,4.5rem)] font-normal leading-[1.02] tracking-[-0.024em] text-foreground [text-wrap:balance]"
            >
              Build your next interface without bloat.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Open the docs workbench to inspect, tune, theme, and copy any of{" "}
              {ALL_COMPONENT_META.length} micro-interaction components in seconds.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/components"
                className="flux-press inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-stage transition-colors hover:bg-signal"
              >
                <span>Open Component Docs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/docs"
                className="flux-press inline-flex items-center rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated"
              >
                Read Quickstart
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
