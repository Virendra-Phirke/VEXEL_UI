import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of Vexel UI components, previews, and generative background studio.",
};

const SECTIONS = [
  { id: "acceptance", heading: "Acceptance of Terms" },
  { id: "permitted-use", heading: "Permitted Use" },
  { id: "exports", heading: "Generated Code & Artwork" },
  { id: "prohibited", heading: "Acceptable Conduct" },
  { id: "warranty", heading: "Disclaimer of Warranties" },
  { id: "liability", heading: "Limitation of Liability" },
] as const;

export default function TermsPage() {
  return (
    <LegalPageShell
      category="Legal"
      title="Terms of Service"
      summary="Plain-language terms describing how you may browse, copy, configure, and use Vexel UI resources in personal and commercial projects."
      updatedAt="December 2026"
      sections={SECTIONS}
    >
      <section id="acceptance">
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using Vexel UI, you agree to these Terms of Service.
          If you do not agree, please discontinue use of the site.
        </p>
      </section>

      <section id="permitted-use">
        <h2>Permitted Use</h2>
        <p>
          You may browse components, adjust live parameters, inspect generated
          source snippets, and export procedural PNG or JSON files for personal,
          educational, client, and commercial projects.
        </p>
      </section>

      <section id="exports">
        <h2>Generated Code &amp; Artwork</h2>
        <p>
          Snippets copied from the component browser or BG Studio are provided
          under the terms detailed on the{" "}
          <Link href="/license" className="text-foreground underline underline-offset-4">
            License page
          </Link>
          . You remain responsible for reviewing accessibility, security, and
          browser compatibility before shipping code to production.
        </p>
      </section>

      <section id="prohibited">
        <h2>Acceptable Conduct</h2>
        <ul>
          <li>Do not disrupt, probe, or overload site endpoints or services.</li>
          <li>
            Do not scrape or redistribute Vexel UI as a competing component
            catalog under the same branding.
          </li>
          <li>
            Do not import untrusted or malicious JSON payloads designed to
            exploit client devices.
          </li>
        </ul>
      </section>

      <section id="warranty">
        <h2>Disclaimer of Warranties</h2>
        <p>
          Vexel UI and its generated snippets are provided &ldquo;as is&rdquo;
          without warranty of any kind, express or implied, including fitness
          for a particular purpose or uninterrupted availability.
        </p>
      </section>

      <section id="liability">
        <h2>Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, Vexel UI and its contributors
          are not liable for any indirect, incidental, special, or consequential
          damages arising from the use of this site or its exported code.
        </p>
      </section>
    </LegalPageShell>
  );
}
