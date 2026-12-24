import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "License",
  description: "Usage license for Vexel UI snippets, exported backgrounds, and open-source stack attribution.",
};

const SECTIONS = [
  { id: "snippets", heading: "UI Snippets & Background Exports" },
  { id: "attribution", heading: "Attribution" },
  { id: "open-source", heading: "Open-Source Dependencies" },
] as const;

const DEPS = [
  ["Next.js", "MIT", "App Router framework"],
  ["React", "MIT", "UI rendering library"],
  ["Tailwind CSS", "MIT", "Utility-first styling"],
  ["Lucide React", "ISC", "Crisp vector iconography"],
  ["Zustand", "MIT", "Lightweight client state"],
  ["Zod", "MIT", "Runtime schema validation"],
  ["Drizzle ORM", "Apache-2.0", "Type-safe SQL layer"],
] as const;

export default function LicensePage() {
  return (
    <LegalPageShell
      category="Legal"
      title="License &amp; Credits"
      summary="Copy and adapt exported Vexel UI TSX, CSS, and Canvas 2D background snippets freely across personal and commercial applications."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="snippets">
        <h2>UI Snippets &amp; Background Exports</h2>
        <p>
          Code snippets copied from the Vexel UI component browser or generated
          by the Canvas 2D BG Studio are free to use, modify, and embed in both
          personal and commercial projects without royalty fees.
        </p>
        <p>
          PNG artwork generated locally from your own seeds and parameter
          combinations may be used directly in your products, websites, and
          presentations.
        </p>
      </section>

      <section id="attribution">
        <h2>Attribution</h2>
        <p>
          Attribution is appreciated but not required for exported snippets or
          rendered background plates. Please do not republish the full Vexel UI
          catalog site under the Vexel name or mark.
        </p>
      </section>

      <section id="open-source">
        <h2>Open-Source Dependencies</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                <th className="px-4 py-2.5 font-medium">Package</th>
                <th className="px-4 py-2.5 font-medium">License</th>
                <th className="px-4 py-2.5 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {DEPS.map(([pkg, lic, role]) => (
                <tr key={pkg}>
                  <td className="px-4 py-2.5 font-mono text-foreground">{pkg}</td>
                  <td className="px-4 py-2.5 font-mono text-success">{lic}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </LegalPageShell>
  );
}
