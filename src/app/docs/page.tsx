import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal-page-shell";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { ALGORITHM_LIST } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";
import { THEME_PRESETS } from "@/stores/theme-store";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Quickstart guide for integrating Vexel UI components, CSS tokens, Theme Studio, and BG Studio.",
};

const SECTIONS = [
  { id: "quickstart", heading: "Quickstart" },
  { id: "browser-modes", heading: "Docs vs Grid View" },
  { id: "theme-tokens", heading: "Theme Studio & Tokens" },
  { id: "motion", heading: "Performance & Reduced Motion" },
  { id: "shortcuts", heading: "Keyboard Shortcuts" },
  { id: "bg-studio", heading: "Canvas 2D BG Studio" },
] as const;

export default function DocsPage() {
  return (
    <LegalPageShell
      category="Guide"
      title="Documentation"
      summary={`Everything you need to browse, configure, theme, and copy Vexel UI's ${ALL_COMPONENT_META.length} components across ${LIBRARY_CATEGORIES.length} categories.`}
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="quickstart">
        <h2>Quickstart</h2>
        <p>
          Vexel UI requires zero runtime package installs for copied snippets.
          Open any component inside{" "}
          <Link href="/components" className="text-foreground underline underline-offset-4">
            Components
          </Link>
          , adjust parameters inside the live configurator, and copy both the
          React TSX snippet and companion CSS token block directly into your
          project.
        </p>
      </section>

      <section id="browser-modes">
        <h2>Docs vs Grid View</h2>
        <ul>
          <li>
            <strong>React Docs mode</strong> (default on{" "}
            <code>/components</code>): Persistent left navigation rail, centered
            darkroom preview stage, replay/fullscreen/config icons, syntax
            highlighted code panel, and props table.
          </li>
          <li>
            <strong>Grid mode</strong> (<code>/components?view=grid</code>):
            Searchable paginated grid showing live miniature specimens across
            all {LIBRARY_CATEGORIES.length} categories. Off-screen cards pause
            animations automatically.
          </li>
        </ul>
      </section>

      <section id="theme-tokens">
        <h2>Theme Studio &amp; Tokens</h2>
        <p>
          Click <strong>Theme</strong> in the top header on any page to switch
          between {THEME_PRESETS.length} dark and light presets, tune signal accent/surface colors,
          adjust global corner radius, scale animation speed (including{" "}
          <code>0×</code> instant pause), switch heading fonts, and copy the
          live <code>:root</code> CSS token sheet.
        </p>
      </section>

      <section id="motion">
        <h2>Performance &amp; Reduced Motion</h2>
        <p>
          Components animate composite-only properties (
          <code>transform</code>, <code>opacity</code>, <code>clip-path</code>,
          and SVG <code>stroke-dashoffset</code>). All runtime CSS avoids{" "}
          <code>transition: all</code> and honors{" "}
          <code>prefers-reduced-motion: reduce</code> automatically.
        </p>
      </section>

      <section id="shortcuts">
        <h2>Keyboard Shortcuts</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                <th className="px-4 py-2.5 font-medium">Key</th>
                <th className="px-4 py-2.5 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground">/</td>
                <td className="px-4 py-2.5">Focus component search bar</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground">← / →</td>
                <td className="px-4 py-2.5">Navigate to previous or next component in Docs view</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground">Esc</td>
                <td className="px-4 py-2.5">Exit fullscreen preview or close active drawers/menus</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="bg-studio">
        <h2>Canvas 2D BG Studio</h2>
        <p>
          Visit{" "}
          <Link href="/studio" className="text-foreground underline underline-offset-4">
            BG Studio
          </Link>{" "}
          to compose deterministic backgrounds across{" "}
          <strong>{ALGORITHM_LIST.length} generative Canvas 2D engines</strong>{" "}
          and <strong>{STUDIO_PRESETS.length} curated presets</strong>, tune
          12 Finish FX controls, export high-resolution PNGs, save local drafts,
          and copy standalone React, Vanilla JS, HTML Embed, or JSON code.
        </p>
      </section>
    </LegalPageShell>
  );
}
