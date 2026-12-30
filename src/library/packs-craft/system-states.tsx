"use client";

import { useState } from "react";
import { Check, Clipboard, HardDrive, RefreshCw, Star, Trash2, Undo2, Wifi, WifiOff } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";
import { copyTextSafe } from "@/lib/utils";

function OfflineSyncBanner({ config }: ComponentPreviewProps) {
  const [offline, setOffline] = useState(false);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <span className="inline-flex items-center gap-2 text-[9.5px] font-medium text-foreground">
        {offline ? (
          <WifiOff className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
        ) : (
          <Wifi className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        )}
        {offline ? "Offline · 2 queued" : "Synced live"}
      </span>
      <button
        type="button"
        onClick={() => setOffline((o) => !o)}
        aria-pressed={offline}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {offline ? "Reconnect" : "Simulate"}
      </button>
    </div>
  );
}

function CookieConsentMini({ config }: ComponentPreviewProps) {
  const [choice, setChoice] = useState<"all" | "essential" | null>(null);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <p className="text-[9.5px] text-foreground">
        {choice ? `Saved: ${choice === "all" ? "All cookies" : "Essential only"}` : "Local storage & essential cookies?"}
      </p>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setChoice("essential")}
          className="flux-press flex-1 rounded-full border border-border-strong bg-stage py-1 font-mono text-[8px] text-foreground uppercase"
        >
          Essential
        </button>
        <button
          type="button"
          onClick={() => setChoice("all")}
          style={{ backgroundColor: a, color: contrastInk(a) }}
          className="flux-press flex-1 rounded-full py-1 font-mono text-[8px] font-semibold uppercase"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

function UpdateToastCard({ config }: ComponentPreviewProps) {
  const [updated, setUpdated] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="inline-flex items-center gap-2 font-mono text-[9px] text-foreground">
        <RefreshCw className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        {updated ? "Up to date · v2.4" : "v2.4 ready"}
      </span>
      <button
        type="button"
        onClick={() => setUpdated((u) => !u)}
        style={!updated ? { backgroundColor: a, color: contrastInk(a) } : undefined}
        className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8px] font-semibold uppercase"
      >
        {updated ? "Reset" : "Reload"}
      </button>
    </div>
  );
}

function KeyboardComboChip() {
  const [recording, setRecording] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setRecording((r) => !r)}
      aria-pressed={recording}
      className="flux-press flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5 font-mono text-[9.5px]"
    >
      <span className="text-muted-foreground">{recording ? "Press keys…" : "Command Bar"}</span>
      <span className="rounded border border-border-strong bg-stage px-1.5 py-0.5 text-[8.5px] text-foreground">
        {recording ? "Listening" : "Ctrl + K"}
      </span>
    </button>
  );
}

function StorageQuotaCard({ config }: ComponentPreviewProps) {
  const [cleaned, setCleaned] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  const used = cleaned ? 0.34 : 0.78;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <HardDrive className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          {cleaned ? "3.4 / 10 GB" : "7.8 / 10 GB"}
        </span>
        <button
          type="button"
          onClick={() => setCleaned((c) => !c)}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 text-[8px] text-foreground uppercase"
        >
          {cleaned ? "Restore" : "Clear Cache"}
        </button>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: a,
            transform: `scaleX(${used})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

const MAINT = ["Scheduled", "Active", "Complete"] as const;

function MaintenanceWindowPill() {
  const [idx, setIdx] = useState(0);
  const label = MAINT[idx]!;
  const tone = idx === 0 ? "text-signal" : idx === 1 ? "text-warning" : "text-success";
  return (
    <div className="flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-2 font-mono text-[9px]">
      <span className={`font-semibold uppercase ${tone}`}>Maint · {label}</span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % MAINT.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 text-[8px] text-foreground uppercase"
      >
        Cycle
      </button>
    </div>
  );
}

function RateAppPrompt({ config }: ComponentPreviewProps) {
  const [stars, setStars] = useState(4);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="font-mono text-[9px] text-foreground tabular-nums">{stars} / 5</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Rate ${n} stars`}
            aria-pressed={stars === n}
            onClick={() => setStars(n)}
            className="flux-press p-0.5"
          >
            <Star
              className="h-4 w-4"
              style={{ color: n <= stars ? a : "var(--border-strong)" }}
              fill={n <= stars ? a : "none"}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function UndoActionToast({ config }: ComponentPreviewProps) {
  const [undone, setUndone] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="text-[9.5px] font-medium text-foreground">
        {undone ? "Item restored" : "Draft archived"}
      </span>
      <button
        type="button"
        onClick={() => setUndone((u) => !u)}
        style={{ color: a }}
        className="flux-press inline-flex items-center gap-1 font-mono text-[8.5px] font-semibold uppercase"
      >
        {undone ? <Check className="h-3 w-3" aria-hidden="true" /> : <Undo2 className="h-3 w-3" aria-hidden="true" />}
        {undone ? "Archive" : "Undo"}
      </button>
    </div>
  );
}

function ClipboardStatusBar({ config }: ComponentPreviewProps) {
  const [state, setState] = useState<"Ready" | "Copied">("Ready");
  const a = nextAccent(config, "#52c48c");
  return (
    <button
      type="button"
      aria-live="polite"
      onClick={() => {
        void copyTextSafe("#8FA2FF").then((ok) => {
          if (!ok) return;
          setState("Copied");
          window.setTimeout(() => setState("Ready"), 1400);
        });
      }}
      className="flux-press flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3.5 py-2 font-mono text-[9.5px] text-foreground"
    >
      <span className="inline-flex items-center gap-1.5">
        {state === "Copied" ? (
          <Check className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        ) : (
          <Clipboard className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        <span>{state === "Copied" ? "Token copied" : "Copy hex token"}</span>
      </span>
      <span className="text-muted-foreground">#8FA2FF</span>
    </button>
  );
}

function ConfirmInlineRow() {
  const [armed, setArmed] = useState(false);
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="inline-flex items-center gap-1.5 text-[9.5px] font-medium text-foreground">
        <Trash2 className="h-3.5 w-3.5 text-danger" aria-hidden="true" />
        {armed ? "Are you sure?" : "Delete preset"}
      </span>
      <span className="flex items-center gap-1">
        {armed ? (
          <>
            <button
              type="button"
              onClick={() => setArmed(false)}
              className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
            >
              No
            </button>
            <button
              type="button"
              onClick={() => setArmed(false)}
              className="flux-press rounded-full bg-danger px-2 py-0.5 font-mono text-[8px] font-semibold text-stage uppercase"
            >
              Yes
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setArmed(true)}
            className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-0.5 font-mono text-[8px] text-danger uppercase"
          >
            Delete
          </button>
        )}
      </span>
    </div>
  );
}

export const SYSTEM_STATES_PREVIEWS: PreviewMap = {
  "sys-offline-sync-banner": OfflineSyncBanner,
  "sys-cookie-consent-mini": CookieConsentMini,
  "sys-update-toast-card": UpdateToastCard,
  "sys-keyboard-combo-chip": KeyboardComboChip,
  "sys-storage-quota-card": StorageQuotaCard,
  "sys-maintenance-pill": MaintenanceWindowPill,
  "sys-rate-app-prompt": RateAppPrompt,
  "sys-undo-action-toast": UndoActionToast,
  "sys-clipboard-status-bar": ClipboardStatusBar,
  "sys-confirm-inline-row": ConfirmInlineRow,
};
