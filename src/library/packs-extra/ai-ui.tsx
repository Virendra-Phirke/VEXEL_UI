"use client";

import { useState } from "react";
import { Check, ChevronDown, Mic, Paperclip, Send, Sparkles, Square, ThumbsDown, ThumbsUp, X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function PromptComposer({ config }: ComponentPreviewProps) {
  const [text, setText] = useState("");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-1.5 rounded-xl border border-border-strong bg-surface p-2">
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything…" className="min-w-0 flex-1 bg-transparent text-[10px] text-foreground focus:outline-none" />
      <button type="button" aria-label="Send prompt" style={{ backgroundColor: a, color: contrastInk(a) }} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg">
        <Send className="h-3 w-3" />
      </button>
    </div>
  );
}

function ModelSelectorPill({ config }: ComponentPreviewProps) {
  const models = ["Flash", "Pro", "Think"];
  const [i, setI] = useState(1);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setI((v) => (v + 1) % models.length)} style={{ borderColor: a }} className="inline-flex items-center gap-1.5 rounded-full border bg-surface px-3 py-1 font-mono text-[10px] text-foreground">
      <Sparkles style={{ color: a }} className="h-3 w-3" />
      <span>{models[i]}</span>
      <ChevronDown className="h-3 w-3 text-muted-foreground" />
    </button>
  );
}

function ToolCallRow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-48 items-center justify-between rounded-lg border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-foreground">search_docs(&ldquo;motion&rdquo;)</span>
      <Check style={{ color: a }} className="h-3 w-3" />
    </div>
  );
}

function ToolApprovalGate({ config }: ComponentPreviewProps) {
  const [state, setState] = useState<"wait" | "ok" | "no">("wait");
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-48 space-y-2 rounded-lg border border-border-strong bg-surface p-2.5">
      <div className="font-mono text-[8px] text-muted-foreground">{state === "wait" ? "Allow run_build?" : state === "ok" ? "Approved" : "Denied"}</div>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => setState("ok")} style={{ backgroundColor: a, color: contrastInk(a) }} className="flex-1 rounded px-2 py-1 text-[9px] font-semibold">Allow</button>
        <button type="button" onClick={() => setState("no")} className="flex-1 rounded border border-border-strong px-2 py-1 text-[9px] text-foreground">Deny</button>
      </div>
    </div>
  );
}

function InlineCitationChip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <span className="text-[10px] text-foreground">
      Composite only{" "}
      <span style={{ backgroundColor: `${a}28`, color: a }} className="inline-flex h-4 items-center rounded px-1 font-mono text-[8px] font-bold">1</span>
    </span>
  );
}

function ReasoningTrace({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="w-48 rounded-lg border border-border-strong bg-stage p-2 text-left">
      <span className="flex items-center justify-between font-mono text-[9px]"><span style={{ color: a }}>Thought · 1.2s</span><ChevronDown className="h-3 w-3 text-muted-foreground" /></span>
      {open && <span className="mt-1 block text-[8px] text-muted-foreground">Checked types & CSS rules.</span>}
    </button>
  );
}

function TokenStreamMeter({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 space-y-1 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Tokens</span><span style={{ color: a }}>84 / s</span></div>
      <div className="h-1.5 rounded bg-border-strong"><div style={{ backgroundColor: a, width: "68%" }} className="h-full rounded" /></div>
    </div>
  );
}

function VoiceWaveInput({ config }: ComponentPreviewProps) {
  const [rec, setRec] = useState(true);
  const a = nextAccent(config, "#fb7185");
  return (
    <button type="button" onClick={() => setRec((v) => !v)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5">
      <Mic style={{ color: rec ? a : undefined }} className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="flex items-center gap-0.5">{[8, 14, 10, 16, 7].map((h, i) => <span key={i} style={{ height: `${rec ? h : 4}px`, backgroundColor: a }} className="w-0.5 rounded-full transition-transform" />)}</span>
    </button>
  );
}

function AIBlobAvatar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div style={{ background: `radial-gradient(circle at 35% 30%, var(--foreground), ${a} 65%)`, animation: "vx-next-float-y 2600ms ease-in-out infinite" }} className="vx-next-anim h-12 w-12 rounded-full shadow-lg" />
  );
}

function SuggestedPromptChips({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {["Summarize", "Refactor", "Test"].map((c, i) => (
        <span key={c} style={{ borderColor: i === 0 ? a : undefined }} className="rounded-full border border-border-strong bg-surface px-2.5 py-0.5 font-mono text-[9px] text-foreground">{c}</span>
      ))}
    </div>
  );
}

function DiffReviewPanel({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-48 overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-[8px]">
      <div className="border-b border-border bg-surface px-2 py-1 text-muted-foreground">layout.tsx</div>
      <div className="bg-danger/12 px-2 py-0.5 text-danger">- oldProp</div>
      <div style={{ color: a }} className="bg-success/12 px-2 py-0.5">+ newProp</div>
    </div>
  );
}

function ContextAttachPill({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-2.5 py-1 font-mono text-[9px]">
      <Paperclip style={{ color: a }} className="h-3 w-3" />
      <span className="text-foreground">spec.md</span>
      <X className="h-2.5 w-2.5 text-muted-foreground" />
    </div>
  );
}

function AgentStatusIsland({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3.5 py-1.5 font-mono text-[9px] text-foreground shadow">
      <span style={{ backgroundColor: a, animation: "vx-next-flicker 1200ms infinite" }} className="vx-next-anim h-2 w-2 rounded-full" />
      <span>Thinking…</span>
    </div>
  );
}

function StopRegenPair({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f06464");
  return (
    <div className="flex gap-1.5">
      <span className="inline-flex items-center gap-1 rounded border border-border-strong bg-surface px-2.5 py-1 text-[9px] text-foreground"><Square style={{ color: a }} className="h-2.5 w-2.5" /> Stop</span>
      <span className="rounded border border-border-strong bg-stage px-2.5 py-1 text-[9px] text-muted-foreground">Retry</span>
    </div>
  );
}

function ConfidenceScoreBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-40 space-y-1 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Confidence</span><span style={{ color: a }}>94%</span></div>
      <div className="h-1.5 rounded bg-border-strong"><span style={{ backgroundColor: a, width: "94%" }} className="block h-full rounded" /></div>
    </div>
  );
}

function MemoryPinCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ borderLeftColor: a }} className="w-44 rounded-r border border-l-2 border-border-strong bg-surface p-2 text-left">
      <div className="font-mono text-[7px] uppercase" style={{ color: a }}>Saved memory</div>
      <div className="text-[9px] text-foreground">Prefers strict TS</div>
    </div>
  );
}

function ArtifactPreviewTile({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2 rounded-lg border border-border-strong bg-surface p-2">
      <span style={{ backgroundColor: `${a}25`, color: a }} className="flex h-8 w-8 items-center justify-center rounded font-mono text-[9px] font-bold">TSX</span>
      <div className="min-w-0 text-left">
        <div className="truncate text-[10px] font-semibold text-foreground">Button.tsx</div>
        <div className="font-mono text-[8px] text-muted-foreground">42 lines</div>
      </div>
    </div>
  );
}

function CostEstimateStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] tabular-nums">
      <span className="text-muted-foreground">1.2k tok</span>
      <span style={{ color: a }}>$0.004</span>
    </div>
  );
}

function SystemPromptBox({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-48 rounded-lg border border-border-strong bg-stage p-2 text-left">
      <div style={{ color: a }} className="font-mono text-[7px] uppercase">System</div>
      <div className="mt-0.5 text-[9px] text-muted-foreground">Answer concisely in TypeScript.</div>
    </div>
  );
}

function StreamingSkeleton({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5">
      <span style={{ backgroundColor: `${a}30`, animation: "vx-next-flicker 1100ms infinite" }} className="vx-next-anim block h-2 w-full rounded" />
      <span style={{ backgroundColor: `${a}22`, animation: "vx-next-flicker 1100ms 200ms infinite" }} className="vx-next-anim block h-2 w-3/4 rounded" />
    </div>
  );
}

function MultiTurnBubble({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-48 space-y-1 text-[8px]">
      <div className="ml-auto w-28 rounded-lg px-2 py-1 text-foreground" style={{ backgroundColor: `${a}28` }}>Add dark mode</div>
      <div className="w-36 rounded-lg bg-surface px-2 py-1 text-muted-foreground">Added 4 light presets.</div>
    </div>
  );
}

function CitationPopover({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-surface p-2 text-left shadow">
      <div style={{ color: a }} className="font-mono text-[8px]">docs.vexel.ui</div>
      <div className="text-[9px] text-foreground">GPU Composite Spec</div>
    </div>
  );
}

function SafetyGuardBanner({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ borderColor: `${a}66`, backgroundColor: `${a}16` }} className="w-48 rounded-lg border px-2.5 py-1.5 font-mono text-[8px] text-foreground">
      Guardrail active · PII masked
    </div>
  );
}

function LatencyTraceRow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center gap-2 font-mono text-[8px]">
      <span className="text-muted-foreground">TTFT</span>
      <span className="h-1 flex-1 rounded bg-border-strong"><span style={{ backgroundColor: a, width: "28%" }} className="block h-full rounded" /></span>
      <span className="text-foreground">140ms</span>
    </div>
  );
}

function PromptHistoryChip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1 rounded border border-border-strong bg-surface px-2.5 py-1 font-mono text-[9px]">
      <span style={{ color: a }}>↺</span>
      <span className="text-foreground">Last 5 prompts</span>
    </div>
  );
}

function JsonSchemaCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-stage p-2 font-mono text-[8px]">
      <span style={{ color: a }}>{"{ "}</span><span className="text-foreground">&ldquo;ok&rdquo;: true</span><span style={{ color: a }}>{" }"}</span>
    </div>
  );
}

function FunctionArgsRow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2 py-1 font-mono text-[8px]">
      <span style={{ color: a }}>radius:</span>
      <span className="text-foreground">12px</span>
    </div>
  );
}

function FeedbackThumbsRow({ config }: ComponentPreviewProps) {
  const [pick, setPick] = useState<"up" | "down" | null>(null);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex gap-1.5">
      <button type="button" onClick={() => setPick("up")} aria-label="Thumbs up" style={{ borderColor: pick === "up" ? a : undefined }} className="rounded border border-border-strong bg-surface p-1.5 text-foreground"><ThumbsUp className="h-3.5 w-3.5" /></button>
      <button type="button" onClick={() => setPick("down")} aria-label="Thumbs down" className="rounded border border-border-strong bg-surface p-1.5 text-muted-foreground"><ThumbsDown className="h-3.5 w-3.5" /></button>
    </div>
  );
}

function EvalBenchmarkStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-surface px-2.5 py-1.5 font-mono text-[9px]">
      <span className="text-muted-foreground">Eval</span>
      <span style={{ color: a }} className="font-bold">98.4% pass</span>
    </div>
  );
}

function SlashCmdTrigger({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-stage px-3 py-1 font-mono text-[10px]">
      <kbd style={{ color: a }} className="rounded bg-surface px-1">/</kbd>
      <span className="text-foreground">commands</span>
    </div>
  );
}

export const AI_UI_PREVIEWS: PreviewMap = {
  "ai-prompt-composer": PromptComposer,
  "ai-model-selector": ModelSelectorPill,
  "ai-tool-call-row": ToolCallRow,
  "ai-tool-approval-gate": ToolApprovalGate,
  "ai-inline-citation": InlineCitationChip,
  "ai-reasoning-trace": ReasoningTrace,
  "ai-token-stream-meter": TokenStreamMeter,
  "ai-voice-wave-input": VoiceWaveInput,
  "ai-blob-avatar": AIBlobAvatar,
  "ai-suggested-prompts": SuggestedPromptChips,
  "ai-diff-review-panel": DiffReviewPanel,
  "ai-context-attach": ContextAttachPill,
  "ai-status-island": AgentStatusIsland,
  "ai-stop-regen-pair": StopRegenPair,
  "ai-confidence-bar": ConfidenceScoreBar,
  "ai-memory-pin-card": MemoryPinCard,
  "ai-artifact-tile": ArtifactPreviewTile,
  "ai-cost-estimate": CostEstimateStrip,
  "ai-system-prompt": SystemPromptBox,
  "ai-streaming-skeleton": StreamingSkeleton,
  "ai-multi-turn-bubble": MultiTurnBubble,
  "ai-citation-popover": CitationPopover,
  "ai-safety-banner": SafetyGuardBanner,
  "ai-latency-trace": LatencyTraceRow,
  "ai-prompt-history": PromptHistoryChip,
  "ai-json-schema-card": JsonSchemaCard,
  "ai-function-args": FunctionArgsRow,
  "ai-feedback-thumbs": FeedbackThumbsRow,
  "ai-eval-benchmark": EvalBenchmarkStrip,
  "ai-slash-trigger": SlashCmdTrigger,
};
