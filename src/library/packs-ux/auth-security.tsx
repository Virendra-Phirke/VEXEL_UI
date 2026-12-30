"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Laptop,
  Plus,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";
import { copyTextSafe } from "@/lib/utils";

const RECOVERY_CODES = ["VX4A-91KM", "Q8L2-77RP", "N3D5-44TW", "H6J9-28ZB"] as const;

function RecoveryCodesGrid({ config }: ComponentPreviewProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
          Backup Codes
        </span>
        <span className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            aria-pressed={revealed}
            aria-label={revealed ? "Hide recovery codes" : "Reveal recovery codes"}
            className="flux-press inline-flex h-6 w-6 items-center justify-center rounded border border-border-strong bg-stage text-foreground"
          >
            {revealed ? <EyeOff className="h-3 w-3" aria-hidden="true" /> : <Eye className="h-3 w-3" aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-live="polite"
            onClick={() => {
              void copyTextSafe(RECOVERY_CODES.join("\n")).then((ok) => {
                if (!ok) return;
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1200);
              });
            }}
            aria-label="Copy backup codes"
            className="flux-press inline-flex h-6 w-6 items-center justify-center rounded border border-border-strong bg-stage text-foreground"
          >
            {copied ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
          </button>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {RECOVERY_CODES.map((code) => (
          <span
            key={code}
            style={revealed ? { borderColor: `${a}55` } : undefined}
            className="rounded border border-border bg-stage px-2 py-1 text-center font-mono text-[9px] tracking-[0.08em] text-foreground tabular-nums"
          >
            {revealed ? code : "••••-••••"}
          </span>
        ))}
      </div>
    </div>
  );
}

function SessionDeviceRow({ config }: ComponentPreviewProps) {
  const [revoked, setRevoked] = useState(false);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-stage text-foreground">
          {revoked ? <Smartphone className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" /> : <Laptop className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[10.5px] font-medium text-foreground">MacBook Pro · Chrome</p>
          <p className="font-mono text-[8.5px] text-muted-foreground">
            {revoked ? "Session revoked" : "Active · 2m ago"}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRevoked((r) => !r)}
        aria-pressed={revoked}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8.5px] font-medium text-foreground uppercase"
      >
        {revoked ? "Restore" : "Revoke"}
      </button>
    </div>
  );
}

function ScopedApiKeyReveal({ config }: ComponentPreviewProps) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  const fullKey = "vx_live_94kd7e2mQ1x8";
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
          <KeyRound className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          Production Key
        </span>
        <span className="rounded-full border border-border bg-stage px-1.5 py-0.5 font-mono text-[8px] text-muted-foreground uppercase">
          read:ui
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="min-w-0 flex-1 truncate rounded-md border border-border bg-stage px-2 py-1 font-mono text-[9.5px] text-foreground tabular-nums">
          {shown ? fullKey : "vx_live_••••••••••••"}
        </span>
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-pressed={shown}
          aria-label={shown ? "Mask API key" : "Reveal API key"}
          className="flux-press flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-strong bg-stage text-foreground"
        >
          {shown ? <EyeOff className="h-3 w-3" aria-hidden="true" /> : <Eye className="h-3 w-3" aria-hidden="true" />}
        </button>
        <button
          type="button"
          aria-live="polite"
          onClick={() => {
            void copyTextSafe(fullKey).then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            });
          }}
          aria-label="Copy API key"
          className="flux-press flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-strong bg-stage text-foreground"
        >
          {copied ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

function PasskeyManagerCard({ config }: ComponentPreviewProps) {
  const [status, setStatus] = useState<"idle" | "verifying" | "verified">("idle");
  const a = nextAccent(config, "#52c48c");
  const cycle = () =>
    setStatus((s) => (s === "idle" ? "verifying" : s === "verifying" ? "verified" : "idle"));
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center gap-2.5">
        <span
          style={{
            borderColor: status === "verified" ? a : undefined,
            transform: status === "verifying" ? "scale(0.94)" : "scale(1)",
            transition: "transform 180ms cubic-bezier(0.23,1,0.32,1), border-color 180ms ease",
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-stage"
        >
          <Fingerprint className="h-4 w-4" style={{ color: status === "verified" ? a : "var(--muted-foreground)" }} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[10.5px] font-medium text-foreground">Touch ID Passkey</p>
          <p className="font-mono text-[8.5px] text-muted-foreground">
            {status === "idle" ? "Ready to verify" : status === "verifying" ? "Checking enclave…" : "Verified today"}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={cycle}
        style={status === "verified" ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
        className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8.5px] font-medium text-foreground uppercase"
      >
        {status === "idle" ? "Test" : status === "verifying" ? "Pass" : "Done"}
      </button>
    </div>
  );
}

function PasswordPolicyChecklist({ config }: ComponentPreviewProps) {
  const [pw, setPw] = useState("Vexel#9");
  const a = nextAccent(config, "#52c48c");
  const rules = [
    { label: "8+ chars", ok: pw.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(pw) },
    { label: "Number", ok: /\d/.test(pw) },
    { label: "Symbol", ok: /[^A-Za-z0-9]/.test(pw) },
  ];
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <input
        type="text"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        aria-label="Test password strength"
        className="h-7 w-full rounded-md border border-border-strong bg-stage px-2 font-mono text-[10px] text-foreground focus:border-signal focus:outline-none"
      />
      <div className="grid grid-cols-2 gap-1.5">
        {rules.map((rule) => (
          <span key={rule.label} className="inline-flex items-center gap-1.5 font-mono text-[8.5px] text-muted-foreground">
            <span
              style={rule.ok ? { backgroundColor: a } : undefined}
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-border-strong bg-stage"
              aria-hidden="true"
            >
              {rule.ok && <Check className="h-2.5 w-2.5" style={{ color: contrastInk(a) }} />}
            </span>
            <span className={rule.ok ? "text-foreground" : "text-muted-foreground"}>{rule.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function IpAllowlistChips({ config }: ComponentPreviewProps) {
  const [ips, setIps] = useState(["10.0.14.0/24", "172.16.4.8"]);
  const a = nextAccent(config, "#8fa2ff");
  const addSample = () => {
    const next = "192.168.1.0/24";
    setIps((prev) => (prev.includes(next) ? prev : [...prev, next]));
  };
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-muted-foreground uppercase">IP Allowlist</span>
        <button
          type="button"
          onClick={addSample}
          aria-label="Add CIDR range"
          className="flux-press inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground"
        >
          <Plus className="h-2.5 w-2.5" style={{ color: a }} aria-hidden="true" />
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {ips.map((ip) => (
          <span key={ip} className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8.5px] text-foreground tabular-nums">
            <span>{ip}</span>
            <button
              type="button"
              onClick={() => setIps((prev) => prev.filter((item) => item !== ip))}
              aria-label={`Remove ${ip}`}
              className="text-muted-foreground hover:text-danger"
            >
              <X className="h-2.5 w-2.5" aria-hidden="true" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

const SSO_PROVIDERS = ["SAML", "OIDC", "Google", "GitHub"] as const;

function SsoProviderGrid({ config }: ComponentPreviewProps) {
  const [selected, setSelected] = useState<(typeof SSO_PROVIDERS)[number]>("SAML");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid w-64 grid-cols-2 gap-1.5 rounded-xl border border-border-strong bg-surface p-2.5">
      {SSO_PROVIDERS.map((name) => {
        const active = selected === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => setSelected(name)}
            aria-pressed={active}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press rounded-lg border border-border-strong bg-stage px-3 py-2 font-mono text-[9.5px] font-medium text-foreground transition-colors"
          >
            {name} SSO
          </button>
        );
      })}
    </div>
  );
}

function RolePermissionMatrix({ config }: ComponentPreviewProps) {
  const [perms, setPerms] = useState<Record<string, boolean>>({
    "Read:Editor": true,
    "Write:Editor": true,
    "Admin:Editor": false,
  });
  const a = nextAccent(config, "#52c48c");
  const rows = ["Read", "Write", "Admin"] as const;
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground uppercase">
        <span>Scope</span>
        <span>Editor Role</span>
      </div>
      {rows.map((row) => {
        const key = `${row}:Editor`;
        const on = perms[key] === true;
        return (
          <div key={row} className="flex items-center justify-between rounded-md border border-border bg-stage px-2.5 py-1.5">
            <span className="text-[10px] font-medium text-foreground">{row}</span>
            <button
              type="button"
              onClick={() => setPerms((p) => ({ ...p, [key]: !on }))}
              aria-pressed={on}
              style={on ? { backgroundColor: a, color: contrastInk(a) } : undefined}
              className="flux-press rounded-full border border-border-strong bg-surface px-2 py-0.5 font-mono text-[8px] font-semibold uppercase"
            >
              {on ? "Allow" : "Deny"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

function AuditLogEntryRow({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-64 overflow-hidden rounded-xl border border-border-strong bg-surface">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span style={{ backgroundColor: a }} className="h-2 w-2 shrink-0 rounded-full" aria-hidden="true" />
          <span className="truncate font-mono text-[9.5px] font-medium text-foreground">token.rotated</span>
        </span>
        <ChevronDown
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="border-t border-border bg-stage px-3 py-2 font-mono text-[8.5px] leading-relaxed text-muted-foreground">
          actor: mira@vexel.ui · ip: 10.4.22.9 · status: 200
        </div>
      )}
    </div>
  );
}

function SecurityScoreBar({ config }: ComponentPreviewProps) {
  const [checks, setChecks] = useState([true, true, false]);
  const a = nextAccent(config, "#52c48c");
  const b = nextSecondary(config, "#e3b261");
  const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  const labels = ["MFA", "SSO", "Audit Export"] as const;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: score === 100 ? a : b }} aria-hidden="true" />
          Posture Score
        </span>
        <span className="font-mono text-[10px] font-semibold text-foreground tabular-nums">{score}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: score === 100 ? a : b,
            transform: `scaleX(${score / 100})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
      <div className="flex items-center gap-1.5">
        {labels.map((label, idx) => {
          const on = checks[idx] === true;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
              style={on ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
              className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] font-medium text-foreground"
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const AUTH_SECURITY_PREVIEWS: PreviewMap = {
  "sec-2fa-recovery-codes": RecoveryCodesGrid,
  "sec-session-device-row": SessionDeviceRow,
  "sec-api-key-reveal": ScopedApiKeyReveal,
  "sec-passkey-manager": PasskeyManagerCard,
  "sec-password-policy": PasswordPolicyChecklist,
  "sec-ip-allowlist-chip": IpAllowlistChips,
  "sec-sso-provider-grid": SsoProviderGrid,
  "sec-permission-matrix": RolePermissionMatrix,
  "sec-audit-log-entry": AuditLogEntryRow,
  "sec-security-score-bar": SecurityScoreBar,
};
