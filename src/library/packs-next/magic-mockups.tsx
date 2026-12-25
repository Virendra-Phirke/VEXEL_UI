"use client";

import { useState } from "react";
import { Calendar, Mail, MapPin, MessageSquare, Music, Play, Search, Terminal, Video } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function PhoneNotchFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex h-28 w-16 flex-col items-center rounded-2xl border-2 border-border-strong bg-stage p-1.5">
      <span className="h-1.5 w-6 rounded-full bg-border-strong" />
      <div style={{ backgroundColor: `${a}25` }} className="mt-2 w-full flex-1 rounded-lg" />
    </div>
  );
}

function AndroidPillFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex h-28 w-16 flex-col items-center rounded-xl border-2 border-border-strong bg-stage p-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
      <div style={{ backgroundColor: `${a}22` }} className="mt-1.5 w-full flex-1 rounded" />
      <span className="mt-1 h-0.5 w-5 rounded-full bg-foreground/40" />
    </div>
  );
}

function TabletLandscapeShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex h-24 w-40 items-center gap-1.5 rounded-xl border-2 border-border-strong bg-stage p-2">
      <span className="h-4 w-0.5 rounded-full bg-border-strong" />
      <div style={{ backgroundColor: `${a}20` }} className="h-full flex-1 rounded-md" />
    </div>
  );
}

function DesktopMonitorMockup({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex flex-col items-center">
      <div className="h-20 w-36 rounded-md border-2 border-border-strong bg-stage p-1.5">
        <div style={{ backgroundColor: `${a}22` }} className="h-full w-full rounded-xs" />
      </div>
      <span className="h-2.5 w-6 bg-border-strong" />
      <span className="h-1 w-14 rounded-full bg-border-strong" />
    </div>
  );
}

function BrowserTabbedWindow({ config }: ComponentPreviewProps) {
  const [tab, setTab] = useState(0);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-stage">
      <div className="flex items-center gap-1 border-b border-border bg-surface px-2 pt-1.5">
        {["Home", "Docs"].map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)} style={{ borderColor: tab === i ? a : "transparent", color: tab === i ? a : undefined }} className="rounded-t border-b-2 px-2 py-0.5 font-mono text-[8px] text-muted-foreground">
            {t}
          </button>
        ))}
      </div>
      <div className="px-3 py-4 font-mono text-[9px] text-foreground">{tab === 0 ? "Overview pane" : "API docs pane"}</div>
    </div>
  );
}

function SafariAddressBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-stage">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-2 py-1.5">
        <span className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-danger/70" /><span className="h-1.5 w-1.5 rounded-full bg-border-strong" /><span className="h-1.5 w-1.5 rounded-full bg-success/70" /></span>
        <span style={{ borderColor: `${a}55` }} className="flex-1 truncate rounded border bg-stage px-1.5 py-0.5 text-center font-mono text-[8px] text-muted-foreground">vexel.ui</span>
      </div>
      <div className="h-10 px-3 py-2 font-mono text-[8px] text-foreground/75">Secure preview</div>
    </div>
  );
}

function TerminalReplayWindow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-2 py-1 text-muted-foreground"><Terminal className="h-2.5 w-2.5" style={{ color: a }} /> zsh</div>
      <div className="space-y-0.5 p-2">
        <div className="text-foreground">$ npm run build</div>
        <div style={{ color: a }}>✓ 173 pages ready</div>
      </div>
    </div>
  );
}

function HeroVideoDialogPlate({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <span style={{ borderColor: a, color: a }} className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-surface shadow">
        <Play className="ml-0.5 h-4 w-4" />
      </span>
    </div>
  );
}

function SplitCodeWindow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid h-24 w-44 grid-cols-2 overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-[8px]">
      <div className="border-r border-border p-2 text-muted-foreground">index.tsx</div>
      <div style={{ color: a }} className="p-2">Preview</div>
    </div>
  );
}

function WatchFaceShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="flex flex-col items-center">
      <span className="h-2 w-8 rounded-t bg-border-strong" />
      <div style={{ borderColor: a }} className="flex h-16 w-14 flex-col items-center justify-center rounded-2xl border-2 bg-stage font-mono">
        <span className="text-xs font-bold text-foreground">10:09</span>
        <span style={{ color: a }} className="text-[7px]">MON</span>
      </div>
      <span className="h-2 w-8 rounded-b bg-border-strong" />
    </div>
  );
}

function FoldableDualScreen({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex h-24 w-36 overflow-hidden rounded-lg border-2 border-border-strong bg-stage">
      <div style={{ backgroundColor: `${a}20` }} className="flex-1" />
      <span className="w-[2px] bg-border-strong" />
      <div className="flex-1 bg-surface" />
    </div>
  );
}

function CameraViewfinderFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f06464");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-md border border-border-strong bg-stage">
      <span style={{ borderColor: a }} className="h-4 w-4 border-t-2 border-l-2 absolute top-2 left-2" />
      <span style={{ borderColor: a }} className="h-4 w-4 border-t-2 border-r-2 absolute top-2 right-2" />
      <span style={{ borderColor: a }} className="h-4 w-4 border-b-2 border-l-2 absolute bottom-2 left-2" />
      <span style={{ borderColor: a }} className="h-4 w-4 border-b-2 border-r-2 absolute bottom-2 right-2" />
      <span style={{ color: a }} className="inline-flex items-center gap-1 font-mono text-[8px]"><Video className="h-3 w-3" /> REC</span>
    </div>
  );
}

function PodcastDeckShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center gap-2.5 rounded-lg border border-border-strong bg-surface p-2.5">
      <span style={{ backgroundColor: `${a}25`, color: a }} className="flex h-9 w-9 items-center justify-center rounded"><Music className="h-4 w-4" /></span>
      <div className="flex-1 space-y-1">
        <div className="h-1.5 w-20 rounded bg-foreground/70" />
        <div className="h-1 w-full rounded bg-border-strong"><span style={{ backgroundColor: a }} className="block h-full w-2/3 rounded" /></div>
      </div>
    </div>
  );
}

function ChatThreadFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 rounded-lg border border-border-strong bg-stage p-2.5 text-[8px]">
      <div className="flex items-center gap-1 text-muted-foreground"><MessageSquare className="h-2.5 w-2.5" /> Thread</div>
      <div className="w-28 rounded bg-surface px-2 py-1 text-foreground">Hey, ready?</div>
      <div style={{ backgroundColor: `${a}28` }} className="ml-auto w-24 rounded px-2 py-1 text-foreground">Ship it!</div>
    </div>
  );
}

function KanbanMiniFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="grid h-24 w-44 grid-cols-3 gap-1.5 rounded-lg border border-border-strong bg-stage p-2">
      {["Todo", "Doing", "Done"].map((col, i) => (
        <div key={col} className="space-y-1 rounded bg-surface p-1">
          <div className="font-mono text-[7px] text-muted-foreground">{col}</div>
          <span style={{ backgroundColor: i === 1 ? a : undefined }} className="block h-3 rounded-xs bg-border-strong" />
          <span className="block h-3 rounded-xs bg-border" />
        </div>
      ))}
    </div>
  );
}

function CalendarAppShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-40 rounded-lg border border-border-strong bg-stage p-2">
      <div className="mb-1.5 flex items-center gap-1 font-mono text-[8px] text-muted-foreground"><Calendar className="h-2.5 w-2.5" style={{ color: a }} /> Dec</div>
      <div className="grid grid-cols-7 gap-0.5">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ backgroundColor: i === 9 ? a : undefined }} className="h-2.5 rounded-[2px] bg-surface" />
        ))}
      </div>
    </div>
  );
}

function EmailComposerShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 rounded-lg border border-border-strong bg-surface p-2.5 text-[8px]">
      <div className="flex items-center gap-1 border-b border-border pb-1 text-muted-foreground"><Mail className="h-2.5 w-2.5" style={{ color: a }} /> New message</div>
      <div className="text-foreground">Subject: Release notes</div>
      <div className="h-1.5 w-24 rounded bg-border-strong" />
    </div>
  );
}

function MapPinCardFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(var(--border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--border-strong) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
      <MapPin style={{ color: a }} className="relative h-5 w-5" />
    </div>
  );
}

function DashboardKioskFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex h-24 w-44 gap-1.5 rounded-lg border border-border-strong bg-stage p-2">
      <div className="w-8 rounded bg-surface" />
      <div className="grid flex-1 grid-rows-2 gap-1.5">
        <div style={{ borderColor: `${a}66` }} className="rounded border bg-surface" />
        <div className="rounded bg-surface" />
      </div>
    </div>
  );
}

function EReaderPaperFrame() {
  return (
    <div className="flex h-24 w-20 flex-col gap-1.5 rounded-md border-4 border-border-strong bg-foreground/92 p-2">
      <span className="h-1 w-full rounded bg-stage/40" />
      <span className="h-1 w-10 rounded bg-stage/40" />
      <span className="h-1 w-full rounded bg-stage/40" />
      <span className="h-1 w-8 rounded bg-stage/40" />
    </div>
  );
}

function SmartSpeakerRingFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-border-strong bg-stage">
      <span style={{ borderColor: a, animation: "vx-next-ripple-ring 2200ms ease-out infinite" }} className="vx-next-anim h-12 w-12 rounded-full border-2" />
    </div>
  );
}

function TVWidescreenFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex flex-col items-center">
      <div style={{ background: `linear-gradient(135deg, ${a}28, var(--stage))` }} className="h-18 w-44 rounded-sm border-2 border-border-strong" />
      <span className="mt-1 h-0.5 w-16 rounded bg-border-strong" />
    </div>
  );
}

function DockedOSDesktop({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative h-24 w-44 rounded-lg border border-border-strong bg-stage p-2">
      <div className="absolute right-6 bottom-2 left-6 flex justify-around rounded-full border border-border-strong bg-surface px-2 py-1">
        {[0, 1, 2, 3].map((i) => <span key={i} style={{ backgroundColor: i === 1 ? a : undefined }} className="h-2.5 w-2.5 rounded-xs bg-border-strong" />)}
      </div>
    </div>
  );
}

function NotificationCenterFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="w-40 space-y-1.5 rounded-lg border border-border-strong bg-stage p-2">
      <div style={{ borderLeftColor: a }} className="rounded border-l-2 bg-surface px-2 py-1 font-mono text-[8px] text-foreground">Deploy complete</div>
      <div className="rounded bg-surface px-2 py-1 font-mono text-[8px] text-muted-foreground">2 PRs merged</div>
    </div>
  );
}

function CommandModalFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-surface shadow-lg">
      <div className="flex items-center gap-1.5 border-b border-border px-2.5 py-1.5 font-mono text-[8px] text-muted-foreground"><Search className="h-2.5 w-2.5" style={{ color: a }} /> Search…</div>
      <div className="px-2.5 py-1.5 font-mono text-[8px] text-foreground">→ Jump to docs</div>
    </div>
  );
}

function FileExplorerShell({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-40 space-y-1 rounded-lg border border-border-strong bg-stage p-2 font-mono text-[8px]">
      <div style={{ color: a }}>▾ src/library</div>
      <div className="pl-3 text-foreground">registry.ts</div>
      <div className="pl-3 text-muted-foreground">codegen.ts</div>
    </div>
  );
}

function DiffViewerFrame() {
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-[8px]">
      <div className="bg-danger/15 px-2 py-1 text-danger">- oldToken</div>
      <div className="bg-success/15 px-2 py-1 text-success">+ newToken</div>
    </div>
  );
}

function MusicMiniPlayerFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-1.5">
      <span className="font-mono text-[9px] text-foreground">Track 04</span>
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
    </div>
  );
}

function APIConsoleWindow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-44 space-y-1 rounded-lg border border-border-strong bg-stage p-2 font-mono text-[8px]">
      <div><span style={{ color: a }}>GET</span> /api/health</div>
      <div className="text-muted-foreground">200 OK · 14ms</div>
    </div>
  );
}

function StorybookCanvasFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex h-24 w-44 flex-col overflow-hidden rounded-lg border border-border-strong bg-stage">
      <div className="flex flex-1 items-center justify-center"><span style={{ borderColor: a }} className="h-6 w-14 rounded border" /></div>
      <div className="border-t border-border bg-surface px-2 py-1 font-mono text-[7px] text-muted-foreground">Controls · Actions</div>
    </div>
  );
}

export const MAGIC_MOCKUP_PREVIEWS: PreviewMap = {
  "mockup-phone-notch": PhoneNotchFrame,
  "mockup-android-pill": AndroidPillFrame,
  "mockup-tablet-landscape": TabletLandscapeShell,
  "mockup-desktop-monitor": DesktopMonitorMockup,
  "mockup-browser-tabs": BrowserTabbedWindow,
  "mockup-safari-bar": SafariAddressBar,
  "mockup-terminal-replay": TerminalReplayWindow,
  "mockup-hero-video-plate": HeroVideoDialogPlate,
  "mockup-split-code-window": SplitCodeWindow,
  "mockup-watch-face": WatchFaceShell,
  "mockup-foldable-dual": FoldableDualScreen,
  "mockup-camera-viewfinder": CameraViewfinderFrame,
  "mockup-podcast-deck": PodcastDeckShell,
  "mockup-chat-thread": ChatThreadFrame,
  "mockup-kanban-mini": KanbanMiniFrame,
  "mockup-calendar-shell": CalendarAppShell,
  "mockup-email-composer": EmailComposerShell,
  "mockup-map-pin-card": MapPinCardFrame,
  "mockup-dashboard-kiosk": DashboardKioskFrame,
  "mockup-ereader-paper": EReaderPaperFrame,
  "mockup-smart-speaker": SmartSpeakerRingFrame,
  "mockup-tv-widescreen": TVWidescreenFrame,
  "mockup-docked-desktop": DockedOSDesktop,
  "mockup-notification-center": NotificationCenterFrame,
  "mockup-command-modal": CommandModalFrame,
  "mockup-file-explorer": FileExplorerShell,
  "mockup-diff-viewer": DiffViewerFrame,
  "mockup-music-mini": MusicMiniPlayerFrame,
  "mockup-api-console": APIConsoleWindow,
  "mockup-storybook-canvas": StorybookCanvasFrame,
};
