import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal-page-shell";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { LIBRARY_CATEGORIES } from "@/library/categories";

export const metadata: Metadata = {
  title: "About",
  description: "Design philosophy and engineering principles behind Vexel UI.",
};

const SECTIONS = [
  { id: "mission", heading: "Why Vexel UI Exists" },
  { id: "principles", heading: "Engineering Principles" },
  { id: "architecture", heading: "Local-First Today, Cloud Later" },
] as const;

export default function AboutPage() {
  return (
    <LegalPageShell
      category="About"
      title="About Vexel UI"
      summary="An intentional darkroom UI library and generative art instrument focused on real structure, zero bloat, and smooth composite-only motion."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="mission">
        <h2>Why Vexel UI Exists</h2>
        <p>
          Too many component catalogs inflate counts with duplicate color swaps.
          Vexel UI ships <strong>{ALL_COMPONENT_META.length} structurally distinct components</strong>{" "}
          across <strong>{LIBRARY_CATEGORIES.length} categories</strong> — colors,
          timing, easing, and radius belong in the live configurator and Theme
          Studio, not as separate cloned entries.
        </p>
      </section>

      <section id="principles">
        <h2>Engineering Principles</h2>
        <ul>
          <li>
            <strong>Composite-only motion:</strong> Built around{" "}
            <code>transform</code>, <code>opacity</code>, and{" "}
            <code>clip-path</code> with strict zero-<code>transition: all</code>{" "}
            discipline.
          </li>
          <li>
            <strong>Accessibility by default:</strong> Keyboard navigation,
            semantic HTML (enforced via AST tests), and automatic{" "}
            <code>prefers-reduced-motion</code> fallbacks.
          </li>
          <li>
            <strong>Zero-bloat snippets:</strong> Export clean TSX + CSS tokens
            and standalone Canvas 2D backgrounds with zero external CDN runtime
            dependencies.
          </li>
        </ul>
      </section>

      <section id="architecture">
        <h2>Local-First Today, Cloud Later</h2>
        <p>
          Today, everything works immediately in the browser with no account
          wall. Ready-to-wire foundations for Neon PostgreSQL, Drizzle ORM, and
          OpenAuth are already documented for when collaborative project saving
          and publishing launch. Start exploring in{" "}
          <Link href="/components" className="text-foreground underline underline-offset-4">
            Components
          </Link>{" "}
          or{" "}
          <Link href="/studio" className="text-foreground underline underline-offset-4">
            BG Studio
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
