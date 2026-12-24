import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Security Policy",
  description: "Security architecture, input validation, and responsible disclosure guidelines for Vexel UI.",
};

const SECTIONS = [
  { id: "controls", heading: "Core Security Controls" },
  { id: "rendering", heading: "Safe Code & Rendering" },
  { id: "headers", heading: "Browser & Secret Hygiene" },
  { id: "disclosure", heading: "Reporting a Vulnerability" },
] as const;

export default function SecurityPage() {
  return (
    <LegalPageShell
      category="Security"
      title="Security Policy"
      summary="Every external configuration, snippet, and future API boundary in Vexel UI is treated as untrusted and validated strictly."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="controls">
        <h2>Core Security Controls</h2>
        <ul>
          <li>
            <strong>No dynamic code execution:</strong> Vexel UI never uses{" "}
            <code>eval</code>, <code>new Function</code>, or untrusted SVG markup
            injection.
          </li>
          <li>
            <strong>XSS-safe syntax highlighting:</strong> The docs code panel
            renders tokens exclusively as escaped React <code>&lt;span&gt;</code>{" "}
            nodes without <code>dangerouslySetInnerHTML</code>.
          </li>
          <li>
            <strong>Strict schema validation:</strong> Artwork configurations
            and imports pass through bounded Zod discriminated unions before
            reaching the renderer.
          </li>
        </ul>
      </section>

      <section id="rendering">
        <h2>Safe Code &amp; Rendering</h2>
        <p>
          Canvas 2D algorithms enforce strict numeric caps on particle counts,
          canvas resolution, seed integers, and JSON import sizes (128 KB).
          Export filenames are sanitized to strip path separators, control
          characters, and reserved system names.
        </p>
      </section>

      <section id="headers">
        <h2>Browser &amp; Secret Hygiene</h2>
        <p>
          Server-only environment variables (<code>DATABASE_URL</code>,{" "}
          <code>APP_SESSION_SECRET</code>, <code>APP_ENCRYPTION_KEY</code>,{" "}
          <code>OPENAUTH_CLIENT_SECRET</code>) are never exposed to Client
          Components or <code>NEXT_PUBLIC_*</code> variables. Automated bundle
          scans run during verification to confirm zero client leakage.
        </p>
      </section>

      <section id="disclosure">
        <h2>Reporting a Vulnerability</h2>
        <p>
          If you discover a security issue in a hosted Vexel UI deployment or
          repository, please report it privately to the repository maintainer
          before public disclosure. Include reproduction steps, affected route
          or component slug, and potential impact. Do not test against other
          users&apos; data or perform denial-of-service scans.
        </p>
      </section>
    </LegalPageShell>
  );
}
