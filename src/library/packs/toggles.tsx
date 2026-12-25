"use client";

import { useState, type ComponentType } from "react";
import { Bookmark, Eye, EyeOff, Heart, Lock, Moon, Star, Sun, Unlock } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readEase, readNum, readStr } from "@/library/packs/shared";
import { useThemeStore } from "@/stores/theme-store";

function SpringSwitch({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 220);
  const ease = readEase(config);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Toggle spring switch"
      onClick={() => setOn((v) => !v)}
      style={{
        backgroundColor: on ? accent : "var(--border-strong)",
        transition: `background-color ${dur}ms ${ease}`,
      }}
      className="fx-press-btn relative h-7 w-12 rounded-full border border-border-strong p-0.5"
    >
      <span
        style={{
          transform: on ? "translateX(20px)" : "translateX(0px)",
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="block h-5.5 w-5.5 rounded-full bg-white shadow-sm ring-1 ring-black/25"
      />
    </button>
  );
}

function MorphCheckbox({ config }: ComponentPreviewProps) {
  const [checked, setChecked] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 260);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => setChecked((v) => !v)}
      className="fx-press-btn inline-flex items-center gap-2.5 text-sm text-foreground"
    >
      <span
        style={{
          backgroundColor: checked ? accent : "transparent",
          borderColor: checked ? accent : "var(--border-strong)",
          transition: `background-color 160ms ease, border-color 160ms ease, transform 140ms ${readEase(config)}`,
        }}
        className="flex h-5 w-5 items-center justify-center rounded border"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path
            key={checked ? "c" : "u"}
            d="M5 13l4 4L19 7"
            stroke={contrastInk(accent)}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 40,
              strokeDashoffset: checked ? 0 : 40,
              transition: `stroke-dashoffset ${dur}ms cubic-bezier(0.23, 1, 0.32, 1)`,
            }}
          />
        </svg>
      </span>
      <span>{readStr(config, "label", "Enable motion")}</span>
    </button>
  );
}

function ElasticRadio({ config }: ComponentPreviewProps) {
  const [selected, setSelected] = useState("auto");
  const accent = readStr(config, "accent", "#8fa2ff");
  const ease = readEase(config);
  const dur = readNum(config, "duration", 220);

  return (
    <div role="radiogroup" aria-label="Render mode" className="flex items-center gap-4">
      {["auto", "60hz", "120hz"].map((opt) => {
        const active = selected === opt;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setSelected(opt)}
            className="fx-press-btn inline-flex items-center gap-2 font-mono text-xs text-foreground uppercase"
          >
            <span
              style={{ borderColor: active ? accent : "var(--border-strong)" }}
              className="flex h-4.5 w-4.5 items-center justify-center rounded-full border transition-colors"
            >
              <span
                style={{
                  backgroundColor: accent,
                  transform: active ? "scale(1)" : "scale(0.01)",
                  opacity: active ? 1 : 0,
                  transition: `transform ${dur}ms ${ease}, opacity 140ms ease`,
                }}
                className="h-2.5 w-2.5 rounded-full"
              />
            </span>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle({ config }: ComponentPreviewProps) {
  const mode = useThemeStore((s) => s.theme.mode);
  const toggleMode = useThemeStore((s) => s.toggleMode);
  const dark = mode === "dark";
  const dur = readNum(config, "duration", 320);
  const ease = readEase(config);
  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={`Switch site to ${dark ? "light" : "dark"} theme`}
      aria-pressed={!dark}
      title={`Switch site to ${dark ? "light" : "dark"} mode`}
      style={{
        backgroundColor: dark ? "#16161b" : "#edeae2",
        color: dark ? "#f2f0ec" : "#141416",
        transition: `background-color ${dur}ms ease, color ${dur}ms ease`,
      }}
      className="fx-press-btn relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border-strong"
    >
      <Moon
        style={{
          transform: dark ? "rotate(0deg) scale(1)" : "rotate(90deg) scale(0.5)",
          opacity: dark ? 1 : 0,
          transition: `transform ${dur}ms ${ease}, opacity 180ms ease`,
        }}
        className="absolute h-4 w-4"
        aria-hidden="true"
      />
      <Sun
        style={{
          transform: dark ? "rotate(-90deg) scale(0.5)" : "rotate(0deg) scale(1)",
          opacity: dark ? 0 : 1,
          transition: `transform ${dur}ms ${ease}, opacity 180ms ease`,
        }}
        className="absolute h-4 w-4"
        aria-hidden="true"
      />
    </button>
  );
}

function SegmentedSwitch({ config }: ComponentPreviewProps) {
  const options = ["Grid", "List"];
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 220);
  const ease = readEase(config);

  return (
    <div role="tablist" aria-label="View layout" className="relative grid grid-cols-2 rounded-full border border-border-strong bg-stage p-1">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          transform: `translateX(${idx * 100}%)`,
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full"
      />
      {options.map((opt, i) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={idx === i}
          onClick={() => setIdx(i)}
          className={`relative z-10 px-4 py-1 font-mono text-[11px] uppercase transition-colors ${
            idx === i ? "text-[#0a0b0e] font-medium" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function LockToggle({ config }: ComponentPreviewProps) {
  const [locked, setLocked] = useState(true);
  const accent = readStr(config, "accent", "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setLocked((v) => !v)}
      aria-pressed={locked}
      className="fx-press-btn inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 font-mono text-xs uppercase"
    >
      <span key={locked ? "l" : "u"} className="fx-pop-now inline-flex" style={{ color: locked ? accent : "#52c48c" }}>
        {locked ? <Lock className="h-3.5 w-3.5" aria-hidden="true" /> : <Unlock className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
      <span className="text-foreground">{locked ? "Locked" : "Unlocked"}</span>
    </button>
  );
}

function VisibilityToggle({ config }: ComponentPreviewProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex items-center gap-2 rounded-md border border-border-strong bg-stage px-3 py-1.5">
      <span className="font-mono text-xs tracking-widest text-foreground tabular-nums">
        {visible ? "FX-9042-K" : "•••••••••"}
      </span>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide token" : "Reveal token"}
        style={{ color: visible ? readStr(config, "accent", "#8fa2ff") : undefined }}
        className="fx-press-btn rounded p-1 text-muted-foreground hover:text-foreground"
      >
        <span key={visible ? "on" : "off"} className="fx-pop-now block">
          {visible ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
        </span>
      </button>
    </div>
  );
}

function StarBurst({ config }: ComponentPreviewProps) {
  const [starred, setStarred] = useState(false);
  const accent = readStr(config, "accent", "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setStarred((v) => !v)}
      aria-pressed={starred}
      aria-label="Favorite item"
      className="fx-press-btn relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface-elevated"
    >
      {starred && (
        <span
          aria-hidden="true"
          style={{
            borderColor: accent,
            animation: "fx-burst 420ms cubic-bezier(0.23, 1, 0.32, 1) forwards",
          }}
          className="pointer-events-none absolute inset-0 rounded-full border"
        />
      )}
      <span key={starred ? "y" : "n"} className={starred ? "fx-pop-now" : ""}>
        <Star
          className="h-4.5 w-4.5"
          style={{ color: starred ? accent : "#9d9a94", fill: starred ? accent : "none" }}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

function HeartPop({ config }: ComponentPreviewProps) {
  const [liked, setLiked] = useState(false);
  const accent = readStr(config, "accent", "#f06464");
  return (
    <button
      type="button"
      onClick={() => setLiked((v) => !v)}
      aria-pressed={liked}
      className="fx-press-btn inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 font-mono text-xs tabular-nums"
    >
      <span key={liked ? "on" : "off"} className={liked ? "fx-pop-now" : ""}>
        <Heart
          className="h-4 w-4"
          style={{ color: liked ? accent : "#9d9a94", fill: liked ? accent : "none" }}
          aria-hidden="true"
        />
      </span>
      <span className="text-foreground">{liked ? 128 : 127}</span>
    </button>
  );
}

function BookmarkFold({ config }: ComponentPreviewProps) {
  const [saved, setSaved] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setSaved((v) => !v)}
      aria-pressed={saved}
      className="fx-press-btn inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground"
    >
      <Bookmark
        style={{
          color: saved ? accent : "#9d9a94",
          fill: saved ? accent : "none",
          transform: saved ? "scaleY(1.12) translateY(-1px)" : "scaleY(1)",
          transition: `transform ${readNum(config, "duration", 220)}ms ${readEase(config)}`,
        }}
        className="h-4 w-4"
        aria-hidden="true"
      />
      <span>{saved ? "Saved" : "Bookmark"}</span>
    </button>
  );
}

export const TOGGLE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "spring-switch": SpringSwitch,
  "morph-checkbox": MorphCheckbox,
  "elastic-radio": ElasticRadio,
  "theme-toggle-morph": ThemeToggle,
  "segmented-pill-switch": SegmentedSwitch,
  "lock-toggle": LockToggle,
  "visibility-eye-toggle": VisibilityToggle,
  "star-burst-toggle": StarBurst,
  "heart-pop-counter": HeartPop,
  "bookmark-fold": BookmarkFold,
};
