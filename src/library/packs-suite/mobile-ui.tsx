"use client";

import { useState } from "react";
import { Archive, Home, Plus, RefreshCw, Search, User } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function SnapBottomSheet({ config }: ComponentPreviewProps) {
  const detents = [
    { label: "Peek", y: "62%" },
    { label: "Half", y: "34%" },
    { label: "Full", y: "8%" },
  ];
  const [i, setI] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative flex h-28 w-44 items-end overflow-hidden rounded-xl border border-border-strong bg-stage">
      <button
        type="button"
        onClick={() => setI((v) => (v + 1) % detents.length)}
        style={{
          borderColor: a,
          transform: `translateY(${detents[i]!.y})`,
          transition: "transform 240ms cubic-bezier(0.32,0.72,0,1)",
        }}
        className="flex h-28 w-full flex-col items-center justify-start rounded-t-xl border-t-2 bg-surface pt-2"
      >
        <span className="h-1 w-8 rounded-full bg-border-strong" />
        <span className="mt-1.5 font-mono text-[8.5px] text-foreground">{detents[i]!.label} · tap</span>
      </button>
    </div>
  );
}

function SwipeArchiveRow({ config }: ComponentPreviewProps) {
  const [swiped, setSwiped] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setSwiped((v) => !v)}
      className="relative h-12 w-56 overflow-hidden rounded-lg border border-border-strong bg-stage text-left"
    >
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="absolute inset-y-0 right-0 flex w-20 items-center justify-center gap-1 font-mono text-[8.5px] font-bold">
        <Archive className="h-3 w-3" /> Save
      </span>
      <span
        style={{
          transform: swiped ? "translateX(-76px)" : "translateX(0)",
          transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="absolute inset-0 flex items-center bg-surface px-3 text-[10px] font-medium text-foreground"
      >
        Design sprint notes · tap to swipe
      </span>
    </button>
  );
}

function PullRefreshArc({ config }: ComponentPreviewProps) {
  const [spin, setSpin] = useState(false);
  const a = nextAccent(config, "#60a5fa");
  return (
    <button
      type="button"
      onClick={() => {
        setSpin(true);
        window.setTimeout(() => setSpin(false), 1200);
      }}
      className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 font-mono text-[9.5px] text-foreground"
    >
      <RefreshCw
        style={{
          color: a,
          animation: spin ? "vx-next-orbit-slow 700ms linear infinite" : "none",
        }}
        className="vx-next-anim h-4 w-4"
      />
      <span>{spin ? "Refreshing…" : "Pull to refresh"}</span>
    </button>
  );
}

function FabSpeedDial({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex flex-col items-center gap-2">
      {open && (
        <div className="flex gap-1.5 font-mono text-[8px]">
          {["Note", "Photo", "Link"].map((x) => (
            <span key={x} className="rounded-full border border-border-strong bg-surface px-2.5 py-1 text-foreground shadow">
              {x}
            </span>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle quick actions"
        style={{
          backgroundColor: a,
          color: contrastInk(a),
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 180ms cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="flex h-11 w-11 items-center justify-center rounded-full shadow-lg"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

function StoryProgressBar({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(1);
  const a = nextAccent(config, "#fb7185");
  return (
    <button type="button" onClick={() => setStep((s) => (s + 1) % 3)} className="w-56 space-y-2 rounded-xl border border-border-strong bg-stage p-3 text-left">
      <span className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-border-strong">
            <span
              style={{
                backgroundColor: a,
                transformOrigin: "left center",
                transform: `scaleX(${i <= step ? 1 : 0})`,
                transition: "transform 260ms ease",
              }}
              className="block h-full w-full"
            />
          </span>
        ))}
      </span>
      <span className="block font-mono text-[9px] text-foreground">Story {step + 1} of 3 · tap</span>
    </button>
  );
}

function FloatingBottomTabs({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  const tabs = [Home, Search, User];
  return (
    <div className="relative grid w-48 grid-cols-3 rounded-full border border-border-strong bg-surface p-1 shadow-lg">
      <span
        style={{
          backgroundColor: a,
          transform: `translateX(${i * 100}%)`,
          transition: "transform 220ms cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="absolute inset-y-1 left-1 w-[calc(33.33%-2.6px)] rounded-full"
      />
      {tabs.map((Icon, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => setI(idx)}
          aria-label={`Tab ${idx + 1}`}
          style={{ color: i === idx ? contrastInk(a) : "var(--muted-foreground)" }}
          className="relative flex items-center justify-center py-2"
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}

export const MOBILE_UI_PREVIEWS: PreviewMap = {
  "mob-snap-bottom-sheet": SnapBottomSheet,
  "mob-swipe-archive-row": SwipeArchiveRow,
  "mob-pull-refresh-arc": PullRefreshArc,
  "mob-fab-speed-dial": FabSpeedDial,
  "mob-story-progress-bar": StoryProgressBar,
  "mob-floating-bottom-tabs": FloatingBottomTabs,
};
