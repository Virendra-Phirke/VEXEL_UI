"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileText,
  Hash,
  Maximize2,
  Minimize2,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { EASING_CSS, type ConfigValues, type EasingId } from "@/library/types";
import { ALL_LIBRARY_COMPONENTS, getComponentBySlug } from "@/library/registry";
import { generateComponentSnippet } from "@/library/codegen";
import { ViewportStage } from "@/components/viewport-stage";
import { CodeHighlighter } from "@/features/library/code-highlighter";
import { cn } from "@/lib/utils";

const SWATCHES = ["#8fa2ff", "#f2f0ec", "#52c48c", "#e3b261", "#f06464", "#c4a7ff"];

type StageSurface = "obsidian" | "dots" | "slate" | "paper";

const STAGE_SURFACES: readonly { id: StageSurface; label: string; className: string }[] = [
  { id: "obsidian", label: "Obsidian", className: "bg-[#050507]" },
  { id: "dots", label: "Dots", className: "fx-dot-mat bg-[#07080b]" },
  { id: "slate", label: "Slate", className: "bg-surface-elevated" },
  { id: "paper", label: "Paper", className: "bg-[#efede8]" },
];

const ZOOM_STEPS = [1, 1.25, 1.5] as const;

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

interface ComponentDocsViewProps {
  slug: string;
}

export function ComponentDocsView({ slug }: ComponentDocsViewProps) {
  const router = useRouter();
  const index = ALL_LIBRARY_COMPONENTS.findIndex((item) => item.slug === slug);
  const def = getComponentBySlug(slug);

  const [config, setConfig] = useState<ConfigValues>(() => ({ ...(def?.defaults ?? {}) }));
  const [surface, setSurface] = useState<StageSurface>("obsidian");
  const [zoom, setZoom] = useState<(typeof ZOOM_STEPS)[number]>(1.25);
  const [replayKey, setReplayKey] = useState(0);
  const [configOpen, setConfigOpen] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [activeTab, setActiveTab] = useState<"tsx" | "css" | "api">("tsx");
  const [codeExpanded, setCodeExpanded] = useState(false);
  const [lineNumbers, setLineNumbers] = useState(true);
  const [copyMenuOpen, setCopyMenuOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");
  const [pageCopyState, setPageCopyState] = useState<"idle" | "ok" | "err">("idle");

  const copyMenuRef = useRef<HTMLDivElement | null>(null);

  const prev =
    index >= 0
      ? ALL_LIBRARY_COMPONENTS[(index - 1 + ALL_LIBRARY_COMPONENTS.length) % ALL_LIBRARY_COMPONENTS.length]
      : undefined;
  const next =
    index >= 0
      ? ALL_LIBRARY_COMPONENTS[(index + 1) % ALL_LIBRARY_COMPONENTS.length]
      : undefined;

  useEffect(() => {
    const onOutside = (event: MouseEvent) => {
      if (copyMenuRef.current && !copyMenuRef.current.contains(event.target as Node)) {
        setCopyMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "Escape") {
        setCopyMenuOpen(false);
        setZenMode(false);
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowLeft" && prev) {
        router.push(`/components/${prev.slug}`);
      } else if (event.key === "ArrowRight" && next) {
        router.push(`/components/${next.slug}`);
      }
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [prev, next, router]);

  const snippet = useMemo(
    () => (def ? generateComponentSnippet(def, config) : null),
    [def, config],
  );

  if (!def || !snippet || !prev || !next) return null;

  const Preview = def.preview;
  const activeStage = STAGE_SURFACES.find((s) => s.id === surface) ?? STAGE_SURFACES[0]!;
  const code = activeTab === "css" ? snippet.css : snippet.tsx;
  const easingCss =
    EASING_CSS[String(config.easing ?? "ease-out") as EasingId] ?? EASING_CSS["ease-out"];

  const related = ALL_LIBRARY_COMPONENTS.filter(
    (item) => item.category === def.category && item.slug !== def.slug,
  ).slice(0, 4);

  const buildMarkdownDoc = () =>
    `# ${def.name}\n\n${def.description}\n\n- Category: \`${def.category}\`\n- Trigger: \`${def.trigger}\`\n- Properties: \`${def.properties.join(", ")}\`\n\n## TSX\n\n\`\`\`tsx\n${snippet.tsx}\n\`\`\`\n\n## CSS\n\n\`\`\`css\n${snippet.css}\n\`\`\`\n`;

  const triggerCopy = async (text: string, target: "code" | "page") => {
    const ok = await copyTextSafe(text);
    const setter = target === "code" ? setCopyState : setPageCopyState;
    setter(ok ? "ok" : "err");
    window.setTimeout(() => setter("idle"), 1600);
  };

  const handleDownload = (format: "tsx" | "css") => {
    const content = format === "tsx" ? snippet.tsx : snippet.css;
    const filename = format === "tsx" ? snippet.filename : `fx-${def.slug}.css`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <article className="mx-auto w-full max-w-[920px] space-y-6">
      {/* Top title & action bar (matches Animate UI Docs layout) */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
            <Link
              href={`/components?view=grid&category=${def.category}`}
              className="hover:text-foreground"
            >
              {def.category}
            </Link>
            <span className="text-border-strong">/</span>
            <span className="text-signal">{def.trigger}</span>
            <span className="text-border-strong">·</span>
            <span>{def.properties.join(" · ")}</span>
          </div>

          <h1 className="font-sans text-3xl font-semibold tracking-[-0.025em] text-foreground md:text-4xl">
            {def.name}
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {def.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Split Copy Page dropdown button */}
          <div ref={copyMenuRef} className="relative flex">
            <button
              type="button"
              onClick={() => void triggerCopy(buildMarkdownDoc(), "page")}
              aria-live="polite"
              className="flux-press inline-flex h-9 items-center gap-1.5 rounded-l-lg border border-border-strong bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated"
            >
              {pageCopyState === "ok" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  <span className="text-success">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Copy page</span>
                </>
              )}
            </button>
            <button
              type="button"
              aria-label="More copy and export actions"
              aria-expanded={copyMenuOpen}
              onClick={() => setCopyMenuOpen((o) => !o)}
              className="flux-press inline-flex h-9 w-8 items-center justify-center rounded-r-lg border border-l-0 border-border-strong bg-surface text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
            >
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {copyMenuOpen && (
              <div
                role="menu"
                className="absolute top-10 right-0 z-30 w-48 overflow-hidden rounded-lg border border-border-strong bg-surface-elevated p-1 shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    void triggerCopy(snippet.tsx, "page");
                    setCopyMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-surface"
                >
                  <Code2 className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  <span>Copy React TSX</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    void triggerCopy(snippet.css, "page");
                    setCopyMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-surface"
                >
                  <Palette className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  <span>Copy CSS Tokens</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    handleDownload("tsx");
                    setCopyMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-surface"
                >
                  <Download className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Download .tsx</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    handleDownload("css");
                    setCopyMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-surface"
                >
                  <FileText className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Download .css</span>
                </button>
                <div className="my-1 border-t border-border" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setConfig({ ...def.defaults });
                    setReplayKey((k) => k + 1);
                    setCopyMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-muted-foreground hover:bg-surface hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            )}
          </div>

          <Link
            href={`/components/${prev.slug}`}
            aria-label={`Previous: ${prev.name}`}
            title={`Previous: ${prev.name} (←)`}
            className="flux-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/components/${next.slug}`}
            aria-label={`Next: ${next.name}`}
            title={`Next: ${next.name} (→)`}
            className="flux-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Variant / output tabs (like Base UI | Radix UI) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Component source format"
          className="inline-flex items-center gap-1 rounded-lg bg-surface p-1 ring-1 ring-border"
        >
          {(
            [
              ["tsx", "React TSX"],
              ["css", "CSS Tokens"],
              ["api", "Props & API"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => {
                setActiveTab(id);
                setCopyState("idle");
              }}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeTab === id
                  ? "bg-surface-elevated text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setConfigOpen((o) => !o)}
          aria-expanded={configOpen}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
            configOpen
              ? "border-signal/60 bg-signal/12 text-foreground"
              : "border-border-strong bg-surface text-muted-foreground hover:text-foreground",
          )}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{configOpen ? "Hide Config" : "Configure"}</span>
        </button>
      </div>

      {/* Main stacked preview stage + attached code/config block */}
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#0a0b0f] shadow-2xl">
        {/* Live Preview Canvas */}
        <div
          className={cn(
            "relative flex items-center justify-center p-10 transition-colors duration-200",
            zenMode ? "fixed inset-4 z-50 rounded-2xl border border-border-strong shadow-2xl" : "min-h-[380px]",
            activeStage.className,
          )}
        >
          {/* Floating top-right toolbar matching screenshot: Replay, Config, Zen */}
          <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Replay animation"
              title="Replay component preview"
              className="flux-press inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-black/55 text-foreground/80 backdrop-blur-xs transition-colors hover:border-white/30 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setConfigOpen((o) => !o)}
              aria-label="Toggle live configurator"
              aria-pressed={configOpen}
              title="Configure props & appearance"
              className={cn(
                "flux-press inline-flex h-8 w-8 items-center justify-center rounded-md border backdrop-blur-xs transition-colors",
                configOpen
                  ? "border-signal bg-signal/20 text-foreground"
                  : "border-white/15 bg-black/55 text-foreground/80 hover:border-white/30 hover:text-foreground",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZenMode((z) => !z)}
              aria-label={zenMode ? "Exit fullscreen preview" : "Fullscreen preview"}
              title={zenMode ? "Exit fullscreen (Esc)" : "Expand preview"}
              className="flux-press inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-black/55 text-foreground/80 backdrop-blur-xs transition-colors hover:border-white/30 hover:text-foreground"
            >
              {zenMode ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Scaled interactive preview */}
          <div
            style={{ transform: `scale(${zoom})`, transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)" }}
            className="flex items-center justify-center"
          >
            <Preview key={replayKey} config={config} />
          </div>

          {/* Subtle bottom-left stage controls readout */}
          <div className="pointer-events-none absolute bottom-3 left-3.5 font-mono text-[10px] tracking-[0.06em] text-muted-foreground/60 tabular-nums">
            {zoom}× · {surface}
          </div>
        </div>

        {/* Collapsible Live Configurator Bar docked right under Preview */}
        {configOpen && (
          <section
            aria-label="Live component configurator"
            className="border-t border-border bg-surface/95 p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <div role="group" aria-label="Stage backdrop" className="flex items-center gap-1">
                  {STAGE_SURFACES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={surface === s.id}
                      onClick={() => setSurface(s.id)}
                      className={cn(
                        "rounded px-2 py-1 font-mono text-[10px] uppercase transition-colors",
                        surface === s.id
                          ? "bg-foreground font-medium text-stage"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <span className="hidden h-4 w-px bg-border sm:inline-block" />
                <div role="group" aria-label="Preview zoom" className="flex items-center gap-1">
                  {ZOOM_STEPS.map((z) => (
                    <button
                      key={z}
                      type="button"
                      aria-pressed={zoom === z}
                      onClick={() => setZoom(z)}
                      className={cn(
                        "rounded px-2 py-1 font-mono text-[10px] tabular-nums transition-colors",
                        zoom === z
                          ? "bg-surface-elevated font-medium text-foreground ring-1 ring-border-strong"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {z}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfig({ ...def.defaults });
                    setReplayKey((k) => k + 1);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground uppercase hover:text-foreground"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfigOpen(false)}
                  aria-label="Close configurator"
                  className="rounded p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {def.controls.map((field) => {
                const value = config[field.key] ?? def.defaults[field.key];
                const fieldId = `docs-cfg-${field.key}`;

                if (field.type === "range") {
                  const num = typeof value === "number" ? value : field.min ?? 0;
                  return (
                    <div key={field.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor={fieldId} className="font-medium text-foreground">
                          {field.label}
                        </label>
                        <output htmlFor={fieldId} className="font-mono text-[11px] text-muted-foreground tabular-nums">
                          {num}{field.unit ?? ""}
                        </output>
                      </div>
                      <input
                        id={fieldId}
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={num}
                        onChange={(e) => setConfig((p) => ({ ...p, [field.key]: Number(e.target.value) }))}
                        className="flux-slider"
                      />
                    </div>
                  );
                }

                if (field.type === "color") {
                  const str = typeof value === "string" ? value : "#8fa2ff";
                  return (
                    <div key={field.key} className="space-y-1.5">
                      <label htmlFor={fieldId} className="block text-xs font-medium text-foreground">
                        {field.label}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id={fieldId}
                          type="color"
                          value={str}
                          onChange={(e) => setConfig((p) => ({ ...p, [field.key]: e.target.value }))}
                          className="h-7 w-7 cursor-pointer rounded border border-border bg-transparent p-0"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {SWATCHES.map((sw) => (
                            <button
                              key={sw}
                              type="button"
                              aria-label={`Set accent ${sw}`}
                              onClick={() => setConfig((p) => ({ ...p, [field.key]: sw }))}
                              style={{ backgroundColor: sw }}
                              className={cn(
                                "h-5 w-5 rounded-full border transition-transform hover:scale-110",
                                str.toLowerCase() === sw ? "scale-110 border-white" : "border-white/20",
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
                        onChange={(e) => setConfig((p) => ({ ...p, [field.key]: e.target.value }))}
                        className="h-8 w-full rounded-md border border-border-strong bg-stage px-2.5 text-xs text-foreground focus:border-signal focus:outline-none"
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
                      onChange={(e) => setConfig((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="h-8 w-full rounded-md border border-border-strong bg-stage px-2.5 text-xs text-foreground focus:border-signal focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Attached Code / Props Panel directly underneath stage (exact Animate UI look) */}
        {activeTab === "api" ? (
          <div className="border-t border-border bg-[#0c0d11] p-5">
            <h2 className="mb-3 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              Configurable Props
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                    <th className="py-2 pr-4 font-medium">Prop</th>
                    <th className="py-2 pr-4 font-medium">Type</th>
                    <th className="py-2 pr-4 font-medium">Default</th>
                    <th className="py-2 font-medium">Constraints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono text-[11px]">
                  {def.controls.map((field) => (
                    <tr key={field.key}>
                      <td className="py-2.5 pr-4 text-[#8fa2ff]">{field.key}</td>
                      <td className="py-2.5 pr-4 text-[#c4a7ff]">{field.type}</td>
                      <td className="py-2.5 pr-4 text-[#8ee2b4]">{String(def.defaults[field.key] ?? "—")}</td>
                      <td className="py-2.5 text-muted-foreground">
                        {field.type === "range"
                          ? `${field.min ?? 0}–${field.max ?? 100}${field.unit ?? ""} (step ${field.step ?? 1})`
                          : field.type === "select"
                            ? (field.options ?? []).map((o) => o.value).join(" | ")
                            : "freeform"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 grid gap-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-surface/50 p-3">
                <div className="font-mono text-[10px] text-muted-foreground uppercase">CSS Tokens</div>
                <div className="mt-1.5 space-y-1 font-mono text-[11px] text-foreground/90">
                  <div>--fx-dur: {String(config.duration ?? 220)}ms</div>
                  <div>--fx-accent: {String(config.accent ?? "#8fa2ff")}</div>
                  <div>--fx-ease: {easingCss}</div>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-surface/50 p-3">
                <div className="font-mono text-[10px] text-muted-foreground uppercase">Motion Discipline</div>
                <div className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
                  <div>Properties: <span className="text-foreground">{def.properties.join(", ")}</span></div>
                  <div>Reduced motion: <span className="text-success">Supported automatically</span></div>
                  <div>Zero external dependencies</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="border-t border-border bg-[#0c0d11]">
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
              <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
                <span className="text-foreground">
                  {activeTab === "tsx" ? snippet.filename : `fx-${def.slug}.css`}
                </span>
                <span className="hidden text-border-strong sm:inline">·</span>
                <span className="hidden tabular-nums sm:inline">
                  {code.split("\n").length} lines
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setLineNumbers((n) => !n)}
                  aria-pressed={lineNumbers}
                  title="Toggle line numbers"
                  className={cn(
                    "rounded px-1.5 py-1 text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground",
                    lineNumbers && "text-foreground",
                  )}
                >
                  <Hash className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(activeTab)}
                  aria-label="Download code file"
                  title="Download file"
                  className="rounded px-1.5 py-1 text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void triggerCopy(code, "code")}
                  aria-label="Copy code"
                  aria-live="polite"
                  className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-muted-foreground uppercase transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  {copyState === "ok" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {copyState === "err" && (
              <p role="alert" className="border-b border-danger/30 bg-danger/10 px-4 py-2 text-xs text-danger">
                Clipboard blocked. Use Download or select manually.
              </p>
            )}

            <pre
              className={cn(
                "flux-scroll overflow-auto px-4 py-4 select-all",
                !codeExpanded && "max-h-[340px]",
              )}
            >
              <CodeHighlighter code={code} language={activeTab} showLineNumbers={lineNumbers} />
            </pre>

            {code.split("\n").length > 16 && (
              <div className="flex justify-center border-t border-border/70 py-2">
                <button
                  type="button"
                  onClick={() => setCodeExpanded((e) => !e)}
                  className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase hover:text-foreground"
                >
                  {codeExpanded ? "Collapse snippet" : "Expand full snippet"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Prev / Next docs cards */}
      <div className="grid gap-3 pt-4 sm:grid-cols-2">
        <Link
          href={`/components/${prev.slug}`}
          className="group flex flex-col gap-1 rounded-xl border border-border bg-surface/60 p-4 transition-colors hover:border-border-strong hover:bg-surface"
        >
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground uppercase">
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>Previous</span>
          </span>
          <span className="text-sm font-medium text-foreground group-hover:text-signal">
            {prev.name}
          </span>
        </Link>
        <Link
          href={`/components/${next.slug}`}
          className="group flex flex-col items-end gap-1 rounded-xl border border-border bg-surface/60 p-4 text-right transition-colors hover:border-border-strong hover:bg-surface"
        >
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground uppercase">
            <span>Next</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-foreground group-hover:text-signal">
            {next.name}
          </span>
        </Link>
      </div>

      {/* Related previews in category */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-4 border-t border-border pt-8">
          <div className="flex items-center justify-between">
            <h2
              id="related-heading"
              className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase"
            >
              More in {def.category}
            </h2>
            <Link
              href={`/components?view=grid&category=${def.category}`}
              className="font-mono text-[10px] text-muted-foreground uppercase hover:text-foreground"
            >
              View grid →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const RelPreview = item.preview;
              return (
                <Link
                  key={item.slug}
                  href={`/components/${item.slug}`}
                  className="group overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-border-strong"
                >
                  <ViewportStage className="flex h-28 items-center justify-center border-b border-border bg-stage px-3">
                    <div className="scale-[0.78] transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[0.84]">
                      <RelPreview config={item.defaults} compact />
                    </div>
                  </ViewportStage>
                  <div className="p-3">
                    <p className="truncate text-xs font-medium text-foreground group-hover:text-signal">
                      {item.name}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
