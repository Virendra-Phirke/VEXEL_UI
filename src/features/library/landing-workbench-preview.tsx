"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, RotateCcw } from "lucide-react";
import { getComponentBySlug } from "@/library/registry";
import { generateComponentSnippet } from "@/library/codegen";
import { CodeHighlighter } from "@/features/library/code-highlighter";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const PICKS = [
  { slug: "magnetic-button", note: "Pointer-tracked magnetic pull via refs." },
  { slug: "radial-knob-dial", note: "Rotary SVG arc with stepped detent ticks." },
  { slug: "clip-path-tabs", note: "Crisp inset clip-path color inversion." },
  { slug: "chart-radar-polygon", note: "Interactive 5-axis SVG polygon morph." },
] as const;

const ACCENTS = ["#8fa2ff", "#34d399", "#e0ad52", "#f06464", "#f2f0ec"] as const;

export function LandingWorkbenchPreview() {
  const [selectedSlug, setSelectedSlug] = useState<string>(PICKS[0].slug);
  const [accent, setAccent] = useState<string>(ACCENTS[0]);
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const item = getComponentBySlug(selectedSlug);
  if (!item) return null;

  const liveConfig = { ...item.defaults, accent };
  const snippet = generateComponentSnippet(item, liveConfig);
  const Preview = item.preview;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(snippet.tsx);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="workbench-heading"
      className="mx-auto max-w-[1440px] border-t border-border px-5 py-16 md:px-10 md:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <ScrollReveal variant="rise" className="space-y-6">
          <div className="space-y-3">
            <h2
              id="workbench-heading"
              className="font-serif text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground md:text-5xl"
            >
              Configure once.
              <br />
              Copy clean TSX.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              No duplicate color-clone cards. Every component ships as one real
              primitive you tune live in the docs workbench — then export as
              zero-dependency React TSX and CSS tokens.
            </p>
          </div>

          {/* Interactive component selector */}
          <div className="divide-y divide-border border-y border-border">
            {PICKS.map((pick) => {
              const def = getComponentBySlug(pick.slug);
              if (!def) return null;
              const active = pick.slug === selectedSlug;
              return (
                <button
                  key={pick.slug}
                  type="button"
                  onClick={() => {
                    setSelectedSlug(pick.slug);
                    setReplayKey((k) => k + 1);
                  }}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          active ? "bg-signal" : "bg-border-strong",
                        )}
                      />
                      <span>{def.name}</span>
                    </div>
                    <p className="mt-0.5 pl-3.5 text-xs text-muted-foreground">
                      {pick.note}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase">
                    {def.trigger}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Accent palette row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Accent
              </span>
              {ACCENTS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Set preview accent to ${hex}`}
                  onClick={() => setAccent(hex)}
                  style={{ backgroundColor: hex }}
                  className={cn(
                    "h-5 w-5 rounded-full transition-transform hover:scale-110",
                    accent === hex ? "scale-110 ring-2 ring-white/75 ring-offset-2 ring-offset-background" : "",
                  )}
                />
              ))}
            </div>

            <Link
              href={`/components/${item.slug}`}
              className="flux-press inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-signal"
            >
              <span>Open in Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Right live stacked preview + code frame */}
        <ScrollReveal variant="clip" delayMs={80}>
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#0a0b0f]">
            <div className="fx-dot-mat relative flex min-h-[260px] items-center justify-center bg-[#06070a] p-8">
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                aria-label="Replay component preview"
                className="flux-press absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-black/55 text-foreground/80 hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <div style={{ transform: "scale(1.22)" }}>
                <Preview key={`${selectedSlug}-${replayKey}`} config={liveConfig} />
              </div>
            </div>

            <div className="border-t border-border bg-[#0c0d11]">
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-2 font-mono text-[11px] text-muted-foreground">
                <span className="text-foreground">{snippet.filename}</span>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] uppercase hover:bg-surface-elevated hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-success" aria-hidden="true" />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy TSX</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="flux-scroll max-h-56 overflow-auto px-4 py-3.5">
                <CodeHighlighter
                  code={snippet.tsx.split("\n").slice(0, 18).join("\n")}
                  language="tsx"
                  showLineNumbers
                />
              </pre>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
