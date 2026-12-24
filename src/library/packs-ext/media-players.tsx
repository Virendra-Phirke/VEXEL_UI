"use client";

import { useState, type ComponentType } from "react";
import { Captions, Disc3, Maximize2, Mic, Moon, Pause, PictureInPicture2, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function PlayerMiniAudio({ config }: ComponentPreviewProps) {
  const [play, setPlay] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2.5 rounded-full border border-border-strong bg-stage px-2.5 py-1.5">
      <button type="button" onClick={() => setPlay((p) => !p)} style={{ backgroundColor: accent }} aria-label="Toggle playback" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0a0b0e]">
        {play ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-px" />}
      </button>
      <div className="min-w-0 flex-1">
        <span className="block truncate text-[10px] font-medium text-foreground">Nocturne IV</span>
        <span className="block h-1 w-full overflow-hidden rounded-full bg-border">
          <span style={{ backgroundColor: accent, transform: `scaleX(${play ? 0.68 : 0.32})`, transformOrigin: "left", transition: "transform 400ms linear" }} className="block h-full w-full" />
        </span>
      </div>
    </div>
  );
}

function PlayerVinylSpin({ config }: ComponentPreviewProps) {
  const [spin, setSpin] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setSpin((s) => !s)} aria-label="Toggle vinyl spin" className="flex items-center gap-3">
      <span style={{ animation: spin ? "fx-spin 3.5s linear infinite" : "none" }} className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-border-strong bg-stage">
        <span style={{ backgroundColor: accent }} className="flex h-5 w-5 items-center justify-center rounded-full">
          <span className="h-1.5 w-1.5 rounded-full bg-stage" />
        </span>
      </span>
      <span className="font-mono text-[9px] text-muted-foreground">{spin ? "33 RPM" : "PAUSED"}</span>
    </button>
  );
}

function PlayerCassetteReel({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} aria-label="Toggle cassette" className="flex w-44 flex-col gap-1.5 rounded-md border border-border-strong bg-stage p-2.5">
      <span className="flex justify-between rounded bg-stage px-4 py-2">
        <Disc3 style={{ color: accent, animation: on ? "fx-spin 2.4s linear infinite" : "none" }} className="h-5 w-5" />
        <Disc3 style={{ color: accent, animation: on ? "fx-spin 2.4s linear infinite" : "none" }} className="h-5 w-5" />
      </span>
      <span className="font-mono text-[8px] text-muted-foreground">SIDE A · 90 MIN</span>
    </button>
  );
}

function PlayerWaveformScrubber({ config }: ComponentPreviewProps) {
  const [pos, setPos] = useState(6);
  const accent = readStr(config, "accent", "#8fa2ff");
  const bars = [0.3, 0.7, 0.5, 0.9, 0.6, 1, 0.45, 0.8, 0.55, 0.7, 0.35, 0.6];
  return (
    <div className="flex h-11 w-44 items-center gap-1">
      {bars.map((h, i) => (
        <button key={i} type="button" onClick={() => setPos(i)} aria-label={`Scrub bar ${i + 1}`} style={{ backgroundColor: i <= pos ? accent : "var(--border-strong)", transform: `scaleY(${h})` }} className="h-full flex-1 rounded-full" />
      ))}
    </div>
  );
}

function PlayerQueueRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2">
      <span className="inline-flex items-center gap-2">
        <span style={{ color: accent }} className="font-mono text-[9px]">02</span>
        <span className="text-[10px] text-foreground">Glass Harbor</span>
      </span>
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">03:42</span>
    </div>
  );
}

function PlayerChapterBar({ config }: ComponentPreviewProps) {
  const [ch, setCh] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1.5">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <button key={i} type="button" onClick={() => setCh(i)} aria-label={`Chapter ${i + 1}`} style={{ backgroundColor: i <= ch ? accent : "var(--border)" }} className="h-2 flex-1 rounded-full" />
        ))}
      </div>
      <div className="font-mono text-[8px] text-muted-foreground">Chapter {ch + 1} / 4 · Intro</div>
    </div>
  );
}

function PlayerTenBandEq({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const bands = [0.35, 0.55, 0.85, 0.65, 0.9, 0.75, 0.5, 0.7, 0.4, 0.3];
  return (
    <div className="flex h-12 w-44 items-end gap-1 rounded border border-border-strong bg-stage p-2">
      {bands.map((b, i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `scaleY(${b})`, transformOrigin: "bottom", animation: `fx-bar-wave ${900 + i * 90}ms ease-in-out ${i * 70}ms infinite` }} className="h-full flex-1 rounded-xs" />
      ))}
    </div>
  );
}

function PlayerStereoMeter() {
  return (
    <div className="w-44 space-y-1.5 rounded border border-border-strong bg-stage p-2 font-mono text-[8px]">
      {[["L", 0.82], ["R", 0.68]].map(([ch, v]) => (
        <div key={ch as string} className="flex items-center gap-2">
          <span className="text-muted-foreground">{ch}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-xs bg-border">
            <span style={{ transform: `scaleX(${v})`, transformOrigin: "left", background: "linear-gradient(90deg,#34d399,#e0ad52,#f06464)" }} className="block h-full w-full" />
          </span>
        </div>
      ))}
    </div>
  );
}

function PlayerMuteToggle({ config }: ComponentPreviewProps) {
  const [muted, setMuted] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setMuted((m) => !m)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3.5 py-1.5 font-mono text-[10px] text-foreground">
      {muted ? <VolumeX className="h-3.5 w-3.5 text-danger" /> : <Volume2 style={{ color: accent }} className="h-3.5 w-3.5" />}
      <span>{muted ? "Muted" : "Audio On"}</span>
    </button>
  );
}

function PlayerVolumeArc({ config }: ComponentPreviewProps) {
  const [vol, setVol] = useState(0.68);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setVol((v) => (v > 0.85 ? 0.25 : Number((v + 0.2).toFixed(2))))} aria-label="Adjust volume arc" className="flex items-center gap-3">
      <svg viewBox="0 0 60 36" className="h-9 w-16" fill="none" aria-hidden="true">
        <path d="M6 30 A24 24 0 0 1 54 30" stroke="var(--border-strong)" strokeWidth="5" strokeLinecap="round" />
        <path d="M6 30 A24 24 0 0 1 54 30" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeDasharray="76" strokeDashoffset={76 * (1 - vol)} />
      </svg>
      <span className="font-mono text-[10px] tabular-nums">{Math.round(vol * 100)}%</span>
    </button>
  );
}

function PlayerSpeedPill({ config }: ComponentPreviewProps) {
  const speeds = ["1.0×", "1.25×", "1.5×", "2.0×"];
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % speeds.length)} style={{ borderColor: accent, color: accent }} className="rounded-full border bg-stage px-3 py-1 font-mono text-[10px] tabular-nums">
      {speeds[idx]}
    </button>
  );
}

function PlayerLoopMode({ config }: ComponentPreviewProps) {
  const modes = ["Off", "All", "One"];
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % modes.length)} className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <Repeat style={{ color: idx === 0 ? "var(--muted-foreground)" : accent }} className="h-3.5 w-3.5" />
      <span className="text-foreground">Loop: {modes[idx]}</span>
    </button>
  );
}

function PlayerShuffleDot({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} aria-label="Toggle shuffle" className="flex flex-col items-center gap-1 rounded border border-border-strong bg-stage px-3 py-2">
      <Shuffle style={{ color: on ? accent : "var(--muted-foreground)" }} className="h-4 w-4" />
      <span style={{ backgroundColor: on ? accent : "transparent" }} className="h-1 w-1 rounded-full" />
    </button>
  );
}

function PlayerSkipDeck({ config }: ComponentPreviewProps) {
  const [play, setPlay] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5">
      <SkipBack className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      <button type="button" onClick={() => setPlay((p) => !p)} style={{ backgroundColor: accent }} aria-label="Play pause" className="flex h-7 w-7 items-center justify-center rounded-full text-[#0a0b0e]">
        {play ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-px" />}
      </button>
      <SkipForward className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
    </div>
  );
}

function PlayerLyricsLine({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1 text-center font-serif">
      <div className="text-[10px] text-muted-foreground/50">Static holds the frame</div>
      <div style={{ color: accent }} className="text-sm">Light bends through glass</div>
      <div className="text-[10px] text-muted-foreground/50">Time ticks in silence</div>
    </div>
  );
}

function PlayerSleepTimer({ config }: ComponentPreviewProps) {
  const opts = ["15m", "30m", "60m"];
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % opts.length)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px] text-foreground">
      <Moon style={{ color: accent }} className="h-3 w-3" />
      <span>Sleep in {opts[idx]}</span>
    </button>
  );
}

function PlayerClipTrimmer({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="relative flex h-9 w-48 items-center rounded border border-border-strong bg-stage px-1">
      <span style={{ borderColor: accent }} className="flex h-7 w-32 translate-x-4 items-center justify-between rounded-xs border-x-4 border-y bg-surface-elevated/60 px-1 font-mono text-[8px] text-foreground">
        <span>0:04</span><span>0:18</span>
      </span>
    </div>
  );
}

function PlayerVoiceMemoDot() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-danger/40 bg-danger/10 px-3 py-1.5 font-mono text-[10px] text-foreground">
      <span className="h-2 w-2 rounded-full bg-danger" style={{ animation: "fx-pulse-ring 1.5s infinite" }} />
      <Mic className="h-3 w-3 text-danger" />
      <span className="tabular-nums">00:14</span>
    </div>
  );
}

function PlayerVideoOverlay() {
  return (
    <div className="relative flex h-16 w-36 items-center justify-center overflow-hidden rounded border border-border-strong bg-gradient-to-br from-surface-elevated to-stage">
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface/85 text-foreground"><Play className="h-3.5 w-3.5 translate-x-px" /></span>
      <span className="absolute right-1.5 bottom-1 font-mono text-[7px] text-foreground/85 tabular-nums">04:12</span>
    </div>
  );
}

function PlayerPipChip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px] text-foreground">
      <PictureInPicture2 style={{ color: accent }} className="h-3.5 w-3.5" />
      <span>Mini Player</span>
    </div>
  );
}

function PlayerFullscreenToggle() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border-strong bg-stage text-foreground">
      <Maximize2 className="h-4 w-4" aria-hidden="true" />
    </div>
  );
}

function PlayerCcToggle({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} style={{ borderColor: on ? accent : "var(--border-strong)", color: on ? accent : "var(--muted-foreground)" }} className="inline-flex items-center gap-1 rounded border bg-stage px-2.5 py-1 font-mono text-[10px]">
      <Captions className="h-3.5 w-3.5" /><span>CC {on ? "ON" : "OFF"}</span>
    </button>
  );
}

function PlayerQualityBadge() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[9px]">
      <span className="rounded bg-foreground px-1.5 py-0.5 font-bold text-stage">4K</span>
      <span className="rounded border border-border-strong px-1.5 py-0.5 text-muted-foreground">HDR10</span>
    </div>
  );
}

function PlayerBufferBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative h-2 w-48 overflow-hidden rounded-full bg-border">
      <span style={{ transform: "scaleX(0.76)", transformOrigin: "left" }} className="absolute inset-0 bg-muted-foreground/35" />
      <span style={{ backgroundColor: accent, transform: "scaleX(0.42)", transformOrigin: "left" }} className="absolute inset-0" />
    </div>
  );
}

function PlayerLiveRedPill() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded bg-[#c82e2e] px-2.5 py-1 font-mono text-[9px] font-bold tracking-wider text-[#fafaf9] uppercase">
      <span className="h-1.5 w-1.5 rounded-full bg-[#fafaf9]" style={{ animation: "fx-dot-breathe 1.2s infinite" }} />
      <span>LIVE · 1.4K</span>
    </div>
  );
}

function PlayerThumbScrub({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 flex-col items-center gap-1.5">
      <span style={{ borderColor: accent }} className="flex h-8 w-14 items-center justify-center rounded border bg-surface-elevated font-mono text-[8px] text-foreground">01:28</span>
      <span className="relative h-1 w-full rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.5)", transformOrigin: "left" }} className="block h-full w-full" />
      </span>
    </div>
  );
}

function PlayerStoryboardRail({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 gap-1 rounded border border-border-strong bg-stage p-1">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ borderColor: i === 2 ? accent : "transparent" }} className="h-7 flex-1 rounded-xs border bg-surface-elevated" />
      ))}
    </div>
  );
}

function PlayerShutterButton() {
  return (
    <button type="button" aria-label="Capture shutter" className="fx-press-btn flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground p-1">
      <span className="h-full w-full rounded-full bg-foreground" />
    </button>
  );
}

function PlayerViewfinderHud({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="relative flex h-14 w-32 items-center justify-center font-mono text-[8px] text-foreground">
      <span style={{ borderColor: accent }} className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2" />
      <span style={{ borderColor: accent }} className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2" />
      <span style={{ borderColor: accent }} className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2" />
      <span style={{ borderColor: accent }} className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2" />
      <span>1/250 · f/2.8</span>
    </div>
  );
}

function PlayerZoomRing({ config }: ComponentPreviewProps) {
  const [z, setZ] = useState(1);
  const vals = ["0.5×", "1×", "3×"];
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex gap-2 rounded-full border border-border-strong bg-surface/90 px-2 py-1">
      {vals.map((v, i) => (
        <button key={v} type="button" onClick={() => setZ(i)} style={{ color: z === i ? accent : "var(--muted-foreground)" }} className={`h-6 w-6 rounded-full font-mono text-[9px] ${z === i ? "bg-surface-elevated font-bold" : ""}`}>{v}</button>
      ))}
    </div>
  );
}

function PlayerFocusPeakingBox({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex h-12 w-24 items-center justify-center rounded border-2 border-dashed bg-stage font-mono text-[8px]" style={{ borderColor: accent, color: accent }}>
      AF LOCK
    </div>
  );
}

function PlayerCropGuides() {
  return (
    <div className="grid h-14 w-24 grid-cols-3 grid-rows-3 border border-foreground/60 bg-stage">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="border-[0.5px] border-foreground/20" />
      ))}
    </div>
  );
}

function PlayerCrossfadeSlider({ config }: ComponentPreviewProps) {
  const [mix, setMix] = useState(50);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5">
      <div className="flex justify-between font-mono text-[9px] tabular-nums"><span style={{ color: accent }}>A {100 - mix}%</span><span>B {mix}%</span></div>
      <input type="range" min={0} max={100} value={mix} onChange={(e) => setMix(Number(e.target.value))} aria-label="DJ crossfade" className="flux-slider" />
    </div>
  );
}

function PlayerMetronomeDot({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-2">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ backgroundColor: i === 0 ? accent : "var(--border-strong)" }} className="h-3 w-3 rounded-full" />
      ))}
      <span className="ml-1 font-mono text-[9px] text-muted-foreground">4/4</span>
    </div>
  );
}

function PlayerTunerBar() {
  return (
    <div className="flex w-44 flex-col items-center gap-1 rounded border border-border-strong bg-stage p-2 font-mono text-[9px]">
      <span className="text-success">A4 · 440 Hz</span>
      <div className="relative h-2 w-full rounded bg-border">
        <span className="absolute top-0 bottom-0 left-1/2 w-1 -translate-x-1/2 rounded-full bg-success" />
      </div>
    </div>
  );
}

function PlayerSynthPadGrid({ config }: ComponentPreviewProps) {
  const [lit, setLit] = useState<number[]>([0, 5]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {Array.from({ length: 8 }, (_, i) => (
        <button key={i} type="button" onClick={() => setLit((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]))} aria-label={`Pad ${i + 1}`} style={{ backgroundColor: lit.includes(i) ? accent : "var(--surface-elevated)", borderColor: lit.includes(i) ? accent : "var(--border-strong)" }} className="h-6 w-8 rounded-xs border" />
      ))}
    </div>
  );
}

function PlayerDrumSequencer({ config }: ComponentPreviewProps) {
  const [steps, setSteps] = useState([true, false, false, true, false, false, true, false]);
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex gap-1">
      {steps.map((on, i) => (
        <button key={i} type="button" onClick={() => setSteps((s) => s.map((v, j) => (j === i ? !v : v)))} aria-label={`Step ${i + 1}`} style={{ backgroundColor: on ? accent : "var(--stage)", borderColor: on ? accent : "var(--border-strong)" }} className="h-8 w-4 rounded-xs border" />
      ))}
    </div>
  );
}

function PlayerPianoKeys({ config }: ComponentPreviewProps) {
  const [hit, setHit] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-px rounded border border-border-strong bg-stage p-1">
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <button key={k} type="button" onClick={() => setHit(k)} aria-label={`Key ${k + 1}`} style={{ backgroundColor: hit === k ? accent : "#f4f1ea" }} className="h-11 w-4 rounded-b-xs border border-border" />
      ))}
    </div>
  );
}

function PlayerReverbKnob({ config }: ComponentPreviewProps) {
  const [wet, setWet] = useState(40);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[9px]">
      <span className="text-muted-foreground">VERB</span>
      <input type="range" min={0} max={100} value={wet} onChange={(e) => setWet(Number(e.target.value))} aria-label="Reverb wet mix" className="flux-slider w-20" />
      <span style={{ color: accent }} className="tabular-nums">{wet}%</span>
    </div>
  );
}

function PlayerLoopPad({ config }: ComponentPreviewProps) {
  const [armed, setArmed] = useState(true);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <button type="button" onClick={() => setArmed((a) => !a)} style={{ borderColor: armed ? accent : "var(--border-strong)", backgroundColor: armed ? `${accent}18` : "var(--stage)" }} className="flex w-40 items-center justify-between rounded-md border px-3 py-2 font-mono text-[9px]">
      <span className="text-foreground">LOOP 4 BARS</span>
      <span style={{ backgroundColor: armed ? accent : "var(--border-strong)" }} className="h-2.5 w-2.5 rounded-full" />
    </button>
  );
}

export const MEDIA_PLAYER_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "player-mini-audio": PlayerMiniAudio,
  "player-vinyl-spin": PlayerVinylSpin,
  "player-cassette-reel": PlayerCassetteReel,
  "player-waveform-scrubber": PlayerWaveformScrubber,
  "player-queue-row": PlayerQueueRow,
  "player-chapter-bar": PlayerChapterBar,
  "player-ten-band-eq": PlayerTenBandEq,
  "player-stereo-meter": PlayerStereoMeter,
  "player-mute-toggle": PlayerMuteToggle,
  "player-volume-arc": PlayerVolumeArc,
  "player-speed-pill": PlayerSpeedPill,
  "player-loop-mode": PlayerLoopMode,
  "player-shuffle-dot": PlayerShuffleDot,
  "player-skip-deck": PlayerSkipDeck,
  "player-lyrics-line": PlayerLyricsLine,
  "player-sleep-timer": PlayerSleepTimer,
  "player-clip-trimmer": PlayerClipTrimmer,
  "player-voice-memo-dot": PlayerVoiceMemoDot,
  "player-video-overlay": PlayerVideoOverlay,
  "player-pip-chip": PlayerPipChip,
  "player-fullscreen-toggle": PlayerFullscreenToggle,
  "player-cc-toggle": PlayerCcToggle,
  "player-quality-badge": PlayerQualityBadge,
  "player-buffer-bar": PlayerBufferBar,
  "player-live-red-pill": PlayerLiveRedPill,
  "player-thumb-scrub": PlayerThumbScrub,
  "player-storyboard-rail": PlayerStoryboardRail,
  "player-shutter-button": PlayerShutterButton,
  "player-viewfinder-hud": PlayerViewfinderHud,
  "player-zoom-ring": PlayerZoomRing,
  "player-focus-peaking-box": PlayerFocusPeakingBox,
  "player-crop-guides": PlayerCropGuides,
  "player-crossfade-slider": PlayerCrossfadeSlider,
  "player-metronome-dot": PlayerMetronomeDot,
  "player-tuner-bar": PlayerTunerBar,
  "player-synth-pad-grid": PlayerSynthPadGrid,
  "player-drum-sequencer": PlayerDrumSequencer,
  "player-piano-keys": PlayerPianoKeys,
  "player-reverb-knob": PlayerReverbKnob,
  "player-loop-pad": PlayerLoopPad,
};
