"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff, Fingerprint, KeyRound, Mail } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function MagicLinkForm({ config }: ComponentPreviewProps) {
  const [sent, setSent] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3 text-left">
      <div className="flex items-center gap-1.5 font-mono text-[8.5px] text-muted-foreground uppercase">
        <Mail style={{ color: a }} className="h-3 w-3" /> Magic Link
      </div>
      {sent ? (
        <div style={{ color: a }} className="rounded-lg bg-stage px-2.5 py-2 font-mono text-[9px]">
          ✓ Check your inbox
        </div>
      ) : (
        <div className="flex gap-1.5">
          <input type="email" defaultValue="you@studio.dev" aria-label="Email address" className="min-w-0 flex-1 rounded border border-border bg-stage px-2 py-1 text-[9px] text-foreground focus:outline-none" />
          <button type="button" onClick={() => setSent(true)} style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded px-2.5 py-1 text-[9px] font-semibold">Send</button>
        </div>
      )}
    </div>
  );
}

function PasskeyPromptCard({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setOk((v) => !v)}
      className="flex w-52 flex-col items-center gap-2 rounded-xl border border-border-strong bg-surface p-4"
    >
      <span style={{ borderColor: a, boxShadow: ok ? `0 0 18px ${a}44` : "none" }} className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-stage">
        <Fingerprint style={{ color: a }} className="h-6 w-6" />
      </span>
      <span className="font-mono text-[9.5px] font-semibold text-foreground">{ok ? "Passkey Verified" : "Tap to verify passkey"}</span>
    </button>
  );
}

function UsageQuotaMeter({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(72);
  const a = pct >= 85 ? "#f06464" : pct >= 65 ? "#e3b261" : nextAccent(config, "#34d399");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3 font-mono">
      <div className="flex justify-between text-[9px]">
        <span className="text-muted-foreground">API Quota</span>
        <span style={{ color: a }} className="font-bold tabular-nums">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-border-strong"><span style={{ width: `${pct}%`, backgroundColor: a }} className="block h-full rounded-full" /></div>
      <input type="range" min={10} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} aria-label="Simulate quota usage" className="flux-slider" />
    </div>
  );
}

function BillingSavingsSwitch({ config }: ComponentPreviewProps) {
  const [annual, setAnnual] = useState(true);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-56 space-y-2 rounded-xl border border-border-strong bg-surface p-3 text-center">
      <button type="button" onClick={() => setAnnual((v) => !v)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
        <span className={!annual ? "text-foreground" : "text-muted-foreground"}>Monthly</span>
        <span style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded-full px-1.5 py-0.5 text-[7.5px] font-bold">
          {annual ? "−20% YR" : "Switch"}
        </span>
      </button>
      <div className="font-mono text-xl font-bold text-foreground tabular-nums">${annual ? 15 : 19}<span className="text-[10px] font-normal text-muted-foreground">/mo</span></div>
    </div>
  );
}

function ApiKeyManagerRow({ config }: ComponentPreviewProps) {
  const [reveal, setReveal] = useState(false);
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center gap-1.5 rounded-lg border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <KeyRound style={{ color: a }} className="h-3.5 w-3.5 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-foreground">{reveal ? "vx_live_9f3a...88c2" : "vx_live_••••...••••"}</span>
      <button type="button" onClick={() => setReveal((v) => !v)} aria-label="Toggle key visibility" className="text-muted-foreground hover:text-foreground">
        {reveal ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
      </button>
      <button type="button" onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1200); }} aria-label="Copy key" className="text-muted-foreground hover:text-foreground">
        {copied ? <Check style={{ color: a }} className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      </button>
    </div>
  );
}

function TeamRoleRow({ config }: ComponentPreviewProps) {
  const [role, setRole] = useState("Editor");
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span style={{ backgroundColor: a, color: contrastInk(a) }} className="flex h-7 w-7 items-center justify-center rounded-full font-mono text-[9px] font-bold">KL</span>
        <div className="text-left">
          <div className="text-[10px] font-semibold text-foreground">kai@team.dev</div>
          <div className="font-mono text-[8px] text-muted-foreground">Invited</div>
        </div>
      </div>
      <select aria-label="Team member role" value={role} onChange={(e) => setRole(e.target.value)} className="rounded border border-border-strong bg-stage px-1.5 py-1 font-mono text-[8.5px] text-foreground focus:outline-none">
        <option>Owner</option>
        <option>Editor</option>
        <option>Viewer</option>
      </select>
    </div>
  );
}

export const SAAS_PREVIEWS: PreviewMap = {
  "saas-magic-link-form": MagicLinkForm,
  "saas-passkey-prompt": PasskeyPromptCard,
  "saas-usage-quota-meter": UsageQuotaMeter,
  "saas-billing-savings-switch": BillingSavingsSwitch,
  "saas-api-key-row": ApiKeyManagerRow,
  "saas-team-role-row": TeamRoleRow,
};
