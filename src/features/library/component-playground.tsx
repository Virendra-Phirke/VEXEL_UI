"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy, Download, RotateCcw } from "lucide-react";
import { EASING_CSS, type ConfigValues, type EasingId } from "@/library/types";
import { ALL_LIBRARY_COMPONENTS, getComponentBySlug } from "@/library/registry";
import { generateComponentSnippet } from "@/library/codegen";
import { ViewportStage } from "@/components/viewport-stage";
import { cn } from "@/lib/utils";

const SWATCHES = ["#8fa2ff", "#f2f0ec", "#52c48c", "#e3b261", "#f06464", "#c4a7ff"];

type StageSurface = "obsidian" | "surface" | "dots" | "paper";

const STAGE_SURFACES: readonly { id: StageSurface; label: string; className: string }[] = [
  { id: "obsidian", label: "Obsidian", className: "bg-stage" },
  { id: "dots", label: "Dot Mat", className: "fx-dot-mat bg-stage" },
  { id: "surface", label: "Slate", className: "bg-surface-elevated" },
  { id: "paper", label: "Paper", className: "bg-[#eeece6]" },
];

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

interface ComponentPlaygroundProps {
  slug: string;
}

export function ComponentPlayground({ slug }: ComponentPlaygroundProps) {
  const index = ALL_LIBRARY_COMPONENTS.findIndex((item) => item.slug === slug);
  const def = getComponentBySlug(slug);

  const [config, setConfig] = useState<ConfigValues>(() => ({ ...(def?.defaults ?? {}) }));
  const [surface, setSurface] = useState<StageSurface>("dots");
  const [tab, setTab] = useState<"tsx" | "css">("tsx");
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");

  const snippet = useMemo(
    () => (def ? generateComponentSnippet(def, config) : null),
    [def, config],
  );

  if (!def || !snippet) return null;

  const Preview = def.preview;
  const prev = ALL_LIBRARY_COMPONENTS[(index - 1 + ALL_LIBRARY_COMPONENTS.length) % ALL_LIBRARY_COMPONENTS.length]!;
  const next = ALL_LIBRARY_COMPONENTS[(index + 1) % ALL_LIBRARY_COMPONENTS.length]!;
  const related = ALL_LIBRARY_COMPONENTS.filter(
    (item) => item.category === def.category && item.slug !== def.slug,
  ).slice(0, 4);

  const code = tab === "tsx" ? snippet.tsx : snippet.css;
  const activeStage = STAGE_SURFACES.find((s) => s.id === surface) ?? STAGE_SURFACES[0]!;
  const easingCss = EASING_CSS[String(config.easing ?? "ease-out") as EasingId] ?? EASING_CSS["ease-out"];

  const handleCopy = async () => {
    const ok = await copyTextSafe(code);
    setCopyState(ok ? "ok" : "err");
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const handleDownload = () => {
    const ext = tab === "tsx" ? snippet.filename : `fx-${def.slug}.css`;
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ext;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-10">
      {/* Breadcrumb + header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <Link
            href={`/components?category=${def.category}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {def.category}</span>
          </Link>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl">
            {def.name}
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {def.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase">
          <span className="rounded-full border border-border-strong bg-surface px-3 py-1 text-muted-foreground">
            Trigger: {def.trigger}
          </span>
          <span className="rounded-full border border-signal/40 bg-signal/10 px-3 py-1 text-signal">
            {def.properties.join(" · ")}
          </span>
        </div>
      </div>

      {/* Stage + live configurator */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Interactive darkroom stage with backdrop switcher */}
          <div className="overflow-hidden rounded-xl border border-border-strong">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
              <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                Live Stage
              </span>
              <div
                role="group"
                aria-label="Preview stage backdrop"
                className="flex items-center gap-1"
              >
                {STAGE_SURFACES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={surface === s.id}
                    onClick={() => setSurface(s.id)}
                    className={cn(
                      "flux-press rounded px-2 py-0.5 font-mono text-[10px] uppercase transition-colors",
                      surface === s.id
                        ? "bg-foreground text-stage font-medium"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={cn(
                "relative flex min-h-[340px] items-center justify-center p-8 transition-colors duration-200",
                activeStage.className,
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l",
                  surface === "paper" ? "border-black/25" : "border-border-strong",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r",
                  surface === "paper" ? "border-black/25" : "border-border-strong",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l",
                  surface === "paper" ? "border-black/25" : "border-border-strong",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r",
                  surface === "paper" ? "border-black/25" : "border-border-strong",
                )}
              />
              <Preview config={config} />
            </div>
          </div>

          {/* Live token readout */}
          <div className="flex flex-wrap gap-2 font-mono text-[10px] text-muted-foreground">
            <span className="rounded border border-border bg-surface px-2.5 py-1 tabular-nums">
              --fx-dur: {String(config.duration ?? 220)}ms
            </span>
            <span className="rounded border border-border bg-surface px-2.5 py-1">
              --fx-accent: {String(config.accent ?? "#8fa2ff")}
            </span>
            <span className="rounded border border-border bg-surface px-2.5 py-1 tabular-nums">
              --fx-radius: {String(config.radius ?? 8)}px
            </span>
            <span className="truncate rounded border border-border bg-surface px-2.5 py-1">
              --fx-ease: {easingCss}
            </span>
          </div>

          {/* Code panel */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
              <div role="tablist" aria-label="Snippet language" className="flex gap-1">
                {(["tsx", "css"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={tab === mode}
                    onClick={() => {
                      setTab(mode);
                      setCopyState("idle");
                    }}
                    className={cn(
                      "flux-press rounded px-3 py-1 font-mono text-[11px] uppercase",
                      tab === mode
                        ? "bg-foreground text-stage font-medium"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {mode === "tsx" ? "React / TSX" : "CSS"}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flux-press inline-flex items-center gap-1.5 rounded border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[10px] text-foreground uppercase"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  aria-live="polite"
                  className="flux-press inline-flex items-center gap-1.5 rounded bg-foreground px-3 py-1 font-mono text-[10px] font-medium text-stage uppercase hover:bg-signal"
                >
                  {copyState === "ok" ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : copyState === "err" ? (
                    <span>Blocked</span>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {copyState === "err" && (
              <p role="alert" className="border-b border-danger/40 bg-danger/10 px-4 py-2 text-xs text-danger">
                Clipboard access was blocked by the browser. Use Download or select the snippet manually.
              </p>
            )}

            <pre className="flux-scroll max-h-80 overflow-auto bg-stage p-4 font-mono text-[11.5px] leading-relaxed text-foreground/90 select-all whitespace-pre">
              <code>{code}</code>
            </pre>
          </div>
        </div>

        {/* Sticky live configuration sidebar */}
        <aside
          aria-label="Component configuration"
          className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24 lg:self-start"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              Configure
            </h2>
            <button
              type="button"
              onClick={() => setConfig({ ...def.defaults })}
              className="flux-press inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground uppercase hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-5">
            {def.controls.map((field) => {
              const value = config[field.key] ?? def.defaults[field.key];
              const fieldId = `cfg-${field.key}`;

              if (field.type === "range") {
                const num = typeof value === "number" ? value : field.min ?? 0;
                return (
                  <div key={field.key} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label htmlFor={fieldId} className="text-xs font-medium text-foreground">
                        {field.label}
                      </label>
                      <output
                        htmlFor={fieldId}
                        className="font-mono text-[11px] text-muted-foreground tabular-nums"
                      >
                        {num}
                        {field.unit ?? ""}
                      </output>
                    </div>
                    <input
                      id={fieldId}
                      type="range"
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={num}
                      onChange={(e) =>
                        setConfig((prevCfg) => ({
                          ...prevCfg,
                          [field.key]: Number(e.target.value),
                        }))
                      }
                      className="flux-slider"
                    />
                  </div>
                );
              }

              if (field.type === "color") {
                const str = typeof value === "string" ? value : "#8fa2ff";
                return (
                  <div key={field.key} className="space-y-2">
                    <label htmlFor={fieldId} className="block text-xs font-medium text-foreground">
                      {field.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id={fieldId}
                        type="color"
                        value={str}
                        onChange={(e) =>
                          setConfig((prevCfg) => ({
                            ...prevCfg,
                            [field.key]: e.target.value,
                          }))
                        }
                        className="h-8 w-8 shrink-0 cursor-pointer rounded border border-border bg-transparent p-0"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {SWATCHES.map((sw) => (
                          <button
                            key={sw}
                            type="button"
                            aria-label={`Set ${field.label} to ${sw}`}
                            onClick={() =>
                              setConfig((prevCfg) => ({ ...prevCfg, [field.key]: sw }))
                            }
                            style={{ backgroundColor: sw }}
                            className={cn(
                              "h-5 w-5 rounded-full border transition-transform hover:scale-110",
                              str.toLowerCase() === sw
                                ? "scale-110 border-white"
                                : "border-white/15",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              if (field.type === "select" && field.options) {
                return (
                  <div key={field.key} className="space-y-1.5">
                    <label htmlFor={fieldId} className="block text-xs font-medium text-foreground">
                      {field.label}
                    </label>
                    <select
                      id={fieldId}
                      value={String(value)}
                      onChange={(e) =>
                        setConfig((prevCfg) => ({ ...prevCfg, [field.key]: e.target.value }))
                      }
                      className="h-9 w-full rounded-md border border-border-strong bg-stage px-2.5 text-xs text-foreground focus:border-signal focus:outline-none"
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              return (
                <div key={field.key} className="space-y-1.5">
                  <label htmlFor={fieldId} className="block text-xs font-medium text-foreground">
                    {field.label}
                  </label>
                  <input
                    id={fieldId}
                    type="text"
                    value={String(value ?? "")}
                    onChange={(e) =>
                      setConfig((prevCfg) => ({ ...prevCfg, [field.key]: e.target.value }))
                    }
                    className="h-9 w-full rounded-md border border-border-strong bg-stage px-3 text-xs text-foreground focus:border-signal focus:outline-none"
                  />
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between border-t border-border pt-6">
        <Link
          href={`/components/${prev.slug}`}
          className="flux-press inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{prev.name}</span>
        </Link>
        <Link
          href={`/components/${next.slug}`}
          className="flux-press inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          <span>{next.name}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Related with live miniature previews */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-4 border-t border-border pt-8">
          <h2
            id="related-heading"
            className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase"
          >
            More in {def.category}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const RelPreview = item.preview;
              return (
                <Link
                  key={item.slug}
                  href={`/components/${item.slug}`}
                  className="group overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-border-strong"
                >
                  <ViewportStage className="flex h-32 items-center justify-center border-b border-border bg-stage px-3">
                    <div className="scale-[0.82] transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[0.88]">
                      <RelPreview config={item.defaults} compact />
                    </div>
                  </ViewportStage>
                  <div className="p-3.5">
                    <p className="text-sm font-medium text-foreground group-hover:text-signal">
                      {item.name}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
