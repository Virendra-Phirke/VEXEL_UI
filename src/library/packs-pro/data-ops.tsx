"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Filter, RefreshCw, Rows3 } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function QueryConditionBuilder({ config }: ComponentPreviewProps) {
  const [op, setOp] = useState<"AND" | "OR">("AND");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-2.5 font-mono text-[8.5px]">
      <div className="flex items-center gap-1.5">
        <Filter className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
        <span className="rounded bg-stage px-1.5 py-0.5 text-foreground">status = active</span>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setOp((o) => (o === "AND" ? "OR" : "AND"))}
          style={{ backgroundColor: a, color: contrastInk(a) }}
          className="rounded px-1.5 py-0.5 font-bold"
        >
          {op}
        </button>
        <span className="rounded bg-stage px-1.5 py-0.5 text-foreground">plan != free</span>
      </div>
    </div>
  );
}

function CsvColumnMapper({ config }: ComponentPreviewProps) {
  const [mapped, setMapped] = useState(true);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-2.5 font-mono text-[9px]">
      <div className="flex items-center justify-between text-foreground">
        <span>email_addr</span>
        <span className="text-muted-foreground">→</span>
        <button
          type="button"
          onClick={() => setMapped((m) => !m)}
          style={{ borderColor: mapped ? a : "var(--border-strong)", color: mapped ? a : undefined }}
          className="rounded border bg-stage px-2 py-0.5"
        >
          {mapped ? "user.email" : "skip col"}
        </button>
      </div>
    </div>
  );
}

function BulkRenameRow({ config }: ComponentPreviewProps) {
  const [prefix, setPrefix] = useState("vx_");
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-2.5 font-mono text-[9px]">
      <input
        type="text"
        value={prefix}
        onChange={(e) => setPrefix(e.target.value)}
        aria-label="Bulk rename prefix"
        className="w-full rounded border border-border-strong bg-stage px-2 py-1 text-foreground focus:outline-none"
      />
      <div className="truncate text-muted-foreground">
        Preview: <span style={{ color: a }}>{prefix}hero-card.tsx</span>
      </div>
    </div>
  );
}

function SavedViewTabs({ config }: ComponentPreviewProps) {
  const [tab, setTab] = useState("Errors");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex rounded-lg border border-border-strong bg-stage p-0.5 font-mono text-[9px]">
      {["All", "Errors", "Pinned"].map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={tab === t}
          onClick={() => setTab(t)}
          style={tab === t ? { backgroundColor: a, color: contrastInk(a) } : undefined}
          className="rounded-md px-3 py-1 font-medium text-muted-foreground"
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function RangeHistogramFilter({ config }: ComponentPreviewProps) {
  const [minBar, setMinBar] = useState(2);
  const a = nextAccent(config, "#34d399");
  const bars = [25, 48, 82, 66, 94, 58, 34, 42];
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex h-12 items-end gap-1">
        {bars.map((h, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Set minimum histogram bucket ${i + 1}`}
            onClick={() => setMinBar(i)}
            style={{
              height: `${h}%`,
              backgroundColor: i >= minBar ? a : "var(--border-strong)",
            }}
            className="flex-1 rounded-t-xs transition-colors"
          />
        ))}
      </div>
      <div className="font-mono text-[8.5px] text-muted-foreground tabular-nums">
        Filter: bucket ≥ {minBar + 1}
      </div>
    </div>
  );
}

function SchemaCheckCard({ config }: ComponentPreviewProps) {
  const [valid, setValid] = useState(true);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setValid((v) => !v)}
      className="flex w-64 items-center gap-2.5 rounded-xl border border-border-strong bg-surface p-3 text-left text-[10px]"
    >
      {valid ? (
        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: a }} aria-hidden="true" />
      ) : (
        <AlertTriangle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
      )}
      <span className="font-mono text-[9px] text-foreground">
        {valid ? "0 schema issues · Zod v4" : "1 warning · missing seed"}
      </span>
    </button>
  );
}

function WebhookRetryRow({ config }: ComponentPreviewProps) {
  const [tries, setTries] = useState(2);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2 font-mono text-[9px]">
      <span className="truncate text-foreground">POST /hooks · {tries}/5</span>
      <button
        type="button"
        onClick={() => setTries((t) => (t >= 5 ? 1 : t + 1))}
        className="inline-flex items-center gap-1 rounded border border-border-strong bg-stage px-2 py-1 text-foreground"
      >
        <RefreshCw className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
        <span>Retry</span>
      </button>
    </div>
  );
}

function CronSchedulePicker({ config }: ComponentPreviewProps) {
  const presets = [
    ["0 * * * *", "Hourly"],
    ["0 9 * * *", "Daily 9am"],
    ["0 9 * * 1", "Weekly Mon"],
  ] as const;
  const [idx, setIdx] = useState(1);
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % presets.length)}
      className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5 font-mono text-[9.5px]"
    >
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <Clock className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        <span>{presets[idx]![0]}</span>
      </span>
      <span style={{ color: a }}>{presets[idx]![1]}</span>
    </button>
  );
}

function ImportDiffSummary({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid w-64 grid-cols-3 divide-x divide-border rounded-xl border border-border-strong bg-surface py-2.5 text-center font-mono">
      <div>
        <span className="block text-sm font-bold tabular-nums" style={{ color: a }}>+128</span>
        <span className="block text-[7.5px] text-muted-foreground uppercase">New</span>
      </div>
      <div>
        <span className="block text-sm font-bold text-warning tabular-nums">~14</span>
        <span className="block text-[7.5px] text-muted-foreground uppercase">Update</span>
      </div>
      <div>
        <span className="block text-sm font-bold text-danger tabular-nums">−3</span>
        <span className="block text-[7.5px] text-muted-foreground uppercase">Skip</span>
      </div>
    </div>
  );
}

function PivotAxisDropzone({ config }: ComponentPreviewProps) {
  const [swapped, setSwapped] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-dashed border-border-strong bg-stage p-2.5 font-mono text-[9px]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Rows3 className="h-3 w-3" aria-hidden="true" />
          Axes
        </span>
        <button type="button" onClick={() => setSwapped((s) => !s)} style={{ color: a }} className="uppercase">
          Swap
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-center text-foreground">
        <span className="rounded bg-surface px-2 py-1">{swapped ? "Col: Month" : "Row: Region"}</span>
        <span className="rounded bg-surface px-2 py-1">{swapped ? "Row: Region" : "Col: Month"}</span>
      </div>
    </div>
  );
}

export const DATA_OPS_PREVIEWS: PreviewMap = {
  "dop-query-builder": QueryConditionBuilder,
  "dop-csv-column-mapper": CsvColumnMapper,
  "dop-bulk-rename-row": BulkRenameRow,
  "dop-saved-view-tabs": SavedViewTabs,
  "dop-range-histogram": RangeHistogramFilter,
  "dop-schema-check-card": SchemaCheckCard,
  "dop-webhook-retry-row": WebhookRetryRow,
  "dop-cron-schedule-picker": CronSchedulePicker,
  "dop-import-diff-summary": ImportDiffSummary,
  "dop-pivot-axis-dropzone": PivotAxisDropzone,
};
