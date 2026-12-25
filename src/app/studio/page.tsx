import { Suspense } from "react";
import type { Metadata } from "next";
import { StudioWorkspace } from "@/features/studio/studio-workspace";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Real-time generative art editor with 15 Canvas 2D engines, Finish FX controls, PNG/JSON export, and copy-ready code.",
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
