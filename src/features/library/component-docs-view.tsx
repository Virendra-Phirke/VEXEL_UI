"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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
import { useThemeStore } from "@/stores/theme-store";
import { cn } from "@/lib/utils";

const SWATCHES = ["#8fa2ff", "#f2f0ec", "#52c48c", "#e3b261", "#f06464", "#c4a7ff"];

type StageSurface = "theme" | "dots" | "obsidian" | "paper";

const STAGE_SURFACES: readonly { id: StageSurface; label: string; className: string }[] = [
  { id: "theme", label: "Theme", className: "bg-stage text-foreground" },
  { id: "dots", label: "Dots", className: "fx-dot-mat bg-stage text-foreground" },
  { id: "obsidian", label: "Dark", className: "bg-[#050507] text-[#f2f0ec]" },
  { id: "paper", label: "Light", className: "bg-[#f4f1ea] text-[#141416]" },
];

const ZOOM_STEPS = [1, 1.25, 1.5, 1.75, 2] as const;

const WIDE_CATEGORIES = new Set([
  "marquees",
  "dividers",
  "doodle-dividers",
  "tables",
  "editors",
  "layout-shells",
  "reactbits-media",
]);

const FULL_BLEED_CATEGORIES = new Set(["backgrounds", "magic-surfaces", "shader-bgs"]);

function isFullBleedSurface(category: string, slug: string): boolean {
  return FULL_BLEED_CATEGORIES.has(category) && slug !== "live-canvas-portal";
}

function defaultZoomForCategory(category?: string): (typeof ZOOM_STEPS)[number] {
  if (category && category.startsWith("doodle-")) return 1;
  return category && WIDE_CATEGORIES.has(category) ? 1.5 : 1.75;
}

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
  const themeSurface = useThemeStore((s) => s.theme.surface);
  const themeForeground = useThemeStore((s) => s.theme.foreground);
  const index = ALL_LIBRARY_COMPONENTS.findIndex((item) => item.slug === slug);
  const def = getComponentBySlug(slug);

  const [config, setConfig] = useState<ConfigValues>(() => ({ ...(def?.defaults ?? {}) }));
  const [surface, setSurface] = useState<StageSurface>("theme");
  const [zoom, setZoom] = useState<(typeof ZOOM_STEPS)[number]>(() =>
    defaultZoomForCategory(def?.category),
  );
  const [replayKey, setReplayKey] = useState(0);
  const [configOpen, setConfigOpen] = useState(true);
  const [zenMode, setZenMode] = useState(false);
  const [activeTab, setActiveTab] = useState<"tsx" | "css" | "api">("tsx");
  const [codeExpanded, setCodeExpanded] = useState(false);
  const [lineNumbers, setLineNumbers] = useState(true);
  const [copyMenuOpen, setCopyMenuOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");
  const [pageCopyState, setPageCopyState] = useState<"idle" | "ok" | "err">("idle");
  const [announcement, setAnnouncement] = useState("");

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

  const userScale = typeof config.scale === "number" ? config.scale : 1;
  const userOpacity = typeof config.opacity === "number" ? config.opacity : 1;
  // Apply box-level overrides only when explicitly adjusted away from the component's built-in defaults
  // so bare/transparent or circular previews never acquire phantom boxes on initial load.
  const hasCustomRadius = typeof config.radius === "number" && config.radius !== def.defaults.radius;
  const hasCustomBorder = typeof config.borderWidth === "number" && config.borderWidth !== def.defaults.borderWidth;
  const customPad =
    typeof config.padding === "number" && config.padding > 0 && config.padding !== def.defaults.padding
      ? config.padding
      : undefined;
  const customGap =
    typeof config.gap === "number" && config.gap > 0 && config.gap !== def.defaults.gap
      ? config.gap
      : undefined;
  const glowPx = typeof config.glowStrength === "number" && config.glowStrength > 0 ? config.glowStrength : 0;
  const blurPx = typeof config.blurAmount === "number" && config.blurAmount > 0 ? config.blurAmount : 0;
  const elevation =
    typeof config.elevation === "string" && config.elevation !== def.defaults.elevation
      ? config.elevation
      : undefined;
  const isError = config.errorState === true;
  const isUppercase = config.uppercase === true && config.uppercase !== def.defaults.uppercase;
  const fontVar = typeof config.fontVariant === "string" ? config.fontVariant : undefined;
  const direction = config.direction === "reverse" ? "reverse" : "normal";
  const loopMode = typeof config.loopMode === "string" ? config.loopMode : undefined;
  const syntaxTheme = typeof config.syntaxTheme === "string" ? config.syntaxTheme : undefined;
  const userFontSize =
    typeof config.fontSize === "number" && config.fontSize !== def.defaults.fontSize
      ? config.fontSize
      : undefined;
  const userLineHeight =
    typeof config.lineHeight === "number" && config.lineHeight !== def.defaults.lineHeight
      ? config.lineHeight
      : undefined;
  const userTracking =
    typeof config.letterSpacing === "number" && config.letterSpacing > 0 && config.letterSpacing !== def.defaults.letterSpacing
      ? config.letterSpacing
      : undefined;
  const userWeight =
    typeof config.fontWeight === "string" && config.fontWeight !== def.defaults.fontWeight
      ? config.fontWeight
      : undefined;
  const customSurface =
    typeof config.surface === "string" && config.surface.length > 0 ? config.surface : undefined;
  const customInk =
    typeof config.ink === "string" && config.ink.length > 0 ? config.ink : undefined;
  const isUserPaused = config.paused === true;
  const isDisabled = config.disabled === true;

  const isFullBleed = isFullBleedSurface(def.category, def.slug);

  const scopeStyle = {
    "--fx-dur": `${Number(config.duration ?? 220)}ms`,
    "--fx-ease": easingCss,
    "--fx-accent": String(config.accent ?? "#8fa2ff"),
    "--fx-radius": `${Number(config.radius ?? 8)}px`,
    "--fx-border-w": `${Number(config.borderWidth ?? 1)}px`,
    "--fx-pad": customPad ? `${customPad}px` : undefined,
    "--fx-gap": customGap ? `${customGap}px` : undefined,
    "--fx-glow": glowPx ? `${glowPx}px` : undefined,
    "--fx-blur": blurPx ? `${blurPx}px` : undefined,
    "--fx-surface": customSurface,
    "--fx-ink": customInk,
    fontSize: userFontSize ? `${userFontSize}px` : undefined,
    lineHeight: userLineHeight,
    letterSpacing: userTracking ? `${(userTracking * 0.01).toFixed(2)}em` : undefined,
    fontWeight: userWeight ? Number(userWeight) : undefined,
    textAlign: config.alignment === "center" ? "center" : undefined,
    transform: isFullBleed ? undefined : `scale(${(zoom * userScale).toFixed(3)})`,
    opacity: isDisabled ? undefined : userOpacity,
    transition: "transform 180ms cubic-bezier(0.23,1,0.32,1), opacity 160ms ease",
  } as CSSProperties;

  const related = ALL_LIBRARY_COMPONENTS.filter(
    (item) => item.category === def.category && item.slug !== def.slug,
  ).slice(0, 4);

  const buildMarkdownDoc = () =>
    `# ${def.name}\n\n${def.description}\n\n- Category: \`${def.category}\`\n- Trigger: \`${def.trigger}\`\n- Properties: \`${def.properties.join(", ")}\`\n\n## TSX\n\n\`\`\`tsx\n${snippet.tsx}\n\`\`\`\n\n## CSS\n\n\`\`\`css\n${snippet.css}\n\`\`\`\n`;

  const announce = (msg: string) => {
    setAnnouncement("");
    window.setTimeout(() => setAnnouncement(msg), 20);
  };

  const triggerCopy = async (text: string, target: "code" | "page") => {
    const ok = await copyTextSafe(text);
    const setter = target === "code" ? setCopyState : setPageCopyState;
    setter(ok ? "ok" : "err");
    announce(ok ? "Copied to clipboard." : "Clipboard blocked.");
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

  const clearField = (key: string) => {
    setConfig((prevCfg) => {
      const nextCfg = { ...prevCfg };
      delete nextCfg[key];
      return nextCfg;
    });
  };

  return (
    <article className="w-full space-y-6">
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
      {/* Top title & action bar */}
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
                    announce("Configuration reset to defaults.");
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

      {/* Main stacked preview stage + live config + attached code block */}
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_18px_50px_rgba(0,0,0,0.16)]">
        {/* Live Preview Canvas */}
        <div
          className={cn(
            "relative flex items-center justify-center overflow-hidden transition-colors duration-200",
            isFullBleed ? "p-0" : "p-6 sm:p-10 lg:p-12",
            zenMode
              ? "fixed inset-4 z-50 rounded-2xl border border-border-strong shadow-2xl"
              : "min-h-[340px] sm:min-h-[420px] xl:min-h-[460px]",
            activeStage.className,
          )}
        >
          {/* Floating top-right toolbar */}
          <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setReplayKey((k) => k + 1);
                announce("Preview animation replayed.");
              }}
              aria-label="Replay animation"
              title="Replay component preview"
              className="flux-press inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface/85 text-foreground/85 backdrop-blur-xs transition-colors hover:border-signal/60 hover:text-foreground"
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
                  : "border-border-strong bg-surface/85 text-foreground/85 hover:border-signal/60 hover:text-foreground",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZenMode((z) => !z)}
              aria-label={zenMode ? "Exit fullscreen preview" : "Fullscreen preview"}
              title={zenMode ? "Exit fullscreen (Esc)" : "Expand preview"}
              className="flux-press inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface/85 text-foreground/85 backdrop-blur-xs transition-colors hover:border-signal/60 hover:text-foreground"
            >
              {zenMode ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Live config-scoped interactive preview */}
          <div
            style={scopeStyle}
            data-fx-stage-mode={isFullBleed ? "fill" : "center"}
            data-fx-user-paused={isUserPaused ? "true" : "false"}
            data-fx-disabled={isDisabled ? "true" : "false"}
            data-fx-custom-radius={hasCustomRadius ? "true" : "false"}
            data-fx-custom-border={hasCustomBorder ? "true" : "false"}
            data-fx-custom-surface={customSurface ? "true" : "false"}
            data-fx-custom-ink={customInk ? "true" : "false"}
            data-fx-custom-pad={customPad !== undefined ? "true" : "false"}
            data-fx-custom-gap={customGap !== undefined ? "true" : "false"}
            data-fx-glow={glowPx > 0 ? "true" : "false"}
            data-fx-blur={blurPx > 0 ? "true" : "false"}
            data-fx-elevation={elevation}
            data-fx-error={isError ? "true" : "false"}
            data-fx-uppercase={isUppercase ? "true" : "false"}
            data-fx-font={fontVar}
            data-fx-direction={direction}
            data-fx-loop={loopMode}
            data-fx-syntax={syntaxTheme}
            className="vx-config-scope flex items-center justify-center"
          >
            <Preview key={replayKey} config={config} />
          </div>

          <div
            className={cn(
              "pointer-events-none absolute bottom-3 left-3.5 z-20 font-mono text-[10px] tracking-[0.06em] tabular-nums",
              isFullBleed
                ? "rounded border border-border-strong bg-surface/85 px-2 py-0.5 text-foreground backdrop-blur-xs"
                : "opacity-75",
            )}
          >
            {isFullBleed ? "full bleed" : `${zoom}×`} · {surface} · {def.controls.length} options
          </div>
        </div>

        {/* Docked Live Configurator covering EVERY component option */}
        {configOpen && (
          <section
            aria-label="Live component configurator"
            className="border-t border-border bg-surface p-5"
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
                    announce("Configuration reset to defaults.");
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {def.controls.map((field) => {
                const value = config[field.key] ?? def.defaults[field.key];
                const fieldId = `docs-cfg-${field.key}`;

                if (field.type === "boolean") {
                  const checked = value === true;
                  return (
                    <div
                      key={field.key}
                      className="flex items-center justify-between rounded-lg border border-border bg-stage px-3 py-2"
                    >
                      <label htmlFor={fieldId} className="text-xs font-medium text-foreground">
                        {field.label}
                      </label>
                      <button
                        id={fieldId}
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        onClick={() => setConfig((p) => ({ ...p, [field.key]: !checked }))}
                        className={cn(
                          "relative h-5 w-9 rounded-full transition-colors",
                          checked ? "bg-signal" : "bg-border-strong",
                        )}
                      >
                        <span
                          style={{
                            transform: checked ? "translateX(16px)" : "translateX(0px)",
                            transition: "transform 160ms cubic-bezier(0.23,1,0.32,1)",
                          }}
                          className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-surface shadow"
                        />
                      </button>
                    </div>
                  );
                }

                if (field.type === "range") {
                  const fallbackNum =
                    field.key === "scale" || field.key === "opacity" || field.key === "intensity" || field.key === "speed"
                      ? 1
                      : field.key === "borderWidth"
                        ? 1
                        : field.min ?? 0;
                  const num = typeof value === "number" ? value : fallbackNum;
                  return (
                    <div key={field.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor={fieldId} className="font-medium text-foreground">
                          {field.label}
                        </label>
                        <output htmlFor={fieldId} className="font-mono text-[11px] text-muted-foreground tabular-nums">
                          {field.step && field.step < 1 ? num.toFixed(2) : num}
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
                        onChange={(e) => setConfig((p) => ({ ...p, [field.key]: Number(e.target.value) }))}
                        className="flux-slider"
                      />
                    </div>
                  );
                }

                if (field.type === "color") {
                  const isOverridden = typeof config[field.key] === "string" && String(config[field.key]).length > 0;
                  const fallbackHex =
                    field.key === "surface"
                      ? themeSurface
                      : field.key === "ink"
                        ? themeForeground
                        : "#8fa2ff";
                  const str = typeof value === "string" && value.length > 0 ? value : fallbackHex;
                  return (
                    <div key={field.key} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor={fieldId} className="text-xs font-medium text-foreground">
                          {field.label}
                        </label>
                        {(field.key === "surface" || field.key === "ink") && isOverridden && (
                          <button
                            type="button"
                            onClick={() => clearField(field.key)}
                            className="font-mono text-[9px] text-muted-foreground uppercase hover:text-foreground"
                          >
                            Auto
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          id={fieldId}
                          type="color"
                          value={str}
                          onChange={(e) => setConfig((p) => ({ ...p, [field.key]: e.target.value }))}
                          className="h-7 w-7 cursor-pointer rounded border border-border bg-transparent p-0"
                        />
                        {field.key === "accent" ? (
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
                                  str.toLowerCase() === sw
                                    ? "scale-110 border-foreground ring-2 ring-signal/50"
                                    : "border-border-strong",
                                )}
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">
                            {isOverridden ? str : "Theme default"}
                          </span>
                        )}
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
                        value={String(value ?? "ease-out")}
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

        {/* Attached Code / Props Panel with React / CSS / Props tabs alongside the code */}
        <div className="border-t border-border bg-[var(--code-bg)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Component source format"
                className="inline-flex items-center gap-1 rounded-md bg-surface p-0.5 ring-1 ring-border"
              >
                {(
                  [
                    ["tsx", "React TSX"],
                    ["css", "CSS"],
                    ["api", "Props"],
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
                      "rounded px-2.5 py-1 text-[11px] font-medium transition-colors",
                      activeTab === id
                        ? "bg-surface-elevated text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeTab !== "api" ? (
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <span className="text-foreground">
                    {activeTab === "tsx" ? snippet.filename : `fx-${def.slug}.css`}
                  </span>
                  <span className="hidden text-border-strong sm:inline">·</span>
                  <span className="hidden tabular-nums sm:inline">
                    {code.split("\n").length} lines
                  </span>
                </div>
              ) : (
                <span className="font-mono text-[11px] text-muted-foreground">
                  {def.controls.length} configurable props
                </span>
              )}
            </div>

            {activeTab !== "api" && (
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
            )}
          </div>

          {activeTab === "api" ? (
            <div className="p-5">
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
                        <td className="py-2.5 pr-4 text-[var(--code-type)]">{field.key}</td>
                        <td className="py-2.5 pr-4 text-[var(--code-var)]">{field.type}</td>
                        <td className="py-2.5 pr-4 text-[var(--code-str)]">
                          {def.defaults[field.key] !== undefined ? String(def.defaults[field.key]) : "theme"}
                        </td>
                        <td className="py-2.5 text-muted-foreground">
                          {field.type === "range"
                            ? `${field.min ?? 0}–${field.max ?? 100}${field.unit ?? ""} (step ${field.step ?? 1})`
                            : field.type === "select"
                              ? (field.options ?? []).map((o) => o.value).join(" | ")
                              : field.type === "boolean"
                                ? "true | false"
                                : "color / text"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <>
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
            </>
          )}
        </div>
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
