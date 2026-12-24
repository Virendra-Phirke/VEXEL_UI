import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PresetsGallery } from "@/features/presets/presets-gallery";

export const metadata: Metadata = {
  title: "BG Presets",
  description:
    "Curated starting compositions for Flow Field, Particle System, and Wave Generator backgrounds.",
};

export default function PresetsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader variant="solid" />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1440px] px-5 py-12 focus:outline-none md:px-10 md:py-16"
      >
        <header className="mb-10 max-w-2xl space-y-3">
          <h1 className="font-serif text-5xl font-normal tracking-[-0.02em] text-foreground md:text-6xl">
            Background plates.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Deterministic Canvas 2D starting compositions rendered lazily as you
            scroll. Open any plate in the BG Studio to tune parameters, export
            PNGs, or copy standalone background code.
          </p>
        </header>

        <PresetsGallery />
      </main>

      <SiteFooter />
    </div>
  );
}
