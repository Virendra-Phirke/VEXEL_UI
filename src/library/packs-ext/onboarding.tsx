"use client";

import { useState, type ComponentType } from "react";
import { Award, Check, Compass, HelpCircle, Mail, Plug, Rocket, Sparkles, Star, Upload, Users } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function FlowWelcomeCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-stage p-3">
      <Sparkles style={{ color: accent }} className="h-4 w-4" />
      <div className="mt-1.5 font-serif text-sm text-foreground">Welcome to Vexel</div>
      <div className="font-mono text-[8px] text-muted-foreground">Step 1 of 4</div>
    </div>
  );
}

function FlowStepCarousel({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const titles = ["Pick Style", "Tune Motion", "Copy TSX"];
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-2.5 text-center">
      <div className="text-[11px] font-medium text-foreground">{titles[step]}</div>
      <div className="mt-2 flex items-center justify-between">
        <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} style={{ backgroundColor: i === step ? accent : "var(--border)" }} className="h-1.5 w-3 rounded-full" />)}</span>
        <button type="button" onClick={() => setStep((s) => (s + 1) % 3)} style={{ color: accent }} className="font-mono text-[9px]">Next →</button>
      </div>
    </div>
  );
}

function FlowProgressDots({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <button key={i} type="button" onClick={() => setIdx(i)} aria-label={`Step ${i + 1}`} style={{ backgroundColor: i <= idx ? accent : "var(--border-strong)", transform: i === idx ? "scaleX(2.1)" : "scaleX(1)", transition: "transform 180ms ease" }} className="h-2 w-2 rounded-full" />
      ))}
    </div>
  );
}

function FlowSetupChecklist({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="w-44 space-y-1 rounded border border-border-strong bg-stage p-2 text-[9px]">
      {[["Connect repo", true], ["Add theme", true], ["Deploy", false]].map(([t, ok]) => (
        <div key={t as string} className="flex items-center gap-1.5"><span style={{ color: ok ? accent : "var(--muted-foreground)" }}>{ok ? "✓" : "○"}</span><span className={ok ? "text-foreground" : "text-muted-foreground"}>{t}</span></div>
      ))}
    </div>
  );
}

function FlowTourBeacon({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      <span style={{ backgroundColor: accent, animation: "fx-pulse-ring 1.8s infinite" }} className="absolute h-5 w-5 rounded-full opacity-50" />
      <span style={{ backgroundColor: accent }} className="relative h-3 w-3 rounded-full" />
    </div>
  );
}

function FlowHotspotPin({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-2">
      <span style={{ backgroundColor: accent }} className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[9px] font-bold text-[#0a0b0e]">1</span>
      <span className="rounded border border-border-strong bg-stage px-2 py-1 text-[9px] text-foreground">Click to tune</span>
    </div>
  );
}

function FlowCheatCard() {
  return (
    <div className="w-44 space-y-1 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Search</span><kbd className="rounded border border-border px-1">/</kbd></div>
      <div className="flex justify-between"><span className="text-muted-foreground">Theme</span><kbd className="rounded border border-border px-1">⌘T</kbd></div>
    </div>
  );
}

function FlowEmptyInvite({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 flex-col items-center gap-1 rounded border border-dashed border-border-strong bg-stage p-3 text-center">
      <Users style={{ color: accent }} className="h-4 w-4" />
      <span className="text-[10px] text-foreground">No teammates yet</span>
    </div>
  );
}

function FlowConnectTile({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground"><Plug style={{ color: accent }} className="h-3.5 w-3.5" />GitHub</span>
      <span className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-[8px] text-foreground">Connect</span>
    </div>
  );
}

function FlowOauthRow() {
  return (
    <div className="flex w-48 items-center justify-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5 text-[10px] font-medium text-foreground">
      <Compass className="h-3.5 w-3.5 text-signal" /><span>Continue with OpenAuth</span>
    </div>
  );
}

function FlowRoleCards({ config }: ComponentPreviewProps) {
  const [role, setRole] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid w-44 grid-cols-2 gap-1.5">
      {["Designer", "Engineer"].map((r, i) => (
        <button key={r} type="button" onClick={() => setRole(i)} style={{ borderColor: role === i ? accent : "var(--border-strong)", backgroundColor: role === i ? `${accent}18` : "var(--stage)" }} className="rounded border py-2 font-mono text-[9px] text-foreground">{r}</button>
      ))}
    </div>
  );
}

function FlowUseCaseChips({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState<string[]>(["UI"]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex flex-wrap gap-1.5">
      {["UI", "Docs", "SaaS", "Art"].map((c) => (
        <button key={c} type="button" onClick={() => setSel((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))} style={{ borderColor: sel.includes(c) ? accent : "var(--border-strong)", color: sel.includes(c) ? accent : "var(--muted-foreground)" }} className="rounded-full border bg-stage px-2.5 py-1 font-mono text-[9px]">{c}</button>
      ))}
    </div>
  );
}

function FlowGoalSlider({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(12);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Weekly target</span><span style={{ color: accent }} className="tabular-nums">{n} ships</span></div>
      <input type="range" min={1} max={30} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Weekly target" className="flux-slider" />
    </div>
  );
}

function FlowAvatarRing({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderColor: accent }} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed bg-stage font-mono text-[10px] text-foreground">
      +IMG
    </div>
  );
}

function FlowHandleCheck() {
  return (
    <div className="flex w-44 items-center justify-between rounded border border-success/40 bg-stage px-2.5 py-1.5 font-mono text-[9px]">
      <span className="text-foreground">@vexel_ui</span><Check className="h-3 w-3 text-success" />
    </div>
  );
}

function FlowPasswordRules() {
  return (
    <div className="w-44 space-y-0.5 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <div className="text-success">✓ 12+ characters</div>
      <div className="text-muted-foreground">○ One symbol</div>
    </div>
  );
}

function FlowBackupCodesGrid() {
  return (
    <div className="grid w-44 grid-cols-2 gap-1 rounded border border-border-strong bg-stage p-2 font-mono text-[8px] text-foreground tabular-nums">
      <span>4821-90</span><span>7734-12</span><span>6509-88</span><span>1143-56</span>
    </div>
  );
}

function FlowMagicLinkSent({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2 rounded border border-border-strong bg-stage px-3 py-2 text-[10px]">
      <Mail style={{ color: accent }} className="h-4 w-4 shrink-0" />
      <span className="text-foreground">Check your inbox</span>
    </div>
  );
}

function FlowVerifyBox({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1.5 font-mono text-xs">
      {["4", "8", "2", " "].map((d, i) => (
        <span key={i} style={{ borderColor: i === 3 ? accent : "var(--border-strong)" }} className="flex h-9 w-8 items-center justify-center rounded border bg-stage text-foreground">{d}</span>
      ))}
    </div>
  );
}

function FlowTermsToggle({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOk((o) => !o)} className="flex items-center gap-2 text-[10px] text-foreground">
      <span style={{ backgroundColor: ok ? accent : "transparent", borderColor: accent }} className="flex h-4 w-4 items-center justify-center rounded-xs border">{ok && <Check className="h-3 w-3 text-[#0a0b0e]" />}</span>
      <span>Accept terms</span>
    </button>
  );
}

function FlowNpsScale({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(8);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-0.5">
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <button key={v} type="button" onClick={() => setN(v)} style={{ backgroundColor: n === v ? accent : "var(--stage)", color: n === v ? contrastInk(accent) : "var(--muted-foreground)" }} className="h-6 w-6 rounded border border-border-strong font-mono text-[9px] tabular-nums">{v}</button>
      ))}
    </div>
  );
}

function FlowStarPrompt() {
  return (
    <div className="flex items-center gap-1 rounded border border-border-strong bg-stage px-3 py-1.5">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`h-3.5 w-3.5 ${i < 4 ? "fill-amber-400 text-amber-400" : "text-border-strong"}`} />)}
    </div>
  );
}

function FlowMoodScale({ config }: ComponentPreviewProps) {
  const [m, setM] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-2">
      {["Low", "Okay", "Great"].map((lbl, i) => (
        <button key={lbl} type="button" onClick={() => setM(i)} style={{ borderColor: m === i ? accent : "var(--border-strong)", color: m === i ? accent : "var(--muted-foreground)" }} className="rounded-full border bg-stage px-2.5 py-1 font-mono text-[9px]">{lbl}</button>
      ))}
    </div>
  );
}

function FlowSuccessSeal() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1.5 font-mono text-[10px] text-success">
      <Check className="h-3.5 w-3.5" /><span>All set</span>
    </div>
  );
}

function FlowMilestoneCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex w-44 items-center gap-2.5 rounded border border-border-strong bg-stage p-2.5">
      <Award style={{ color: accent }} className="h-5 w-5 shrink-0" />
      <div className="text-[10px]"><div className="font-medium text-foreground">100 Exports</div><div className="font-mono text-[8px] text-muted-foreground">Unlocked today</div></div>
    </div>
  );
}

function FlowReferralBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[8.5px]">
      <span className="truncate text-muted-foreground">vexel.ui/r/vk9</span>
      <span style={{ color: accent }}>Copy</span>
    </div>
  );
}

function FlowInviteChips() {
  return (
    <div className="flex flex-wrap gap-1">
      {["a@vexel.ui", "b@vexel.ui"].map((e) => <span key={e} className="rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8.5px] text-foreground">{e}</span>)}
    </div>
  );
}

function FlowTeamSizePills({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 font-mono text-[9px]">
      {["1", "2–10", "11–50", "50+"].map((s, i) => (
        <button key={s} type="button" onClick={() => setIdx(i)} style={{ backgroundColor: idx === i ? accent : "var(--stage)", color: idx === i ? contrastInk(accent) : "var(--foreground)" }} className="rounded border border-border-strong px-2 py-1">{s}</button>
      ))}
    </div>
  );
}

function FlowImportTile({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 flex-col items-center gap-1 rounded border border-dashed border-border-strong bg-stage p-2.5 text-[9px] text-muted-foreground">
      <Upload style={{ color: accent }} className="h-4 w-4" /><span>Drop JSON config</span>
    </div>
  );
}

function FlowMigrationBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1 font-mono text-[8px]">
      <div className="flex justify-between"><span className="text-foreground">Migrating…</span><span style={{ color: accent }}>68%</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.68)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function FlowChangelogCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-2.5">
      <span style={{ color: accent }} className="font-mono text-[8px]">NEW · v2.4</span>
      <div className="mt-0.5 text-[10px] text-foreground">+500 UI components</div>
    </div>
  );
}

function FlowWhatsNewDot({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 text-[10px] text-foreground">
      <span style={{ backgroundColor: accent }} className="h-2 w-2 rounded-full" /><span>Updates</span>
    </div>
  );
}

function FlowTipBanner({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderLeftColor: accent }} className="w-48 border-l-2 bg-stage px-2.5 py-2 text-[9px] text-muted-foreground">
      Tip: Press <kbd className="text-foreground">/</kbd> to search fast.
    </div>
  );
}

function FlowHelpDrawer() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" /><span>Need a hand?</span>
    </div>
  );
}

function FlowShortcutBar() {
  return (
    <div className="flex gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[8.5px] text-muted-foreground">
      <span><kbd className="text-foreground">↑↓</kbd> Move</span>
      <span><kbd className="text-foreground">↵</kbd> Open</span>
      <span><kbd className="text-foreground">Esc</kbd> Close</span>
    </div>
  );
}

function FlowCommandToast({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center justify-between rounded-md border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <span className="text-foreground">Saved theme</span><span style={{ color: accent }}>Undo</span>
    </div>
  );
}

function FlowEmptyChart() {
  return (
    <div className="flex h-12 w-44 items-end gap-1.5 rounded border border-dashed border-border-strong bg-stage p-2">
      {[0.3, 0.5, 0.4, 0.65, 0.45].map((h, i) => <span key={i} style={{ transform: `scaleY(${h})`, transformOrigin: "bottom" }} className="h-full flex-1 rounded-xs bg-border" />)}
    </div>
  );
}

function FlowSampleToggle({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] text-foreground">
      <span style={{ backgroundColor: on ? accent : "var(--border)" }} className="h-2 w-2 rounded-full" />
      <span>Sample data: {on ? "ON" : "OFF"}</span>
    </button>
  );
}

function FlowReadyPlate({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded-md border border-border-strong bg-stage px-3 py-2 text-[10px] font-medium text-foreground">
      <Rocket style={{ color: accent }} className="h-4 w-4" /><span>Ready to ship</span>
    </div>
  );
}

function FlowSkipButton() {
  return (
    <button type="button" className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase underline-offset-4 hover:text-foreground hover:underline">
      Skip setup →
    </button>
  );
}

export const ONBOARDING_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "flow-welcome-card": FlowWelcomeCard,
  "flow-step-carousel": FlowStepCarousel,
  "flow-progress-dots": FlowProgressDots,
  "flow-setup-checklist": FlowSetupChecklist,
  "flow-tour-beacon": FlowTourBeacon,
  "flow-hotspot-pin": FlowHotspotPin,
  "flow-cheat-card": FlowCheatCard,
  "flow-empty-invite": FlowEmptyInvite,
  "flow-connect-tile": FlowConnectTile,
  "flow-oauth-row": FlowOauthRow,
  "flow-role-cards": FlowRoleCards,
  "flow-use-case-chips": FlowUseCaseChips,
  "flow-goal-slider": FlowGoalSlider,
  "flow-avatar-ring": FlowAvatarRing,
  "flow-handle-check": FlowHandleCheck,
  "flow-password-rules": FlowPasswordRules,
  "flow-backup-codes-grid": FlowBackupCodesGrid,
  "flow-magic-link-sent": FlowMagicLinkSent,
  "flow-verify-box": FlowVerifyBox,
  "flow-terms-toggle": FlowTermsToggle,
  "flow-nps-scale": FlowNpsScale,
  "flow-star-prompt": FlowStarPrompt,
  "flow-mood-scale": FlowMoodScale,
  "flow-success-seal": FlowSuccessSeal,
  "flow-milestone-card": FlowMilestoneCard,
  "flow-referral-bar": FlowReferralBar,
  "flow-invite-chips": FlowInviteChips,
  "flow-team-size-pills": FlowTeamSizePills,
  "flow-import-tile": FlowImportTile,
  "flow-migration-bar": FlowMigrationBar,
  "flow-changelog-card": FlowChangelogCard,
  "flow-whats-new-dot": FlowWhatsNewDot,
  "flow-tip-banner": FlowTipBanner,
  "flow-help-drawer": FlowHelpDrawer,
  "flow-shortcut-bar": FlowShortcutBar,
  "flow-command-toast": FlowCommandToast,
  "flow-empty-chart": FlowEmptyChart,
  "flow-sample-toggle": FlowSampleToggle,
  "flow-ready-plate": FlowReadyPlate,
  "flow-skip-button": FlowSkipButton,
};
