"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download, X } from "lucide-react";
import type { ArtworkConfig } from "@/schemas/artwork-config";
import {
  generateBackgroundCode,
  type BackgroundPlacement,
  type CodeFormat,
} from "@/engine/codegen";
import { cn } from "@/lib/utils";

interface CodeDialogProps {
  open: boolean;
  onClose: () => void;
  config: ArtworkConfig;
  title: string;
}

const FORMAT_OPTIONS: readonly { id: CodeFormat; label: string; hint: string }[] = [
  { id: "react", label: "React / Next.js", hint: "Self-contained component with cleanup and optional Finish FX overlays." },
  { id: "vanilla", label: "Vanilla JS", hint: "Zero-dependency ES module exporting mountFluxBackground(canvas) -> dispose." },
  { id: "html", label: "HTML Embed", hint: "Drop-in page with full inline styles and script — no build step required." },
  { id: "json", label: "JSON Config", hint: "Portable validated config you can re-import anytime by dropping onto the canvas." },
];

export function CodeDialog({ open, onClose, config, title }: CodeDialogProps) {
  if (!open) return null;
  return (
    <CodeDialogContent
      key={`${config.algorithm}-${config.seed}`}
      onClose={onClose}
      config={config}
      title={title}
    />
  );
}

function CodeDialogContent({
  onClose,
  config,
  title,
}: Omit<CodeDialogProps, "open">) {
  const [format, setFormat] = useState<CodeFormat>("react");
  const [placement, setPlacement] = useState<BackgroundPlacement>("fixed");
  const [componentName, setComponentName] = useState(
    title.includes("Untitled") ? "FluxBackground" : `${title}Background`,
  );
  const [includeFx, setIncludeFx] = useState(true);
  const [respectReducedMotion, setRespectReducedMotion] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const result = useMemo(
    () =>
      generateBackgroundCode(config, {
        format,
        placement,
        componentName,
        includeFx,
        respectReducedMotion,
      }),
    [config, format, placement, componentName, includeFx, respectReducedMotion],
  );

  const activeHint = FORMAT_OPTIONS.find((opt) => opt.id === format)?.hint ?? "";

  const handleCopy = async () => {
    setCopyError(null);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.code);
      } else {
        const area = document.createElement("textarea");
        area.value = result.code;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        if (!ok) throw new Error("Clipboard command rejected");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(
        "Clipboard access was blocked by the browser. Select the code block or download the file instead.",
      );
    }
  };

  const handleDownload = () => {
    const blob = new Blob([result.code], { type: result.mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = result.filename;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="code-dialog-title"
        className="flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <h2 id="code-dialog-title" className="font-serif text-2xl font-normal text-foreground">
              Copy background code
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Zero-dependency snippet matching{" "}
              <span className="font-mono text-foreground/90">
                {config.algorithm} #{config.seed}
              </span>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close code dialog"
            className="flux-press rounded p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Format Tabs & Placement */}
        <div className="flex flex-col gap-3 border-b border-border bg-surface-elevated/40 px-6 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Code output format" className="flex flex-wrap gap-1.5">
            {FORMAT_OPTIONS.map((opt) => {
              const active = format === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFormat(opt.id);
                    setCopied(false);
                    setCopyError(null);
                  }}
                  className={cn(
                    "flux-press rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors",
                    active
                      ? "bg-foreground text-stage font-medium"
                      : "border border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {format !== "vanilla" && format !== "json" && (
            <div
              role="group"
              aria-label="Background positioning"
              className="flex items-center gap-1 rounded-md border border-border bg-stage p-0.5 font-mono text-[10px] uppercase"
            >
              <button
                type="button"
                aria-pressed={placement === "fixed"}
                onClick={() => setPlacement("fixed")}
                className={cn(
                  "flux-press rounded px-2 py-1 transition-colors",
                  placement === "fixed"
                    ? "bg-surface-elevated text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Full Screen
              </button>
              <button
                type="button"
                aria-pressed={placement === "container"}
                onClick={() => setPlacement("container")}
                className={cn(
                  "flux-press rounded px-2 py-1 transition-colors",
                  placement === "container"
                    ? "bg-surface-elevated text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Container
              </button>
            </div>
          )}
        </div>

        {/* Granular export options */}
        {format !== "json" && (
          <div className="flex flex-wrap items-center gap-4 border-b border-border px-6 py-2.5 text-xs">
            {format === "react" && (
              <label className="flex items-center gap-2 text-muted-foreground">
                <span className="font-mono text-[10px] uppercase">Name</span>
                <input
                  type="text"
                  value={componentName}
                  onChange={(e) => setComponentName(e.target.value)}
                  className="h-7 w-40 rounded border border-border bg-stage px-2 font-mono text-[11px] text-foreground focus:border-signal focus:outline-none"
                />
              </label>
            )}
            <label className="flex cursor-pointer items-center gap-1.5 text-muted-foreground">
              <input
                type="checkbox"
                checked={includeFx}
                onChange={(e) => setIncludeFx(e.target.checked)}
                className="accent-signal"
              />
              <span>Include Finish FX</span>
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 text-muted-foreground">
              <input
                type="checkbox"
                checked={respectReducedMotion}
                onChange={(e) => setRespectReducedMotion(e.target.checked)}
                className="accent-signal"
              />
              <span>Respect reduced motion</span>
            </label>
          </div>
        )}

        <p className="border-b border-border px-6 py-2 text-xs text-muted-foreground">
          {activeHint}{" "}
          {placement === "container" && format !== "vanilla" && format !== "json"
            ? "Parent element needs position: relative."
            : null}
        </p>

        {/* Code viewport */}
        <div className="flux-scroll min-h-0 flex-1 overflow-auto bg-stage px-6 py-4">
          <pre className="font-mono text-[11.5px] leading-relaxed text-foreground/90 select-all whitespace-pre">
            <code>{result.code}</code>
          </pre>
        </div>

        {copyError && (
          <p role="alert" className="border-t border-danger/40 bg-danger/10 px-6 py-2 text-xs text-danger">
            {copyError}
          </p>
        )}

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-border bg-surface px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase tabular-nums">
            {result.filename} · {result.lineCount} lines · {(result.bytes / 1024).toFixed(1)} KB
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="flux-press inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3.5 font-mono text-[11px] text-foreground hover:border-foreground/45"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="flux-press inline-flex h-9 items-center gap-1.5 rounded-md bg-foreground px-4 font-mono text-[11px] font-medium text-stage transition-colors hover:bg-signal"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
