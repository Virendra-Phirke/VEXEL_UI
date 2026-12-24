"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center text-foreground">
      <p className="font-mono text-xs tracking-[0.2em] text-danger uppercase">
        Unexpected Error
      </p>
      <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-5xl">
        Something went wrong.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        An unexpected error interrupted this view. You can retry rendering the
        page or return to the Vexel UI home screen.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="flux-press inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-stage hover:bg-signal"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="flux-press rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-elevated"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
