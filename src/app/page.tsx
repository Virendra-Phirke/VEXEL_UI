import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgressRail } from "@/components/scroll-progress-rail";
import { ScrollReveal } from "@/components/scroll-reveal";
import { LandingHero } from "@/features/studio/landing-hero";
import { LandingMarqueeBand } from "@/features/library/landing-marquee-band";
import { LandingWorkbenchPreview } from "@/features/library/landing-workbench-preview";
import {
  LandingFaqSection,
  LandingMetricsStrip,
  LandingWorkflowAndSurfaces,
} from "@/features/library/landing-sections";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { ALGORITHM_LIST } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";

export default function HomePage() {
  const componentCount = ALL_COMPONENT_META.length;
  const categoryCount = LIBRARY_CATEGORIES.length;
  const engineCount = ALGORITHM_LIST.length;
  const presetCount = STUDIO_PRESETS.length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader variant="overlay" />
      <ScrollProgressRail />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <LandingHero componentCount={componentCount} />

        <LandingMarqueeBand />

        <LandingMetricsStrip
          componentCount={componentCount}
          categoryCount={categoryCount}
        />

        <LandingWorkbenchPreview />

        <LandingWorkflowAndSurfaces
          componentCount={componentCount}
          engineCount={engineCount}
          presetCount={presetCount}
        />

        <LandingFaqSection componentCount={componentCount} />

        {/* Serene closing call to action — single essential button */}
        <section
          aria-labelledby="cta-heading"
          className="mx-auto max-w-3xl border-t border-border px-5 pt-20 pb-28 text-center md:px-10 md:pt-28 md:pb-36"
        >
          <ScrollReveal variant="settle" className="space-y-6">
            <h2
              id="cta-heading"
              className="font-serif text-[clamp(2.6rem,6vw,4.8rem)] font-normal leading-[0.98] tracking-[-0.028em] text-foreground [text-wrap:balance]"
            >
              {componentCount.toLocaleString()} components. Zero bloat.
            </h2>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Inspect live previews, tune every token, and copy clean TSX &amp; CSS directly into your codebase.
            </p>
            <div className="pt-2">
              <Link
                href="/components"
                className="group flux-press inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-stage shadow-[0_14px_44px_rgba(0,0,0,0.35)] transition-[background-color,transform] duration-200 ease-[var(--ease-out)] hover:bg-signal"
              >
                <span>Browse Components</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
