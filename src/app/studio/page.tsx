import { Suspense } from "react";
import type { Metadata } from "next";
import { StudioWorkspace } from "@/features/studio/studio-workspace";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Real-time generative art editor for Flow Field, Particle System, and Wave Generator compositions.",
};

function StudioLoadingFallback() {
  return (
    <div className="flex h-[100svh] w-full items-center justify-center bg-background font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
      Initializing studio…
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense fallback={<StudioLoadingFallback />}>
      <StudioWorkspace />
    </Suspense>
  );
}
