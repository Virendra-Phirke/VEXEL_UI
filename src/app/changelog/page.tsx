import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history and milestones for Vexel UI and its generative Canvas 2D studio.",
};

const SECTIONS = [
  { id: "v2-rebrand", heading: "Vexel UI Rebrand & Legal Suite" },
  { id: "v2-browser", heading: "Docs Workbench & +500 Components" },
  { id: "v1-core", heading: "Core Library & Theme Studio" },
  { id: "v0-foundation", heading: "Canvas 2D Engine & Foundation" },
] as const;

export default function ChangelogPage() {
  return (
    <LegalPageShell
      category="Updates"
      title="Changelog"
      summary="Track notable additions, refinements, and architectural milestones across Vexel UI."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="v2-rebrand">
        <h2>Vexel UI Rebrand &amp; Legal Suite</h2>
        <p>
          Rebranded the component library and creative studio from FLUX to{" "}
          <strong>Vexel UI</strong> across headers, metadata, code exports, and
          component previews (while keeping localStorage keys stable to preserve
          saved themes and drafts).
        </p>
        <ul>
          <li>Added shared responsive editorial footer across public pages.</li>
          <li>
            Added Privacy Policy, Terms of Service, Cookie Policy, License &amp;
            Credits, Security Policy, Documentation, and About pages.
          </li>
          <li>
            Added custom 404, Error Boundary, loading view,{" "}
            <code>sitemap.xml</code>, and <code>robots.txt</code>.
          </li>
        </ul>
      </section>

      <section id="v2-browser">
        <h2>Docs Workbench &amp; +500 Components</h2>
        <ul>
          <li>
            Redesigned <code>/components</code> and{" "}
            <code>/components/[slug]</code> with a fixed left category rail,
            centered darkroom preview stage, replay/config/fullscreen controls,
            XSS-safe syntax highlighter, copy page dropdown, and props tables.
          </li>
          <li>
            Added <strong>500 structurally distinct components</strong> across
            12 new categories (<code>sliders</code>, <code>pickers</code>,{" "}
            <code>charts</code>, <code>tables</code>, <code>code</code>,{" "}
            <code>media-players</code>, <code>commerce</code>,{" "}
            <code>editors</code>, <code>dashboards</code>,{" "}
            <code>onboarding</code>, <code>motion-fx</code>,{" "}
            <code>layout-shells</code>), reaching <strong>656 total</strong>.
          </li>
        </ul>
      </section>

      <section id="v1-core">
        <h2>Core Library &amp; Theme Studio</h2>
        <ul>
          <li>
            Built 156 bespoke components across 18 core categories with zero
            color clones.
          </li>
          <li>
            Added global Theme Studio drawer (8 dark/light presets, custom
            tokens, radius/speed scales, heading font switch, copyable CSS).
          </li>
          <li>
            Added shared <code>ViewportStage</code> off-screen keyframe pausing
            and AST guard tests against invalid <code>&lt;button&gt;</code>{" "}
            nesting.
          </li>
        </ul>
      </section>

      <section id="v0-foundation">
        <h2>Canvas 2D Engine &amp; Foundation</h2>
        <ul>
          <li>
            Built deterministic Canvas 2D Flow Field, Particle System, and Wave
            Generator algorithms with zero-allocation typed buffers.
          </li>
          <li>
            Added standalone React, Vanilla JS, and HTML Embed background code
            export, PNG/JSON export, and 9 curated background plates.
          </li>
          <li>
            Established Next.js App Router, strict TypeScript, Tailwind CSS v4,
            Drizzle/Neon schema, and Zod validation.
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
