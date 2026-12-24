"use client";

import { useState, type ComponentType } from "react";
import { AlertTriangle, Check, Copy, Info, Sparkles, UploadCloud } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function InfoCalloutBanner({ config }: ComponentPreviewProps) {
  const [hidden, setHidden] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  if (hidden) {
    return (
      <button type="button" onClick={() => setHidden(false)} className="font-mono text-[10px] text-muted-foreground uppercase underline">
        Show callout
      </button>
    );
  }
  return (
    <div
      style={{ borderColor: `${accent}66`, backgroundColor: `${accent}14` }}
      className="fx-pop-now flex w-48 items-start gap-2 rounded-md border p-2.5 text-left"
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-foreground">{readStr(config, "label", "GPU Accelerated")}</p>
        <button type="button" onClick={() => setHidden(true)} className="mt-0.5 font-mono text-[9px] text-muted-foreground uppercase hover:text-foreground">
          Dismiss
        </button>
      </div>
    </div>
  );
}

function WarningAlertStrip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div
      style={{ borderColor: `${accent}66`, backgroundColor: `${accent}12` }}
      className="flex w-48 items-center gap-2 rounded-md border px-3 py-2 text-[11px] text-foreground"
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
      <span className="truncate">{readStr(config, "label", "Rate limit near")}</span>
    </div>
  );
}

function DropzoneFrame({ config }: ComponentPreviewProps) {
  const [over, setOver] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onClick={() => setOver((v) => !v)}
      style={{
        borderColor: over ? accent : "var(--border-strong)",
        backgroundColor: over ? `${accent}14` : "var(--stage)",
        transform: over ? "scale(1.02)" : "scale(1)",
        transition: "transform 160ms ease, border-color 160ms ease, background-color 160ms ease",
      }}
      className="flex h-22 w-48 flex-col items-center justify-center gap-1 rounded-lg border border-dashed"
    >
      <UploadCloud className="h-4 w-4" style={{ color: over ? accent : "var(--muted-foreground)" }} aria-hidden="true" />
      <span className="font-mono text-[10px] text-muted-foreground uppercase">Drop JSON</span>
    </button>
  );
}

function EmptyStatePlate({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 rounded-lg border border-dashed border-border-strong bg-stage p-3 text-center">
      <p className="text-xs font-medium text-foreground">No drafts yet</p>
      <span
        style={{ backgroundColor: accent }}
        className="mt-2 inline-block rounded-full px-3 py-0.5 font-mono text-[9px] font-medium uppercase text-[#0a0b0e]"
      >
        Create one
      </span>
    </div>
  );
}

function InlineConsentBar({ config }: ComponentPreviewProps) {
  const [accepted, setAccepted] = useState(false);
  const accent = readStr(config, "accent", "#4ade80");
  return (
    <div className="flex w-48 items-center justify-between gap-2 rounded-full border border-border-strong bg-stage py-1 pr-1 pl-3">
      <span className="font-mono text-[10px] text-muted-foreground">
        {accepted ? "Saved locally" : "Local storage"}
      </span>
      <button
        type="button"
        onClick={() => setAccepted((v) => !v)}
        style={{ backgroundColor: accepted ? accent : "var(--foreground)" }}
        className="fx-press-btn rounded-full px-2.5 py-1 font-mono text-[9px] font-medium text-[#0a0b0e] uppercase"
      >
        {accepted ? "OK" : "Allow"}
      </button>
    </div>
  );
}

function CopyInstallBanner({ config }: ComponentPreviewProps) {
  const [copied, setCopied] = useState(false);
  const cmd = readStr(config, "label", "npm i vexel-ui");
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(cmd);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      }}
      className="fx-press-btn flex w-48 items-center justify-between rounded-md border border-border-strong bg-stage px-3 py-2 font-mono text-[10px] text-foreground"
    >
      <span className="truncate">$ {cmd}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      )}
    </button>
  );
}

function KeyboardHintBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
      <span>Press</span>
      <kbd style={{ borderColor: `${accent}88` }} className="rounded border bg-surface-elevated px-1.5 text-foreground">
        /
      </kbd>
      <span>to search</span>
    </div>
  );
}

function UpgradeNoticeCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      style={{ borderColor: `${accent}55` }}
      className="flex w-48 items-start gap-2 rounded-lg border bg-gradient-to-br from-surface-elevated to-stage p-3"
    >
      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
      <div className="text-left">
        <p className="text-xs font-medium text-foreground">Theme Studio</p>
        <p className="text-[10px] text-muted-foreground">Customize tokens live.</p>
      </div>
    </div>
  );
}

export const CALLOUT_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "info-callout-banner": InfoCalloutBanner,
  "warning-alert-strip": WarningAlertStrip,
  "dropzone-frame": DropzoneFrame,
  "empty-state-plate": EmptyStatePlate,
  "inline-consent-bar": InlineConsentBar,
  "copy-install-banner": CopyInstallBanner,
  "keyboard-hint-bar": KeyboardHintBar,
  "upgrade-notice-card": UpgradeNoticeCard,
};
