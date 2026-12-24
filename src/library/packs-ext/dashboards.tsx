"use client";

import { useState, type ComponentType } from "react";
import { AlertCircle, Bell, ChevronDown, Clock, Cpu, Globe, HardDrive, Home, Key, Search, Wrench } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function DashSidebarItem({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ backgroundColor: `${accent}18`, borderColor: `${accent}50` }} className="flex w-44 items-center gap-2 rounded-md border px-2.5 py-1.5 text-[11px] font-medium text-foreground">
      <Home style={{ color: accent }} className="h-3.5 w-3.5" /><span>Overview</span>
    </div>
  );
}

function DashCollapsibleNav({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-1.5 text-[10px]">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-1.5 py-1 text-foreground">
        <span>Workspace</span><ChevronDown style={{ color: accent }} className={`h-3 w-3 transition-transform ${open ? "" : "-rotate-90"}`} />
      </button>
      {open && <div className="mt-1 space-y-0.5 pl-3 text-[9px] text-muted-foreground"><div>Billing</div><div>Members</div></div>}
    </div>
  );
}

function DashWorkspaceSwitcher({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center justify-between rounded-md border border-border-strong bg-stage px-2.5 py-1.5">
      <span className="inline-flex items-center gap-2">
        <span style={{ backgroundColor: accent }} className="flex h-5 w-5 items-center justify-center rounded font-mono text-[9px] font-bold text-[#0a0b0e]">F</span>
        <span className="text-[11px] font-medium text-foreground">Vexel Studio</span>
      </span>
      <ChevronDown className="h-3 w-3 text-muted-foreground" />
    </div>
  );
}

function DashOrgMenu() {
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 text-[10px]">
      <span className="text-foreground">Acme Corp</span>
      <span className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[8px] text-muted-foreground">TEAM</span>
    </div>
  );
}

function DashBellBadge() {
  const [n, setN] = useState(3);
  return (
    <button type="button" onClick={() => setN((c) => (c === 0 ? 3 : 0))} aria-label="Clear notifications" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground">
      <Bell className="h-4 w-4" />
      {n > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#c82e2e] font-mono text-[8px] font-bold text-[#fafaf9] tabular-nums">{n}</span>}
    </button>
  );
}

function DashUnreadFilter({ config }: ComponentPreviewProps) {
  const [unread, setUnread] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 rounded-full border border-border-strong bg-stage p-0.5 font-mono text-[9px]">
      <button type="button" onClick={() => setUnread(false)} style={{ backgroundColor: !unread ? accent : "transparent", color: !unread ? contrastInk(accent) : "var(--muted-foreground)" }} className="rounded-full px-3 py-1">All</button>
      <button type="button" onClick={() => setUnread(true)} style={{ backgroundColor: unread ? accent : "transparent", color: unread ? contrastInk(accent) : "var(--muted-foreground)" }} className="rounded-full px-3 py-1">Unread (4)</button>
    </div>
  );
}

function DashSearchTrigger() {
  return (
    <div className="flex w-44 items-center justify-between rounded-full border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5"><Search className="h-3 w-3" /><span>Jump to…</span></span>
      <kbd className="rounded border border-border px-1 font-mono text-[8px]">⌘K</kbd>
    </div>
  );
}

function DashBreadcrumbBar() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[9px]">
      <span className="text-muted-foreground">Home</span><span className="text-border-strong">/</span>
      <span className="text-muted-foreground">Projects</span><span className="text-border-strong">/</span>
      <span className="text-foreground">Vexel</span>
    </div>
  );
}

function DashPageHeader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between border-b border-border pb-2">
      <div>
        <div className="font-serif text-base leading-none text-foreground">Deployments</div>
        <div className="mt-0.5 font-mono text-[8px] text-muted-foreground">Last 24 hours</div>
      </div>
      <span style={{ backgroundColor: accent }} className="rounded px-2 py-1 font-mono text-[8px] font-medium text-[#0a0b0e]">New</span>
    </div>
  );
}

function DashQuickStatStrip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="grid w-48 grid-cols-3 divide-x divide-border rounded border border-border-strong bg-stage text-center font-mono">
      <div className="py-1.5"><div className="text-[10px] text-foreground tabular-nums">12k</div><div className="text-[7px] text-muted-foreground">REQ</div></div>
      <div className="py-1.5"><div style={{ color: accent }} className="text-[10px] tabular-nums">18ms</div><div className="text-[7px] text-muted-foreground">P50</div></div>
      <div className="py-1.5"><div className="text-[10px] text-foreground tabular-nums">0%</div><div className="text-[7px] text-muted-foreground">ERR</div></div>
    </div>
  );
}

function DashMiniHeatmap({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  const lv = [0.2, 0.6, 1, 0.4, 0.8, 0.3, 0.9, 0.5, 0.15, 0.75];
  return (
    <div className="grid grid-cols-5 gap-1 rounded border border-border-strong bg-stage p-2">
      {lv.map((o, i) => <span key={i} style={{ backgroundColor: accent, opacity: o }} className="h-3.5 w-3.5 rounded-[2px]" />)}
    </div>
  );
}

function DashGoalCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 rounded border border-border-strong bg-stage p-2.5">
      <div className="flex justify-between font-mono text-[9px]"><span className="text-foreground">Q4 Goal</span><span style={{ color: accent }} className="tabular-nums">78%</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.78)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function DashPriorityChip() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-danger/40 bg-danger/10 px-2.5 py-1 font-mono text-[9px] text-danger">
      <span className="h-1.5 w-1.5 rounded-full bg-danger" /><span>Urgent · P0</span>
    </span>
  );
}

function DashKanbanCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 rounded-md border border-border-strong bg-stage p-2.5">
      <span style={{ color: accent }} className="font-mono text-[8px]">UI-402</span>
      <div className="text-[11px] font-medium text-foreground">Ship motion pack</div>
      <div className="flex items-center justify-between text-[8px] text-muted-foreground"><span>In Progress</span><span className="h-4 w-4 rounded-full bg-surface-elevated" /></div>
    </div>
  );
}

function DashChecklistBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex w-44 items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span style={{ color: accent }} className="tabular-nums">3/5</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.6)", transformOrigin: "left" }} className="block h-full w-full" />
      </span>
    </div>
  );
}

function DashSubtaskList({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState([true, false]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1 rounded border border-border-strong bg-stage p-2 text-[10px]">
      {["Audit tokens", "Run tests"].map((t, i) => (
        <button key={t} type="button" onClick={() => setDone((p) => p.map((v, j) => (j === i ? !v : v)))} className="flex w-full items-center gap-2 text-left">
          <span style={{ backgroundColor: done[i] ? accent : "transparent", borderColor: accent }} className="h-3 w-3 rounded-xs border" />
          <span className={done[i] ? "text-muted-foreground line-through" : "text-foreground"}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function DashDuePill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[9px] text-amber-300">
      <Clock className="h-3 w-3" /><span>Due in 2d</span>
    </span>
  );
}

function DashTimeTracker({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <span style={{ backgroundColor: on ? accent : "var(--muted-foreground)" }} className="h-2 w-2 rounded-full" />
      <span className="text-foreground tabular-nums">01:42:18</span>
    </button>
  );
}

function DashPomodoroRing({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#f06464");
  const c = 2 * Math.PI * 20;
  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <svg viewBox="0 0 50 50" className="h-14 w-14 -rotate-90" aria-hidden="true">
        <circle cx="25" cy="25" r="20" fill="none" stroke="var(--border)" strokeWidth="4" />
        <circle cx="25" cy="25" r="20" fill="none" stroke={accent} strokeWidth="4" strokeDasharray={c} strokeDashoffset={c * 0.3} strokeLinecap="round" />
      </svg>
      <span className="absolute font-mono text-[9px] text-foreground tabular-nums">18m</span>
    </div>
  );
}

function DashFocusToggle({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} style={{ borderColor: on ? accent : "var(--border-strong)", backgroundColor: on ? `${accent}18` : "var(--stage)" }} className="rounded-full border px-3.5 py-1.5 font-mono text-[9px] text-foreground">
      {on ? "Focus Active" : "Enter Focus"}
    </button>
  );
}

function DashHabitGrid({ config }: ComponentPreviewProps) {
  const [days, setDays] = useState([true, true, false, true, true, false, true]);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex gap-1">
      {days.map((ok, i) => (
        <button key={i} type="button" onClick={() => setDays((d) => d.map((v, j) => (j === i ? !v : v)))} aria-label={`Day ${i + 1}`} style={{ backgroundColor: ok ? accent : "var(--border)" }} className="h-6 w-4 rounded-xs" />
      ))}
    </div>
  );
}

function DashAgendaRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-2">
      <span style={{ backgroundColor: accent }} className="h-6 w-0.5 rounded-full" />
      <div className="text-[10px]">
        <div className="font-medium text-foreground">Release review</div>
        <div className="font-mono text-[8px] text-muted-foreground">14:00 – 14:30</div>
      </div>
    </div>
  );
}

function DashMeetingCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2">
      <span className="text-[10px] font-medium text-foreground">Daily Sync</span>
      <span style={{ backgroundColor: accent }} className="rounded-full px-2.5 py-0.5 font-mono text-[8px] font-medium text-[#0a0b0e]">Join</span>
    </div>
  );
}

function DashRoomDot() {
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <span className="h-2 w-2 rounded-full bg-success" />
      <span>Studio B · Open</span>
    </div>
  );
}

function DashBandwidthBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">TX/RX</span><span style={{ color: accent }} className="tabular-nums">412 GB</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.64)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function DashDeployRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="inline-flex items-center gap-1.5 text-foreground"><span className="h-2 w-2 rounded-full bg-success" />prod-e9a1</span>
      <span className="text-muted-foreground">Ready · 41s</span>
    </div>
  );
}

function DashRegionPing({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <Globe style={{ color: accent }} className="h-3 w-3" />
      <span className="text-foreground">fra1</span>
      <span style={{ color: accent }} className="tabular-nums">12ms</span>
    </div>
  );
}

function DashCpuGauge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2.5 rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[9px]">
      <Cpu style={{ color: accent }} className="h-3.5 w-3.5 shrink-0" />
      <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.38)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
      <span className="text-foreground tabular-nums">38%</span>
    </div>
  );
}

function DashMemorySplit() {
  return (
    <div className="w-44 space-y-1 font-mono text-[8px]">
      <div className="flex justify-between"><span className="text-foreground">RAM</span><span className="text-muted-foreground tabular-nums">11.2 / 16 GB</span></div>
      <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full">
        <span className="w-1/2 bg-signal" /><span className="w-1/5 bg-amber-400" /><span className="flex-1 bg-border" />
      </div>
    </div>
  );
}

function DashDiskArc({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[9px]">
      <HardDrive style={{ color: accent }} className="h-3.5 w-3.5" />
      <span className="text-foreground">NVMe · 64% full</span>
    </div>
  );
}

function DashRxTxSpark({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[8px]">
      <span className="text-success">↓ 84Mb</span>
      <svg viewBox="0 0 40 12" className="h-3 w-10" fill="none" aria-hidden="true">
        <polyline points="0,10 10,6 20,8 30,2 40,4" stroke={accent} strokeWidth="1.5" />
      </svg>
      <span className="text-foreground">↑ 18Mb</span>
    </div>
  );
}

function DashErrorAlert() {
  return (
    <div className="flex w-48 items-center gap-2 rounded border border-danger/40 bg-danger/10 px-2.5 py-1.5 font-mono text-[9px] text-danger">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" /><span>5xx spike on /export</span>
    </div>
  );
}

function DashCronPill({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
      <span style={{ color: accent }}>0 */6 * * *</span><span className="text-muted-foreground">daily</span>
    </span>
  );
}

function DashFlagSwitch({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px]">
      <span className="text-foreground">beta-webgl</span>
      <button type="button" onClick={() => setOn((o) => !o)} aria-label="Toggle feature flag" style={{ backgroundColor: on ? accent : "var(--border)" }} className="h-4 w-7 rounded-full p-0.5">
        <span style={{ transform: on ? "translateX(12px)" : "none", transition: "transform 160ms ease" }} className="block h-3 w-3 rounded-full bg-stage" />
      </button>
    </div>
  );
}

function DashApiKeyRevoke() {
  const [revoked, setRevoked] = useState(false);
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px]">
      <span className="inline-flex items-center gap-1.5 text-foreground"><Key className="h-3 w-3 text-muted-foreground" />{revoked ? "Revoked" : "sk_live_…9x"}</span>
      <button type="button" onClick={() => setRevoked((r) => !r)} className="text-danger">{revoked ? "Undo" : "Revoke"}</button>
    </div>
  );
}

function DashRateBucketBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1 font-mono text-[8px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Rate Limit</span><span className="text-foreground tabular-nums">82/100</span></div>
      <div className="flex gap-0.5">{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <span key={i} style={{ backgroundColor: i < 8 ? accent : "var(--border)" }} className="h-2 flex-1 rounded-xs" />)}</div>
    </div>
  );
}

function DashLogFilter({ config }: ComponentPreviewProps) {
  const [lv, setLv] = useState("ALL");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 font-mono text-[9px]">
      {["ALL", "INFO", "WARN", "ERR"].map((k) => (
        <button key={k} type="button" onClick={() => setLv(k)} style={{ backgroundColor: lv === k ? accent : "var(--stage)", color: lv === k ? contrastInk(accent) : "var(--muted-foreground)" }} className="rounded border border-border-strong px-2 py-1">{k}</button>
      ))}
    </div>
  );
}

function DashIncidentBanner() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-amber-400/40 bg-amber-400/10 px-2.5 py-1.5 font-mono text-[8.5px]">
      <span className="text-amber-300">Degraded EU cache</span><span className="text-muted-foreground">Investigating</span>
    </div>
  );
}

function DashMaintenancePill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] text-amber-300">
      <Wrench className="h-3 w-3" /><span>Window: Sun 02:00 UTC</span>
    </span>
  );
}

function DashHealthDotMatrix() {
  const statuses = [1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1];
  return (
    <div className="flex gap-1 rounded border border-border-strong bg-stage px-2.5 py-2">
      {statuses.map((s, i) => <span key={i} className={`h-5 w-1.5 rounded-xs ${s === 1 ? "bg-success" : "bg-amber-400"}`} />)}
    </div>
  );
}

export const DASHBOARD_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "dash-sidebar-item": DashSidebarItem,
  "dash-collapsible-nav": DashCollapsibleNav,
  "dash-workspace-switcher": DashWorkspaceSwitcher,
  "dash-org-menu": DashOrgMenu,
  "dash-bell-badge": DashBellBadge,
  "dash-unread-filter": DashUnreadFilter,
  "dash-search-trigger": DashSearchTrigger,
  "dash-breadcrumb-bar": DashBreadcrumbBar,
  "dash-page-header": DashPageHeader,
  "dash-quick-stat-strip": DashQuickStatStrip,
  "dash-mini-heatmap": DashMiniHeatmap,
  "dash-goal-card": DashGoalCard,
  "dash-priority-chip": DashPriorityChip,
  "dash-kanban-card": DashKanbanCard,
  "dash-checklist-bar": DashChecklistBar,
  "dash-subtask-list": DashSubtaskList,
  "dash-due-pill": DashDuePill,
  "dash-time-tracker": DashTimeTracker,
  "dash-pomodoro-ring": DashPomodoroRing,
  "dash-focus-toggle": DashFocusToggle,
  "dash-habit-grid": DashHabitGrid,
  "dash-agenda-row": DashAgendaRow,
  "dash-meeting-card": DashMeetingCard,
  "dash-room-dot": DashRoomDot,
  "dash-bandwidth-bar": DashBandwidthBar,
  "dash-deploy-row": DashDeployRow,
  "dash-region-ping": DashRegionPing,
  "dash-cpu-gauge": DashCpuGauge,
  "dash-memory-split": DashMemorySplit,
  "dash-disk-arc": DashDiskArc,
  "dash-rx-tx-spark": DashRxTxSpark,
  "dash-error-alert": DashErrorAlert,
  "dash-cron-pill": DashCronPill,
  "dash-flag-switch": DashFlagSwitch,
  "dash-api-key-revoke": DashApiKeyRevoke,
  "dash-rate-bucket-bar": DashRateBucketBar,
  "dash-log-filter": DashLogFilter,
  "dash-incident-banner": DashIncidentBanner,
  "dash-maintenance-pill": DashMaintenancePill,
  "dash-health-dot-matrix": DashHealthDotMatrix,
};
