import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="solid" />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-24 text-center focus:outline-none"
      >
        <p className="font-mono text-xs tracking-[0.22em] text-signal uppercase">
          404 · Not Found
        </p>
        <h1 className="mt-4 font-serif text-5xl font-normal tracking-[-0.02em] text-foreground md:text-6xl">
          Plate not found.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          The page or component slug you requested does not exist or may have
          moved. Jump back to the catalog or open the studio.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/components"
            className="flux-press inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-stage hover:bg-signal"
          >
            Browse Components
          </Link>
          <Link
            href="/"
            className="flux-press inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-elevated"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
