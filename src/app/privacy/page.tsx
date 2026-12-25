import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vexel UI handles local browser storage, privacy, and future account data.",
};

const SECTIONS = [
  { id: "overview", heading: "Overview" },
  { id: "local-storage", heading: "What Stays in Your Browser" },
  { id: "no-tracking", heading: "Analytics & Third Parties" },
  { id: "future-accounts", heading: "Planned Account Features" },
  { id: "choices", heading: "Your Choices & Controls" },
  { id: "changes", heading: "Policy Updates" },
] as const;

export default function PrivacyPage() {
  return (
    <LegalPageShell
      category="Legal"
      title="Privacy Policy"
      summary="Vexel UI is built local-first. We minimize data collection and do not sell personal information or run third-party advertising trackers."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="overview">
        <h2>Overview</h2>
        <p>
          In its current release, Vexel UI operates primarily in your browser.
          You can browse all 1,440 UI components, shaders, product suites, portfolio blocks, and doodles, configure live previews, customize
          themes, use the Canvas 2D BG Studio, and export TSX, CSS, PNG, or JSON
          files without creating an account or signing in.
        </p>
      </section>

      <section id="local-storage">
        <h2>What Stays in Your Browser</h2>
        <p>
          To preserve your preferences between visits, Vexel UI saves small
          configuration objects exclusively inside your browser&apos;s{" "}
          <code>localStorage</code>:
        </p>
        <ul>
          <li>
            <strong>Theme preferences</strong> (selected preset, custom colors,
            radius scale, motion speed, and heading font).
          </li>
          <li>
            <strong>BG Studio local drafts</strong> (generative artwork
            configurations you explicitly save in the studio).
          </li>
        </ul>
        <p>
          This data never leaves your device unless you manually copy or export
          a snippet or JSON file. See the{" "}
          <Link href="/cookies" className="text-foreground underline underline-offset-4">
            Cookie Policy
          </Link>{" "}
          for exact storage keys.
        </p>
      </section>

      <section id="no-tracking">
        <h2>Analytics &amp; Third Parties</h2>
        <p>
          Vexel UI does not load advertising networks, cross-site tracking
          pixels, or behavioral profiling scripts. Basic server request logs
          (standard HTTP status, route path, and timestamp) may be produced by
          your hosting platform for reliability and abuse prevention.
        </p>
      </section>

      <section id="future-accounts">
        <h2>Planned Account Features</h2>
        <p>
          Optional user accounts and cloud project syncing (powered by OpenAuth
          and Neon PostgreSQL) are planned for a future phase and are currently
          disabled. If enabled, this policy will be updated before launch to
          detail stored account fields, encryption, retention, and deletion
          workflows.
        </p>
      </section>

      <section id="choices">
        <h2>Your Choices &amp; Controls</h2>
        <p>
          You can reset your theme at any time from the Theme Studio drawer,
          remove local drafts from inside the BG Studio, or clear site data in
          your browser settings to erase everything Vexel UI has stored locally.
        </p>
      </section>

      <section id="changes">
        <h2>Policy Updates</h2>
        <p>
          Material changes to this policy will be reflected by updating the date
          above and logging the revision in the{" "}
          <Link href="/changelog" className="text-foreground underline underline-offset-4">
            Changelog
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
