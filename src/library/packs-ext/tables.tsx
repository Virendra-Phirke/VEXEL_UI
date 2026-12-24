"use client";

import { useState, type ComponentType } from "react";
import { ArrowDownLeft, ArrowUpDown, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Database, Eye, EyeOff, Folder, FolderOpen, RotateCcw, ShieldCheck, X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function TableSortableHeader({ config }: ComponentPreviewProps) {
  const [dir, setDir] = useState<"asc" | "desc">("asc");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[9px] uppercase">
      <button type="button" onClick={() => setDir((d) => (d === "asc" ? "desc" : "asc"))} className="inline-flex items-center gap-1 text-foreground">
        <span>Name</span>
        <ArrowUpDown style={{ color: accent }} className="h-3 w-3" aria-hidden="true" />
      </button>
      <span className="text-muted-foreground">Status</span>
      <span style={{ color: accent }}>{dir}</span>
    </div>
  );
}

function TableExpandableRow({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-2.5 py-2 text-[11px] text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <ChevronRight style={{ color: accent }} className={`h-3 w-3 transition-transform ${open ? "rotate-90" : ""}`} aria-hidden="true" />
          <span>us-east-1</span>
        </span>
        <span className="font-mono text-[9px] text-success tabular-nums">18ms</span>
      </button>
      {open && (
        <div className="border-t border-border bg-surface/60 px-3 py-1.5 font-mono text-[9px] text-muted-foreground">
          p99: 42ms · load: 0.34
        </div>
      )}
    </div>
  );
}

function TableBulkSelectBar({ config }: ComponentPreviewProps) {
  const [count, setCount] = useState(3);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded-full border border-border-strong bg-stage px-3 py-1.5">
      <span style={{ color: accent }} className="font-mono text-[10px] tabular-nums">{count} sel.</span>
      <div className="flex items-center gap-1.5 font-mono text-[9px]">
        <button type="button" onClick={() => setCount((c) => c + 1)} className="rounded bg-surface-elevated px-2 py-0.5 text-foreground">+1</button>
        <button type="button" onClick={() => setCount(0)} className="rounded px-1.5 py-0.5 text-danger hover:bg-danger/15">Clear</button>
      </div>
    </div>
  );
}

function TableGitDiffLine() {
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex gap-2 bg-danger/12 px-2 py-1 text-danger">
        <span className="opacity-60">14</span><span>- let fps = 30;</span>
      </div>
      <div className="flex gap-2 bg-success/12 px-2 py-1 text-success">
        <span className="opacity-60">14</span><span>+ const fps = 60;</span>
      </div>
    </div>
  );
}

function TableKvPairGrid() {
  return (
    <div className="grid w-48 grid-cols-2 divide-x divide-y divide-border overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <div className="p-2"><span className="block text-muted-foreground">Region</span><span className="text-foreground">iad1</span></div>
      <div className="p-2"><span className="block text-muted-foreground">Engine</span><span className="text-foreground">PG 17</span></div>
      <div className="p-2"><span className="block text-muted-foreground">TLS</span><span className="text-success">v1.3</span></div>
      <div className="p-2"><span className="block text-muted-foreground">Uptime</span><span className="text-foreground tabular-nums">99.98%</span></div>
    </div>
  );
}

function TablePricingRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2 text-[10px]">
      <span className="text-foreground">Workers</span>
      <span className="flex gap-4 font-mono">
        <span className="text-muted-foreground">—</span>
        <Check style={{ color: accent }} className="h-3.5 w-3.5" aria-hidden="true" />
        <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
      </span>
    </div>
  );
}

function TableLeaderboardRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2">
      <span className="inline-flex items-center gap-2">
        <span style={{ backgroundColor: accent }} className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-bold text-[#0a0b0e]">1</span>
        <span className="text-xs font-medium text-foreground">Vexel Engine</span>
      </span>
      <span className="font-mono text-[10px] text-success tabular-nums">+4.2%</span>
    </div>
  );
}

function TableInvoiceLine() {
  return (
    <div className="w-48 rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[10px]">
      <div className="flex justify-between text-foreground">
        <span>PNG Export ×4</span>
        <span className="tabular-nums">$12.00</span>
      </div>
      <div className="mt-1 border-t border-dashed border-border pt-1 flex justify-between text-[8px] text-muted-foreground">
        <span>TAX (8%)</span>
        <span className="tabular-nums">$0.96</span>
      </div>
    </div>
  );
}

function TableAuditStatusRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="rounded bg-success/15 px-1.5 py-0.5 text-success">200</span>
      <span className="text-foreground">POST /deploy</span>
      <span className="text-muted-foreground">2m</span>
    </div>
  );
}

function TablePermissionMatrix({ config }: ComponentPreviewProps) {
  const [perms, setPerms] = useState([true, true, false]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2 text-[10px]">
      <span className="text-foreground">Editor</span>
      <div className="flex gap-2 font-mono text-[9px]">
        {["R", "W", "X"].map((k, i) => (
          <button key={k} type="button" onClick={() => setPerms((p) => p.map((v, j) => (j === i ? !v : v)))} style={{ backgroundColor: perms[i] ? accent : "var(--border)", color: perms[i] ? contrastInk(accent) : "var(--muted-foreground)" }} className="flex h-5 w-5 items-center justify-center rounded-xs font-medium">
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function TableEnvSecretRow() {
  const [show, setShow] = useState(false);
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-foreground">DB_URL</span>
      <span className="text-muted-foreground">{show ? "pg://neon" : "••••••••"}</span>
      <button type="button" onClick={() => setShow((s) => !s)} aria-label="Toggle secret visibility" className="text-muted-foreground hover:text-foreground">
        {show ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
      </button>
    </div>
  );
}

function TablePaginationBar({ config }: ComponentPreviewProps) {
  const [page, setPage] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-1 font-mono text-[10px]">
      <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} aria-label="Previous page" className="flex h-7 w-6 items-center justify-center rounded border border-border bg-stage text-muted-foreground"><ChevronLeft className="h-3 w-3" /></button>
      {[1, 2, 3].map((p) => (
        <button key={p} type="button" onClick={() => setPage(p)} style={{ backgroundColor: page === p ? accent : "var(--stage)", color: page === p ? contrastInk(accent) : "var(--foreground)" }} className="h-7 w-7 rounded border border-border-strong tabular-nums">{p}</button>
      ))}
      <button type="button" onClick={() => setPage((p) => Math.min(3, p + 1))} aria-label="Next page" className="flex h-7 w-6 items-center justify-center rounded border border-border bg-stage text-muted-foreground"><ChevronRight className="h-3 w-3" /></button>
    </div>
  );
}

function TableInlineEditCell({ config }: ComponentPreviewProps) {
  const [text, setText] = useState("Landing Hero");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <input
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}
      aria-label="Editable table cell"
      style={{ caretColor: accent }}
      className="w-44 rounded border border-border-strong bg-stage px-2.5 py-1.5 text-xs text-foreground focus:border-signal focus:outline-none"
    />
  );
}

function TableStickyFooterSum({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex justify-between px-2.5 py-1 text-muted-foreground"><span>Hosting</span><span className="tabular-nums">$20</span></div>
      <div className="flex justify-between px-2.5 py-1 text-muted-foreground"><span>Storage</span><span className="tabular-nums">$8</span></div>
      <div className="flex justify-between border-t border-border-strong bg-surface-elevated px-2.5 py-1.5 text-foreground font-medium">
        <span>Total</span><span style={{ color: accent }} className="tabular-nums">$28</span>
      </div>
    </div>
  );
}

function TableDensitySwitcher({ config }: ComponentPreviewProps) {
  const [tight, setTight] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setTight((t) => !t)} className="w-44 overflow-hidden rounded border border-border-strong bg-stage">
      {["Row A", "Row B"].map((r, i) => (
        <span key={r} style={{ paddingBlock: tight ? "4px" : "9px" }} className={`flex justify-between px-2.5 text-[10px] ${i === 1 ? "border-t border-border" : ""}`}>
          <span className="text-foreground">{r}</span>
          <span style={{ color: accent }} className="font-mono text-[8px]">{tight ? "SM" : "LG"}</span>
        </span>
      ))}
    </button>
  );
}

function TableFilterPillRow({ config }: ComponentPreviewProps) {
  const [chips, setChips] = useState(["Active", "v2.0"]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 flex-wrap items-center gap-1.5 rounded border border-border-strong bg-stage px-2.5 py-1.5">
      {chips.length === 0 ? (
        <button type="button" onClick={() => setChips(["Active", "v2.0"])} style={{ color: accent }} className="font-mono text-[9px]">Restore filters</button>
      ) : (
        chips.map((c) => (
          <button key={c} type="button" onClick={() => setChips((p) => p.filter((x) => x !== c))} className="inline-flex items-center gap-1 rounded-full bg-surface-elevated px-2 py-0.5 font-mono text-[9px] text-foreground">
            <span>{c}</span><X className="h-2.5 w-2.5 text-muted-foreground" />
          </button>
        ))
      )}
    </div>
  );
}

function TableColumnPinHeader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <span style={{ color: accent }} className="shrink-0 border-r border-border-strong bg-surface-elevated px-2.5 py-2 font-medium">ID</span>
      <div className="flex gap-4 overflow-x-auto px-2.5 py-2 text-muted-foreground">
        <span>Name</span><span>CPU</span><span>RAM</span><span>Region</span>
      </div>
    </div>
  );
}

function TableApiEndpointRow() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="inline-flex items-center gap-1.5">
        <span className="rounded bg-signal/20 px-1.5 py-0.5 font-bold text-signal">GET</span>
        <span className="text-foreground">/api/v1</span>
      </span>
      <button type="button" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1000); }} aria-label="Copy endpoint" className="text-muted-foreground hover:text-foreground">
        {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
      </button>
    </div>
  );
}

function TableWebhookDeliveryRow() {
  const attempts = [true, false, true];
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-foreground">evt.paid</span>
      <span className="flex items-center gap-1">
        {attempts.map((ok, i) => (
          <span key={i} className={`h-2 w-2 rounded-full ${ok ? "bg-success" : "bg-danger"}`} />
        ))}
      </span>
    </div>
  );
}

function TableDnsRecordRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span style={{ borderColor: accent, color: accent }} className="rounded border px-1">CNAME</span>
      <span className="text-foreground">edge.app</span>
      <span className="text-muted-foreground">60s</span>
    </div>
  );
}

function TableRoleMatrixRow({ config }: ComponentPreviewProps) {
  const roles = ["Viewer", "Editor", "Owner"];
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground">
        <span style={{ backgroundColor: accent }} className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[8px] font-bold text-[#0a0b0e]">VK</span>
        <span>viren</span>
      </span>
      <button type="button" onClick={() => setIdx((i) => (i + 1) % roles.length)} className="rounded border border-border px-2 py-0.5 font-mono text-[9px] text-muted-foreground hover:text-foreground">
        {roles[idx]} ▾
      </button>
    </div>
  );
}

function TableScheduleSlotRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2.5 rounded border border-border-strong bg-stage p-2">
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">10:00</span>
      <span style={{ backgroundColor: accent }} className="h-6 w-1 rounded-full" />
      <div className="min-w-0 flex-1">
        <span className="block truncate text-[10px] font-medium text-foreground">Design Critique</span>
        <span className="font-mono text-[8px] text-muted-foreground">30 min · Studio</span>
      </div>
    </div>
  );
}

function TableFlightBoardRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-amber-400">FX408</span>
      <span className="text-foreground">SFO → TYO</span>
      <span className="rounded bg-success/15 px-1 text-success">B12</span>
    </div>
  );
}

function TableOrderTrackingRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2.5 rounded border border-border-strong bg-stage p-2">
      <span className="h-7 w-7 shrink-0 rounded bg-surface-elevated" />
      <div className="flex-1 space-y-1">
        <div className="flex justify-between font-mono text-[9px]"><span className="text-foreground">#9041</span><span style={{ color: accent }}>Shipped</span></div>
        <div className="flex gap-0.5"><span style={{ backgroundColor: accent }} className="h-1 flex-1 rounded-full" /><span style={{ backgroundColor: accent }} className="h-1 flex-1 rounded-full" /><span className="h-1 flex-1 rounded-full bg-border" /></div>
      </div>
    </div>
  );
}

function TableTxLedgerRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success"><ArrowDownLeft className="h-3 w-3" /></span>
        <span>Stripe ACH</span>
      </span>
      <span className="font-mono text-[10px] text-success tabular-nums">+$840</span>
    </div>
  );
}

function TableTickerQuoteRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[10px]">
      <span className="font-medium text-foreground">NVDA</span>
      <svg viewBox="0 0 36 14" className="h-3.5 w-9" fill="none" aria-hidden="true">
        <polyline points="0,12 10,8 20,10 30,3 36,5" stroke="#34d399" strokeWidth="1.5" />
      </svg>
      <span className="text-success tabular-nums">+2.4%</span>
    </div>
  );
}

function TableFileTreeRow({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-1.5 text-foreground">
        {open ? <FolderOpen style={{ color: accent }} className="h-3 w-3" /> : <Folder style={{ color: accent }} className="h-3 w-3" />}
        <span>src/engine</span>
      </button>
      {open && <div className="mt-1 pl-4 text-muted-foreground">└─ waves.ts</div>}
    </div>
  );
}

function TableBundleSizeRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1.5 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-foreground">runtime.js</span><span className="text-muted-foreground tabular-nums">12.4 KB</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.36)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function TableIssueTriageRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 text-[10px]">
      <span className="inline-flex items-center gap-1.5">
        <span style={{ backgroundColor: accent }} className="h-2 w-2 rounded-full" />
        <span className="font-mono text-[9px] text-muted-foreground">FLX-192</span>
      </span>
      <span className="truncate px-1.5 text-foreground">Fix DPR clip</span>
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-surface-elevated font-mono text-[7px]">V</span>
    </div>
  );
}

function TableSprintVelocityRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-foreground">Sprint 14</span><span className="text-success tabular-nums">42/45 pts</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.93)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function TableSideDiffRow() {
  return (
    <div className="grid w-48 grid-cols-2 divide-x divide-border overflow-hidden rounded border border-border-strong bg-stage font-mono text-[8px]">
      <div className="bg-danger/10 p-1.5 text-danger">- scale: 1</div>
      <div className="bg-success/10 p-1.5 text-success">+ scale: 2</div>
    </div>
  );
}

function TableJsonNodeRow({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((o) => !o)} className="w-44 rounded border border-border-strong bg-stage px-2.5 py-1.5 text-left font-mono text-[9px]">
      <span style={{ color: accent }}>&quot;canvas&quot;</span>
      <span className="text-muted-foreground">: {open ? "{ w: 1600, h: 900 }" : "{ 2 keys }"}</span>
    </button>
  );
}

function TableCookieSpecRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[8px]">
      <span className="text-foreground">vexel_sess</span>
      <span className="flex gap-1">
        <span className="rounded bg-surface-elevated px-1 py-0.5 text-signal">HttpOnly</span>
        <span className="rounded bg-surface-elevated px-1 py-0.5 text-success">Lax</span>
      </span>
    </div>
  );
}

function TableQuotaUsageRow() {
  return (
    <div className="w-48 space-y-1 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-foreground">Exports</span><span className="text-amber-400 tabular-nums">44/50</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ transform: "scaleX(0.88)", transformOrigin: "left" }} className="block h-full w-full bg-amber-400" />
      </div>
    </div>
  );
}

function TableCursorPageBar({ config }: ComponentPreviewProps) {
  const [win, setWin] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
      <button type="button" onClick={() => setWin((w) => Math.max(0, w - 1))} className="text-muted-foreground hover:text-foreground">← Prev</button>
      <span style={{ color: accent }} className="tabular-nums">{win * 20 + 1}–{win * 20 + 20}</span>
      <button type="button" onClick={() => setWin((w) => w + 1)} className="text-muted-foreground hover:text-foreground">Next →</button>
    </div>
  );
}

function TableCommentFlagRow() {
  const [state, setState] = useState<"ok" | "hide">("ok");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 text-[10px]">
      <span className="text-foreground">{state === "ok" ? "Clean (0.02)" : "Hidden"}</span>
      <div className="flex gap-1">
        <button type="button" onClick={() => setState("ok")} aria-label="Approve" className="rounded bg-success/15 p-1 text-success"><Check className="h-3 w-3" /></button>
        <button type="button" onClick={() => setState("hide")} aria-label="Hide" className="rounded bg-danger/15 p-1 text-danger"><X className="h-3 w-3" /></button>
      </div>
    </div>
  );
}

function TableSeatMapRow({ config }: ComponentPreviewProps) {
  const [taken, setTaken] = useState<number[]>([1]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-2">
      <span className="mr-1 font-mono text-[9px] text-muted-foreground">A</span>
      {[0, 1, 2, 3, 4].map((i) => {
        const active = taken.includes(i);
        return (
          <button key={i} type="button" onClick={() => setTaken((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]))} aria-label={`Seat A${i + 1}`} style={{ backgroundColor: active ? accent : "var(--surface-elevated)", borderColor: active ? accent : "var(--border-strong)", color: active ? contrastInk(accent) : "var(--muted-foreground)" }} className="h-5 w-5 rounded-t border font-mono text-[8px]">
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}

function TableDependencyLicenseRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
        <span>react</span>
      </span>
      <span className="text-muted-foreground">19.3</span>
      <span className="rounded bg-success/15 px-1.5 text-success">MIT</span>
    </div>
  );
}

function TableBackupSnapshotRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <Database style={{ color: accent }} className="h-3 w-3" aria-hidden="true" />
        <span>neon-dev</span>
      </span>
      <span className="inline-flex items-center gap-1 text-muted-foreground">1h <RotateCcw className="h-3 w-3 text-foreground" aria-hidden="true" /></span>
    </div>
  );
}

function TableEmptyTableState({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 flex-col items-center gap-1.5 rounded border border-dashed border-border-strong bg-stage px-3 py-2.5 text-center">
      <ArrowUpRight style={{ color: accent }} className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="text-[10px] text-muted-foreground">No matching rows</span>
    </div>
  );
}

export const TABLE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "table-sortable-header": TableSortableHeader,
  "table-expandable-row": TableExpandableRow,
  "table-bulk-select-bar": TableBulkSelectBar,
  "table-git-diff-line": TableGitDiffLine,
  "table-kv-pair-grid": TableKvPairGrid,
  "table-pricing-row": TablePricingRow,
  "table-leaderboard-row": TableLeaderboardRow,
  "table-invoice-line": TableInvoiceLine,
  "table-audit-status-row": TableAuditStatusRow,
  "table-permission-matrix": TablePermissionMatrix,
  "table-env-secret-row": TableEnvSecretRow,
  "table-pagination-bar": TablePaginationBar,
  "table-inline-edit-cell": TableInlineEditCell,
  "table-sticky-footer-sum": TableStickyFooterSum,
  "table-density-switcher": TableDensitySwitcher,
  "table-filter-pill-row": TableFilterPillRow,
  "table-column-pin-header": TableColumnPinHeader,
  "table-api-endpoint-row": TableApiEndpointRow,
  "table-webhook-delivery-row": TableWebhookDeliveryRow,
  "table-dns-record-row": TableDnsRecordRow,
  "table-role-matrix-row": TableRoleMatrixRow,
  "table-schedule-slot-row": TableScheduleSlotRow,
  "table-flight-board-row": TableFlightBoardRow,
  "table-order-tracking-row": TableOrderTrackingRow,
  "table-tx-ledger-row": TableTxLedgerRow,
  "table-ticker-quote-row": TableTickerQuoteRow,
  "table-file-tree-row": TableFileTreeRow,
  "table-bundle-size-row": TableBundleSizeRow,
  "table-issue-triage-row": TableIssueTriageRow,
  "table-sprint-velocity-row": TableSprintVelocityRow,
  "table-side-diff-row": TableSideDiffRow,
  "table-json-node-row": TableJsonNodeRow,
  "table-cookie-spec-row": TableCookieSpecRow,
  "table-quota-usage-row": TableQuotaUsageRow,
  "table-cursor-page-bar": TableCursorPageBar,
  "table-comment-flag-row": TableCommentFlagRow,
  "table-seat-map-row": TableSeatMapRow,
  "table-dependency-license-row": TableDependencyLicenseRow,
  "table-backup-snapshot-row": TableBackupSnapshotRow,
  "table-empty-table-state": TableEmptyTableState,
};
