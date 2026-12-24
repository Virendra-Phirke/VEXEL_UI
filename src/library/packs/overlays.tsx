"use client";

import { useState, type ComponentType } from "react";
import { ChevronDown } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readEase, readNum, readStr } from "@/library/packs/shared";

function OriginPopover({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fx-press-btn rounded-md border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs text-foreground"
      >
        Info Popover
      </button>
      <div
        aria-hidden={!open}
        style={{
          transformOrigin: "bottom center",
          transform: open ? "translate(-50%, 0) scale(1)" : "translate(-50%, 4px) scale(0.94)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: `transform ${readNum(config, "duration", 160)}ms ${readEase(config)}, opacity 130ms ease`,
        }}
        className="absolute bottom-full left-1/2 mb-2 w-44 rounded-lg border border-border-strong bg-surface-elevated p-3 text-xs text-foreground shadow-xl"
      >
        Origin-anchored at trigger bottom.
      </div>
    </div>
  );
}

function InstantTooltip({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState<string | null>(null);
  const items = ["Copy", "Undo", "Save"];
  return (
    <div
      onPointerLeave={() => setActive(null)}
      className="relative flex items-center gap-1.5"
    >
      {items.map((item) => {
        const show = active === item;
        return (
          <div key={item} className="relative">
            <button
              type="button"
              onPointerEnter={() => setActive(item)}
              onFocus={() => setActive(item)}
              onBlur={() => setActive(null)}
              className="fx-press-btn rounded border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[10px] text-foreground uppercase"
            >
              {item}
            </button>
            {show && (
              <span
                role="tooltip"
                style={{ backgroundColor: readStr(config, "accent", "var(--foreground)") }}
                className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-[#0a0b0e]"
              >
                {item} action
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function MiniSlideDrawer({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border-strong bg-stage p-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fx-press-btn rounded border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs text-foreground"
      >
        {open ? "Hide Drawer" : "Open Drawer"}
      </button>
      <div
        style={{
          transform: open ? "translateX(0%)" : "translateX(100%)",
          transition: `transform ${readNum(config, "duration", 260)}ms cubic-bezier(0.32, 0.72, 0, 1)`,
          borderColor: readStr(config, "accent", "#8fa2ff") + "66",
        }}
        className="absolute inset-y-0 right-0 flex w-28 flex-col justify-between border-l bg-surface-elevated p-3 text-xs"
      >
        <span className="font-mono text-[10px] text-muted-foreground uppercase">Panel</span>
        <button type="button" onClick={() => setOpen(false)} className="text-left text-[11px] text-signal">
          Close →
        </button>
      </div>
    </div>
  );
}

function ScaleModalDemo({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-24 w-52 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fx-press-btn rounded-md border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs text-foreground"
      >
        Preview Modal
      </button>
      <div
        aria-hidden={!open}
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 160ms ease",
        }}
        onClick={() => setOpen(false)}
        className="absolute inset-0 flex items-center justify-center bg-surface/85"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            transform: open ? "scale(1)" : "scale(0.93)",
            transition: `transform ${readNum(config, "duration", 200)}ms ${readEase(config)}`,
            borderColor: readStr(config, "accent", "#8fa2ff") + "66",
          }}
          className="rounded-md border bg-surface-elevated px-4 py-3 text-center"
        >
          <p className="text-xs font-medium text-foreground">Centered Dialog</p>
          <button type="button" onClick={() => setOpen(false)} className="mt-1.5 font-mono text-[10px] text-signal uppercase">
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

function StackToastDemo({ config }: ComponentPreviewProps) {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="fx-press-btn rounded-md border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs text-foreground"
      >
        Trigger Toast
      </button>
      {count > 0 && (
        <div
          key={count}
          role="status"
          style={{
            borderColor: readStr(config, "accent", "#52c48c") + "77",
            animation: "fx-fade-in 240ms cubic-bezier(0.23,1,0.32,1) both",
          }}
          className="rounded-full border bg-surface-elevated px-3 py-1 font-mono text-[10px] text-foreground"
        >
          Saved revision #{count}
        </div>
      )}
    </div>
  );
}

function DangerConfirmBar({ config }: ComponentPreviewProps) {
  const [armed, setArmed] = useState(false);
  const accent = readStr(config, "accent", "#f06464");
  return (
    <div className="inline-flex items-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <button
        type="button"
        onClick={() => setArmed((v) => !v)}
        className="fx-press-btn px-3 py-1.5 text-xs text-foreground"
      >
        {armed ? "Cancel" : "Reset Item"}
      </button>
      <div
        style={{
          backgroundColor: accent,
          transform: armed ? "translateX(0)" : "translateX(100%)",
          opacity: armed ? 1 : 0,
          transition: `transform ${readNum(config, "duration", 200)}ms ${readEase(config)}, opacity 150ms ease`,
        }}
        className={armed ? "block" : "pointer-events-none"}
      >
        <button
          type="button"
          onClick={() => setArmed(false)}
          className="px-3 py-1.5 font-mono text-[10px] font-medium text-[#0a0b0e] uppercase"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

function ContextMenuDemo({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fx-press-btn rounded-md border border-dashed border-border-strong bg-stage px-4 py-3 font-mono text-[10px] text-muted-foreground uppercase"
      >
        Click Actions ⋯
      </button>
      {open && (
        <div
          style={{
            transformOrigin: "top right",
            animation: "fx-fade-in 150ms cubic-bezier(0.23,1,0.32,1) both",
            borderColor: readStr(config, "accent", "#8fa2ff") + "55",
          }}
          className="absolute top-full right-0 z-20 mt-1 w-32 rounded-md border bg-surface-elevated p-1 shadow-xl"
        >
          {["Rename", "Share", "Delete"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setOpen(false)}
              className="block w-full rounded px-2 py-1 text-left text-xs text-foreground hover:bg-background"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function GridAccordion({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-52 rounded-md border border-border-strong bg-surface-elevated">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium text-foreground"
      >
        <span>Motion Specs</span>
        <ChevronDown
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: open ? readStr(config, "accent", "#8fa2ff") : undefined,
            transition: `transform ${readNum(config, "duration", 220)}ms ${readEase(config)}`,
          }}
          className="h-3.5 w-3.5"
          aria-hidden="true"
        />
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: `grid-template-rows ${readNum(config, "duration", 220)}ms ${readEase(config)}`,
        }}
      >
        <div className="overflow-hidden">
          <p className="border-t border-border px-3 py-2 text-[11px] text-muted-foreground">
            Animates smoothly using CSS grid tracks and GPU opacity.
          </p>
        </div>
      </div>
    </div>
  );
}

export const OVERLAY_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "origin-popover": OriginPopover,
  "instant-tooltip": InstantTooltip,
  "slide-drawer-mini": MiniSlideDrawer,
  "scale-modal-dialog": ScaleModalDemo,
  "stack-toast-demo": StackToastDemo,
  "danger-confirm-bar": DangerConfirmBar,
  "context-menu-mini": ContextMenuDemo,
  "grid-accordion": GridAccordion,
};
