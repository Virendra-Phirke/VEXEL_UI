import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VexelLoader } from "@/components/vexel-loader";
import { ComponentsBrowserShell } from "@/features/library/components-browser-shell";
import {
  CORE_COMPONENT_META,
  EXTENDED_COMPONENT_META,
  getComponentMetaBySlug,
} from "@/library/catalog-meta";

export const dynamicParams = true;

export function generateStaticParams() {
  return [...CORE_COMPONENT_META, ...EXTENDED_COMPONENT_META].map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getComponentMetaBySlug(slug);
  if (!item) return { title: "Not Found" };
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getComponentMetaBySlug(slug);
  if (!item) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:h-screen lg:overflow-hidden">
      <SiteHeader variant="solid" fluid />
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center p-12">
            <VexelLoader compact label="Loading component docs" />
          </div>
        }
      >
        <ComponentsBrowserShell activeSlug={slug} footer={<SiteFooter />} />
      </Suspense>
    </div>
  );
}
