import Link from "next/link";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { LIBRARY_CATEGORIES } from "@/library/categories";

const FOOTER_GROUPS = [
  {
    heading: "Product",
    links: [
      { label: "Components", href: "/components" },
      { label: "Grid Catalog", href: "/components?view=grid" },
      { label: "BG Studio", href: "/studio" },
      { label: "BG Presets", href: "/presets" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Changelog", href: "/changelog" },
      { label: "About Vexel", href: "/about" },
      { label: "License", href: "/license" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Security", href: "/security" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-baseline gap-2.5 text-foreground">
              <span className="font-serif text-2xl tracking-[-0.02em]">Vexel</span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                UI
              </span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              {ALL_COMPONENT_META.length} distinct GPU-composited micro-interaction
              components across {LIBRARY_CATEGORIES.length} categories, paired with
              a deterministic Canvas 2D background studio.
            </p>
            <p className="font-mono text-[10px] text-muted-foreground/80">
              Reduced-motion ready · Zero-dependency exports
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-3">
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                {group.heading}
              </h2>
              <ul className="space-y-2 text-xs">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Vexel UI. Built for fast, accessible web interfaces.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/cookies" className="hover:text-foreground">Cookies</Link>
            <Link href="/security" className="hover:text-foreground">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
