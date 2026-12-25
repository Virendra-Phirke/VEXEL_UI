import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ComponentsBrowserShell } from "@/features/library/components-browser-shell";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";

export const metadata: Metadata = {
  title: "Components",
  description: `Browse ${ALL_COMPONENT_META.length} GPU-composited animated micro-interaction UI components with live docs preview, configuration, and copy-ready TSX/CSS.`,
};

export default function ComponentsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:h-screen lg:overflow-hidden">
      <SiteHeader variant="solid" fluid />
      <Suspense
        fallback={
          <div className="p-10 font-mono text-xs text-muted-foreground uppercase">
            Loading component studio…
          </div>
        }
      >
        <ComponentsBrowserShell footer={<SiteFooter />} />
      </Suspense>
    </div>
  );
}
