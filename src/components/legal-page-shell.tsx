import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export interface LegalSection {
  id: string;
  heading: string;
}

interface LegalPageShellProps {
  category: string;
  title: string;
  summary: string;
  updatedAt: string;
  sections: readonly LegalSection[];
  children: React.ReactNode;
}

export function LegalPageShell({
  category,
  title,
  summary,
  updatedAt,
  sections,
  children,
}: LegalPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="solid" />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-12 focus:outline-none md:px-10 md:py-16"
      >
        <header className="mb-10 border-b border-border pb-8">
          <Link
            href="/"
            className="inline-flex min-h-8 items-center gap-1.5 py-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Vexel UI</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase">
            <span className="text-signal">{category}</span>
            <span className="text-border-strong">·</span>
            <span className="text-muted-foreground">Updated {updatedAt}</span>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {summary}
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24 space-y-2">
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                On this page
              </p>
              <ul className="space-y-1.5 border-l border-border pl-3 text-xs">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-0.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_section]:scroll-mt-24 [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:space-y-1.5">
            {children}
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
