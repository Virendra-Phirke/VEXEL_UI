"use client";

import { Check, Copy, Download, Hash } from "lucide-react";
import type { LibraryComponentDef } from "@/library/types";
import type { GeneratedUiSnippet } from "@/library/codegen";
import { CodeHighlighter } from "@/features/library/code-highlighter";
import { cn } from "@/lib/utils";

interface ComponentCodePanelProps {
  def: LibraryComponentDef;
  snippet: GeneratedUiSnippet;
  activeTab: "tsx" | "css" | "api";
  onTabChange: (tab: "tsx" | "css" | "api") => void;
  lineNumbers: boolean;
  onToggleLineNumbers: () => void;
  codeExpanded: boolean;
  onToggleExpanded: () => void;
  copyState: "idle" | "ok" | "err";
  onCopy: (text: string) => void;
  onDownload: (format: "tsx" | "css") => void;
}

export function ComponentCodePanel({
  def,
  snippet,
  activeTab,
  onTabChange,
  lineNumbers,
  onToggleLineNumbers,
  codeExpanded,
  onToggleExpanded,
  copyState,
  onCopy,
  onDownload,
}: ComponentCodePanelProps) {
  const code = activeTab === "css" ? snippet.css : snippet.tsx;

  return (
    <div className="border-t border-border bg-[var(--code-bg)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-3 py-2.5 sm:px-4">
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
                onClick={() => onTabChange(id)}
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
              onClick={onToggleLineNumbers}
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
              onClick={() => onDownload(activeTab)}
              aria-label="Download code file"
              title="Download file"
              className="rounded px-1.5 py-1 text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onCopy(code)}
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
                onClick={onToggleExpanded}
                className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase hover:text-foreground"
              >
                {codeExpanded ? "Collapse snippet" : "Expand full snippet"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
