import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookies and browser localStorage keys used by Vexel UI.",
};

const SECTIONS = [
  { id: "summary", heading: "Summary" },
  { id: "storage-keys", heading: "Local Storage Inventory" },
  { id: "future-cookies", heading: "Future Authentication Cookies" },
  { id: "manage", heading: "Managing Storage" },
] as const;

export default function CookiesPage() {
  return (
    <LegalPageShell
      category="Legal"
      title="Cookie Policy"
      summary="Vexel UI uses zero advertising or analytics cookies. Only two client-side localStorage keys store your theme and artwork drafts."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="summary">
        <h2>Summary</h2>
        <p>
          Because account login is currently disabled, Vexel UI does not set
          tracking, marketing, or third-party cookies in your browser.
        </p>
      </section>

      <section id="storage-keys">
        <h2>Local Storage Inventory</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                <th className="px-4 py-2.5 font-medium">Key</th>
                <th className="px-4 py-2.5 font-medium">Type</th>
                <th className="px-4 py-2.5 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono text-[11px]">
              <tr>
                <td className="px-4 py-3 text-signal">flux-ui:theme:v1</td>
                <td className="px-4 py-3 text-foreground">localStorage</td>
                <td className="px-4 py-3 font-sans text-muted-foreground">
                  Remembers your Theme Studio palette, mode, radius, speed, and font preset.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-signal">flux-studio:local-drafts:v1</td>
                <td className="px-4 py-3 text-foreground">localStorage</td>
                <td className="px-4 py-3 font-sans text-muted-foreground">
                  Stores saved Canvas 2D BG Studio compositions locally on your device.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Internal key prefixes remain stable so existing users do not lose saved
          themes or artwork drafts after the Vexel UI rebrand.
        </p>
      </section>

      <section id="future-cookies">
        <h2>Future Authentication Cookies</h2>
        <p>
          When optional OpenAuth sign-in is introduced in a later phase, Vexel
          UI will set only strictly necessary opaque session cookies flagged{" "}
          <code>HttpOnly</code>, <code>Secure</code> (in production), and{" "}
          <code>SameSite</code>. Tokens will never be stored in{" "}
          <code>localStorage</code> or JavaScript-readable cookies.
        </p>
      </section>

      <section id="manage">
        <h2>Managing Storage</h2>
        <p>
          You can clear these values at any time via your browser&apos;s site
          storage settings or developer tools. Clearing storage resets your
          Theme Studio tokens to defaults and removes locally saved BG drafts.
        </p>
      </section>
    </LegalPageShell>
  );
}
