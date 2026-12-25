"use client";

import { useState, type ComponentType } from "react";
import { AlertTriangle, Check, Copy, Eye, EyeOff, GitBranch, GitCommit, Package, Play, Terminal } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function CodeSnippetBox({ config }: ComponentPreviewProps) {
  const [copied, setCopied] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex items-center justify-between border-b border-border px-2.5 py-1 text-muted-foreground">
        <span>index.ts</span>
        <button type="button" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 900); }} aria-label="Copy snippet" className="text-foreground">
          {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
        </button>
      </div>
      <div className="px-2.5 py-2 text-foreground"><span style={{ color: accent }}>export</span> const fx = 1;</div>
    </div>
  );
}

function CodeTabbedSwitcher({ config }: ComponentPreviewProps) {
  const [tab, setTab] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const cmds = ["npm i vexel-ui", "pnpm add vexel-ui", "bun add vexel-ui"];
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex border-b border-border">
        {["npm", "pnpm", "bun"].map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)} style={{ color: tab === i ? accent : "var(--muted-foreground)", borderBottomColor: tab === i ? accent : "transparent" }} className="border-b-2 px-2.5 py-1">
            {t}
          </button>
        ))}
      </div>
      <div className="px-2.5 py-2 text-foreground">$ {cmds[tab]}</div>
    </div>
  );
}

function CodeDiffHunk() {
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[8.5px]">
      <div className="bg-surface-elevated px-2 py-0.5 text-muted-foreground">@@ -12,2 +12,2 @@</div>
      <div className="bg-danger/12 px-2 py-0.5 text-danger">- return null;</div>
      <div className="bg-success/12 px-2 py-0.5 text-success">+ return &lt;Stage /&gt;;</div>
    </div>
  );
}

function CodeTerminalPrompt({ config }: ComponentPreviewProps) {
  const [ran, setRan] = useState(false);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <button type="button" onClick={() => setRan((r) => !r)} className="w-48 rounded border border-border-strong bg-stage p-2.5 text-left font-mono text-[9px]">
      <span className="flex items-center gap-1.5 text-foreground"><Terminal style={{ color: accent }} className="h-3 w-3" /><span>$ next build</span></span>
      <span className="mt-1 block text-muted-foreground">{ran ? "✓ Compiled in 3.2s" : "Click to run…"}</span>
    </button>
  );
}

function CodeCliStepProgress({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  const steps = [["Install", true], ["Typecheck", true], ["Build", false]] as const;
  return (
    <div className="w-44 space-y-1 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      {steps.map(([label, done]) => (
        <div key={label} className="flex items-center gap-2">
          <span style={{ color: done ? accent : "var(--muted-foreground)" }}>{done ? "✓" : "○"}</span>
          <span className={done ? "text-foreground" : "text-muted-foreground"}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function CodeCopyCommandBar({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded-full border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <span className="truncate text-foreground"><span style={{ color: accent }}>$</span> npx vexel init</span>
      <button type="button" onClick={() => { setOk(true); setTimeout(() => setOk(false), 900); }} aria-label="Copy command">
        {ok ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3 text-muted-foreground" />}
      </button>
    </div>
  );
}

function CodeJsonTreeNode({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      <button type="button" onClick={() => setOpen((o) => !o)} className="text-foreground">
        {open ? "▾" : "▸"} <span style={{ color: accent }}>&quot;motion&quot;</span>: {open ? "{" : "{…}"}
      </button>
      {open && <div className="pl-3 text-muted-foreground">&quot;fps&quot;: <span className="text-amber-300">60</span></div>}
      {open && <div className="text-foreground">{"}"}</div>}
    </div>
  );
}

function CodeYamlBlock({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-0.5 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      <div><span style={{ color: accent }}>runtime:</span> <span className="text-foreground">edge</span></div>
      <div><span style={{ color: accent }}>regions:</span> <span className="text-success">[iad1, fra1]</span></div>
      <div><span style={{ color: accent }}>cache:</span> <span className="text-amber-300">true</span></div>
    </div>
  );
}

function CodeEnvMasked() {
  const [vis, setVis] = useState(false);
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[8.5px]">
      <span className="truncate text-foreground">API_KEY=<span className="text-muted-foreground">{vis ? "fx_live_92x" : "•••••••••"}</span></span>
      <button type="button" onClick={() => setVis((v) => !v)} aria-label="Reveal env value" className="text-muted-foreground hover:text-foreground">
        {vis ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
      </button>
    </div>
  );
}

function CodeRegexHighlight({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-muted-foreground">/^</span>
      <span style={{ backgroundColor: `${accent}28`, color: accent }} className="rounded px-0.5">[a-z0-9-]+</span>
      <span className="text-muted-foreground">$/</span>
      <span className="ml-1.5 text-amber-300">gi</span>
    </div>
  );
}

function CodeHttpBadges() {
  return (
    <div className="flex gap-1.5 font-mono text-[9px] font-medium">
      <span className="rounded bg-success/15 px-2 py-1 text-success">200 OK</span>
      <span className="rounded bg-amber-400/15 px-2 py-1 text-amber-300">304</span>
      <span className="rounded bg-danger/15 px-2 py-1 text-danger">401</span>
    </div>
  );
}

function CodeCurlCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px] leading-relaxed">
      <div><span style={{ color: accent }}>curl</span> -X GET \</div>
      <div className="pl-2 text-success">https://vexel.ui/api/health</div>
    </div>
  );
}

function CodeRestMethodRow() {
  return (
    <div className="flex w-48 items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px]">
      <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-bold text-amber-300">POST</span>
      <span className="truncate text-foreground">/v1/exports</span>
    </div>
  );
}

function CodeGraphqlPreview({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#f472b6");
  return (
    <div className="w-48 space-y-0.5 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <div><span style={{ color: accent }}>query</span> {"{"}</div>
      <div className="pl-2 text-foreground">preset(id: <span className="text-success">&quot;fx1&quot;</span>)</div>
      <div>{"}"}</div>
    </div>
  );
}

function CodeSqlSchemaBlock({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-0.5 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <div><span style={{ color: accent }}>TABLE</span> projects (</div>
      <div className="pl-2 text-muted-foreground">id <span className="text-foreground">uuid PK</span></div>
      <div>);</div>
    </div>
  );
}

function CodeTsInterface({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-0.5 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <div><span style={{ color: accent }}>interface</span> Config {"{"}</div>
      <div className="pl-2 text-foreground">seed: <span className="text-success">number</span>;</div>
      <div>{"}"}</div>
    </div>
  );
}

function CodeCommitHashPill({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
      <GitCommit style={{ color: accent }} className="h-3 w-3" aria-hidden="true" />
      <span className="text-foreground">8f4e2a1</span>
      <span className="text-muted-foreground">feat(engine)</span>
    </div>
  );
}

function CodeBranchNode({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <GitBranch style={{ color: accent }} className="h-3 w-3" aria-hidden="true" />
      <span className="text-foreground">main</span>
      <span className="text-muted-foreground">←</span>
      <span style={{ color: accent }}>feat/ui</span>
    </div>
  );
}

function CodeMergeConflictSplit() {
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[8px]">
      <div className="bg-signal/15 px-2 py-0.5 text-signal">&lt;&lt;&lt;&lt; HEAD: ease-out</div>
      <div className="border-y border-border px-2 py-0.5 text-muted-foreground">====</div>
      <div className="bg-success/15 px-2 py-0.5 text-success">&gt;&gt;&gt;&gt; feat: spring</div>
    </div>
  );
}

function CodeStackTraceLine() {
  return (
    <div className="w-48 rounded border border-danger/40 bg-danger/10 p-2 font-mono text-[8.5px]">
      <div className="font-medium text-danger">TypeError: invalid seed</div>
      <div className="mt-0.5 text-muted-foreground">at prng.ts:14:9</div>
    </div>
  );
}

function CodeConsoleLogRow() {
  const [idx, setIdx] = useState(0);
  const levels = [["INFO", "#8fa2ff", "Compiled 1,440 items"], ["WARN", "#e0ad52", "Cache miss"], ["ERR", "#f06464", "Timeout 5s"]] as const;
  const cur = levels[idx]!;
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % levels.length)} className="flex w-48 items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span style={{ color: cur[1] }}>[{cur[0]}]</span>
      <span className="truncate text-foreground">{cur[2]}</span>
    </button>
  );
}

function CodeErrorBoundaryPlate() {
  return (
    <div className="flex w-48 items-center gap-2 rounded border border-danger/40 bg-stage px-2.5 py-2">
      <AlertTriangle className="h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
      <div className="min-w-0 text-[9px]">
        <span className="block font-medium text-foreground">Preview crashed</span>
        <span className="font-mono text-muted-foreground">Boundary isolated</span>
      </div>
    </div>
  );
}

function CodeBuildTimerChip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <span style={{ backgroundColor: accent }} className="h-2 w-2 rounded-full" />
      <span className="text-foreground">PASS</span>
      <span className="text-muted-foreground tabular-nums">3.84s</span>
    </div>
  );
}

function CodePkgVersionBadge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex overflow-hidden rounded border border-border-strong font-mono text-[9px]">
      <span className="inline-flex items-center gap-1 bg-stage px-2 py-1 text-foreground"><Package className="h-3 w-3" />next</span>
      <span style={{ backgroundColor: accent }} className="px-2 py-1 font-medium text-[#0a0b0e]">16.5.3</span>
    </div>
  );
}

function CodeAuditScoreRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[9px]">
      <span className="text-foreground">Vulnerabilities</span>
      <span className="rounded bg-success/15 px-1.5 py-0.5 text-success">0 critical</span>
    </div>
  );
}

function CodeChecksumPill() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8.5px]">
      <span className="text-muted-foreground">SHA256</span>
      <span className="text-foreground">a94f…e821</span>
    </div>
  );
}

function CodeJwtSegments() {
  return (
    <div className="w-48 break-all rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <span className="text-rose-400">eyJhbGc</span>.<span className="text-violet-400">eyJzdWIi</span>.<span className="text-cyan-400">SflKxwRJ</span>
    </div>
  );
}

function CodeUuidCopyRow({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => { setOk(true); setTimeout(() => setOk(false), 900); }} className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[8px]">
      <span className="text-foreground">7d9a-41b2-9c0e</span>
      <span style={{ color: ok ? "#34d399" : accent }}>{ok ? "Copied" : "Copy"}</span>
    </button>
  );
}

function CodeBase64Preview() {
  return (
    <div className="w-48 space-y-1 rounded border border-border-strong bg-stage p-2 font-mono text-[8.5px]">
      <div className="text-muted-foreground">RAW: <span className="text-foreground">vexel-ui</span></div>
      <div className="text-muted-foreground">B64: <span className="text-signal">Zmx1eC11aQ==</span></div>
    </div>
  );
}

function CodeHexDumpStrip() {
  return (
    <div className="w-48 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[8.5px] text-success">
      0000: 56 45 58 45 4C 20 55 49 <span className="text-muted-foreground">|VEXEL UI|</span>
    </div>
  );
}

function CodeMacroSnippet({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span style={{ color: accent }}>@keyframes</span> <span className="text-foreground">fx-pop</span> {"{ … }"}
    </div>
  );
}

function CodeMarkdownSplit({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid w-48 grid-cols-2 divide-x divide-border overflow-hidden rounded border border-border-strong bg-stage">
      <div className="p-2 font-mono text-[8px] text-muted-foreground"># **Vexel**</div>
      <div className="p-2 text-[10px] font-semibold" style={{ color: accent }}>Vexel</div>
    </div>
  );
}

function CodeFoldGutter({ config }: ComponentPreviewProps) {
  const [fold, setFold] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setFold((f) => !f)} className="w-48 rounded border border-border-strong bg-stage p-2 text-left font-mono text-[8.5px]">
      <span style={{ color: accent }} className="mr-1.5">1 {fold ? "▸" : "▾"}</span>
      <span className="text-foreground">function render() {fold ? "{ … }" : "{"}</span>
      {!fold && <span className="block pl-5 text-muted-foreground">2 draw(ctx);</span>}
    </button>
  );
}

function CodeLineHighlight({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[8.5px]">
      <div className="px-2 py-0.5 text-muted-foreground">8  const a = 1;</div>
      <div style={{ backgroundColor: `${accent}20`, borderLeftColor: accent }} className="border-l-2 px-2 py-0.5 text-foreground">9  const fps = 60;</div>
      <div className="px-2 py-0.5 text-muted-foreground">10 return a * fps;</div>
    </div>
  );
}

function CodeMatchSearchBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px]">
      <span className="text-foreground">scaleX</span>
      <span style={{ color: accent }} className="tabular-nums">2 of 14</span>
    </div>
  );
}

function CodeMinimapStrip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex w-14 flex-col gap-1 rounded border border-border-strong bg-stage p-1.5">
      {[0.7, 0.4, 0.9, 0.6, 0.8, 0.35, 0.75, 0.5].map((w, i) => (
        <span key={i} style={{ width: `${Math.round(w * 100)}%`, backgroundColor: i === 2 || i === 3 ? accent : "var(--border-strong)" }} className="h-1 rounded-full" />
      ))}
    </div>
  );
}

function CodeReplLine({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setDone((d) => !d)} className="w-48 rounded border border-border-strong bg-stage p-2 text-left font-mono text-[9px]">
      <span className="flex items-center justify-between">
        <span className="text-foreground">&gt; 2 ** 8</span>
        <Play style={{ color: accent }} className="h-2.5 w-2.5" />
      </span>
      <span className="mt-1 block text-success">{done ? "← 256" : "← run"}</span>
    </button>
  );
}

function CodeTestResultRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <span className="text-success">✓ library.test.ts</span>
      <span className="text-muted-foreground tabular-nums">1,440 passed</span>
    </div>
  );
}

function CodeCoverageMeter() {
  return (
    <div className="w-48 space-y-1.5 rounded border border-border-strong bg-stage px-2.5 py-2 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-foreground">Coverage</span><span className="text-success tabular-nums">94.2%</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ transform: "scaleX(0.94)", transformOrigin: "left" }} className="block h-full w-full bg-success" />
      </div>
    </div>
  );
}

function CodeLintDiagnostic() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-amber-400/40 bg-amber-400/10 px-2.5 py-2 font-mono text-[8.5px]">
      <span className="text-amber-300">no-unused-vars</span>
      <span className="text-muted-foreground">L42:7</span>
    </div>
  );
}

export const CODE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "code-snippet-box": CodeSnippetBox,
  "code-tabbed-switcher": CodeTabbedSwitcher,
  "code-diff-hunk": CodeDiffHunk,
  "code-terminal-prompt": CodeTerminalPrompt,
  "code-cli-step-progress": CodeCliStepProgress,
  "code-copy-command-bar": CodeCopyCommandBar,
  "code-json-tree-node": CodeJsonTreeNode,
  "code-yaml-block": CodeYamlBlock,
  "code-env-masked": CodeEnvMasked,
  "code-regex-highlight": CodeRegexHighlight,
  "code-http-badges": CodeHttpBadges,
  "code-curl-card": CodeCurlCard,
  "code-rest-method-row": CodeRestMethodRow,
  "code-graphql-preview": CodeGraphqlPreview,
  "code-sql-schema-block": CodeSqlSchemaBlock,
  "code-ts-interface": CodeTsInterface,
  "code-commit-hash-pill": CodeCommitHashPill,
  "code-branch-node": CodeBranchNode,
  "code-merge-conflict-split": CodeMergeConflictSplit,
  "code-stack-trace-line": CodeStackTraceLine,
  "code-console-log-row": CodeConsoleLogRow,
  "code-error-boundary-plate": CodeErrorBoundaryPlate,
  "code-build-timer-chip": CodeBuildTimerChip,
  "code-pkg-version-badge": CodePkgVersionBadge,
  "code-audit-score-row": CodeAuditScoreRow,
  "code-checksum-pill": CodeChecksumPill,
  "code-jwt-segments": CodeJwtSegments,
  "code-uuid-copy-row": CodeUuidCopyRow,
  "code-base64-preview": CodeBase64Preview,
  "code-hex-dump-strip": CodeHexDumpStrip,
  "code-macro-snippet": CodeMacroSnippet,
  "code-markdown-split": CodeMarkdownSplit,
  "code-fold-gutter": CodeFoldGutter,
  "code-line-highlight": CodeLineHighlight,
  "code-match-search-bar": CodeMatchSearchBar,
  "code-minimap-strip": CodeMinimapStrip,
  "code-repl-line": CodeReplLine,
  "code-test-result-row": CodeTestResultRow,
  "code-coverage-meter": CodeCoverageMeter,
  "code-lint-diagnostic": CodeLintDiagnostic,
};
