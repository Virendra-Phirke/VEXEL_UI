"use client";

import { useRef, useState, type ComponentType } from "react";
import { Check, Copy, Minus, Plus, Search, X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { cssVars, readEase, readNum, readStr } from "@/library/packs/shared";

function FloatingLabelInput({ config }: ComponentPreviewProps) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 180);

  return (
    <div className="relative w-52">
      <input
        id="demo-floating-input"
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => setValue(e.target.value)}
        style={{ borderColor: focused ? accent : undefined }}
        className="peer h-11 w-full rounded-md border border-border-strong bg-stage px-3 pt-3 text-sm text-foreground outline-none transition-colors"
      />
      <label
        htmlFor="demo-floating-input"
        style={{
          color: focused ? accent : undefined,
          transform: lifted ? "translateY(-11px) scale(0.78)" : "translateY(0) scale(1)",
          transformOrigin: "left top",
          transition: `transform ${dur}ms ${readEase(config)}, color 150ms ease`,
        }}
        className="pointer-events-none absolute top-3 left-3 text-sm text-muted-foreground"
      >
        {readStr(config, "label", "Email address")}
      </label>
    </div>
  );
}

function CenterUnderlineInput({ config }: ComponentPreviewProps) {
  return (
    <div style={cssVars(config)} className="fx-center-underline relative w-52">
      <input
        type="text"
        aria-label="Workspace name"
        placeholder={readStr(config, "label", "Focus to draw rule")}
        className="w-full border-b border-border-strong bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}

function ShakeErrorInput({ config }: ComponentPreviewProps) {
  const [shakeKey, setShakeKey] = useState(0);
  const [val, setVal] = useState("invalid");
  const accent = readStr(config, "accent", "#f06464");

  return (
    <div className="flex w-56 flex-col gap-2">
      <div className="flex gap-1.5">
        <input
          key={shakeKey}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          aria-label="Validation input"
          style={{ borderColor: shakeKey > 0 ? accent : undefined }}
          className={`${shakeKey > 0 ? "fx-shake-now" : ""} h-9 min-w-0 flex-1 rounded-md border border-border-strong bg-stage px-3 text-xs text-foreground focus:outline-none`}
        />
        <button
          type="button"
          onClick={() => setShakeKey((k) => k + 1)}
          className="fx-press-btn rounded-md border border-border-strong bg-surface-elevated px-2.5 font-mono text-[10px] text-foreground uppercase"
        >
          Test
        </button>
      </div>
    </div>
  );
}

function OtpSlotsInput({ config }: ComponentPreviewProps) {
  const [code, setCode] = useState("42");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const accent = readStr(config, "accent", "#8fa2ff");
  const digits = code.slice(0, 4).padEnd(4, " ").split("");

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="relative flex cursor-text gap-2"
    >
      <input
        ref={inputRef}
        aria-label="Four digit code"
        inputMode="numeric"
        maxLength={4}
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
        className="sr-only"
      />
      {digits.map((ch, idx) => {
        const active = idx === Math.min(code.length, 3);
        return (
          <span
            key={idx}
            style={{
              borderColor: active ? accent : undefined,
              transform: active ? "scale(1.06)" : "scale(1)",
              transition: `transform ${readNum(config, "duration", 160)}ms ${readEase(config)}, border-color 150ms ease`,
            }}
            className="flex h-10 w-9 items-center justify-center rounded-md border border-border-strong bg-stage font-mono text-sm text-foreground tabular-nums"
          >
            {ch.trim()}
          </span>
        );
      })}
    </div>
  );
}

function ExpandingSearch({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const dur = readNum(config, "duration", 240);
  const ease = readEase(config);

  return (
    <div className="flex items-center gap-1.5">
      <div
        style={{
          transform: open ? "scaleX(1)" : "scaleX(0.01)",
          opacity: open ? 1 : 0,
          transformOrigin: "right center",
          transition: `transform ${dur}ms ${ease}, opacity 160ms ease`,
        }}
        className="overflow-hidden"
      >
        <input
          type="search"
          aria-label="Search library"
          placeholder="Search…"
          tabIndex={open ? 0 : -1}
          className="h-9 w-40 rounded-full border border-border-strong bg-stage px-3.5 text-xs text-foreground focus:border-signal focus:outline-none"
        />
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close search" : "Open search"}
        style={{ borderColor: open ? readStr(config, "accent", "#8fa2ff") : undefined }}
        className="fx-press-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-foreground"
      >
        {open ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Search className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
}

function TagChipsInput({ config }: ComponentPreviewProps) {
  const [tags, setTags] = useState(["Motion", "GPU"]);
  const [draft, setDraft] = useState("");
  const accent = readStr(config, "accent", "#8fa2ff");

  return (
    <div className="flex w-56 flex-wrap items-center gap-1.5 rounded-md border border-border-strong bg-stage p-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          style={{ borderColor: `${accent}66` }}
          className="fx-pop-now inline-flex items-center gap-1 rounded-full border bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-foreground"
        >
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-2.5 w-2.5" aria-hidden="true" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && draft.trim() && tags.length < 4) {
            e.preventDefault();
            setTags((prev) => [...prev, draft.trim().slice(0, 12)]);
            setDraft("");
          }
        }}
        placeholder="Add…"
        aria-label="Add tag"
        className="w-16 flex-1 bg-transparent px-1 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}

function InlineCopyField({ config }: ComponentPreviewProps) {
  const [copied, setCopied] = useState(false);
  const accent = readStr(config, "accent", "#52c48c");
  const value = readStr(config, "label", "npx vexel-ui init");
  return (
    <div className="flex items-center gap-2 rounded-md border border-border-strong bg-stage py-1.5 pr-1.5 pl-3">
      <code className="font-mono text-xs text-foreground">{value}</code>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        }}
        aria-label="Copy command"
        className="fx-press-btn inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-surface-elevated text-foreground"
      >
        <span key={copied ? "ok" : "cp"} className={copied ? "fx-pop-now" : ""}>
          {copied ? (
            <Check className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}

function PasswordStrengthInput({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState("vexel");
  const score = Math.min(4, (val.length >= 6 ? 1 : 0) + (val.length >= 10 ? 1 : 0) + (/[0-9]/.test(val) ? 1 : 0) + (/[^a-zA-Z0-9]/.test(val) ? 1 : 0));
  const color = score <= 1 ? "#f06464" : score <= 2 ? "#e3b261" : readStr(config, "accent", "#52c48c");

  return (
    <div className="w-52 space-y-2">
      <input
        type="password"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        aria-label="Password strength demo"
        placeholder="Type password…"
        className="h-9 w-full rounded-md border border-border-strong bg-stage px-3 text-xs text-foreground focus:border-signal focus:outline-none"
      />
      <div className="h-1 w-full overflow-hidden rounded-full bg-border">
        <div
          style={{
            backgroundColor: color,
            transform: `scaleX(${Math.max(0.08, score / 4)})`,
            transformOrigin: "left center",
            transition: `transform ${readNum(config, "duration", 240)}ms ${readEase(config)}, background-color 200ms ease`,
          }}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

function CardMaskInput({ config }: ComponentPreviewProps) {
  const [raw, setRaw] = useState("4242");
  const formatted = raw
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
  return (
    <input
      value={formatted}
      onChange={(e) => setRaw(e.target.value)}
      aria-label="Formatted card digits"
      placeholder="0000 0000 0000 0000"
      style={{ caretColor: readStr(config, "accent", "#8fa2ff") }}
      className="h-10 w-56 rounded-md border border-border-strong bg-stage px-3 font-mono text-xs tracking-[0.14em] text-foreground tabular-nums transition-colors focus:border-signal focus:outline-none"
    />
  );
}

function CounterStepper({ config }: ComponentPreviewProps) {
  const [count, setCount] = useState(4);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border-strong bg-surface-elevated p-1">
      <button
        type="button"
        aria-label="Decrease value"
        onClick={() => setCount((c) => Math.max(0, c - 1))}
        className="fx-press-btn flex h-7 w-7 items-center justify-center rounded-full bg-stage text-foreground hover:text-signal"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        key={count}
        style={{ color: accent }}
        className="fx-pop-now min-w-6 text-center font-mono text-sm font-medium tabular-nums"
      >
        {count}
      </span>
      <button
        type="button"
        aria-label="Increase value"
        onClick={() => setCount((c) => Math.min(99, c + 1))}
        className="fx-press-btn flex h-7 w-7 items-center justify-center rounded-full bg-stage text-foreground hover:text-signal"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export const INPUT_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "floating-label-input": FloatingLabelInput,
  "center-underline-input": CenterUnderlineInput,
  "shake-validation-input": ShakeErrorInput,
  "otp-slots-input": OtpSlotsInput,
  "expanding-search-bar": ExpandingSearch,
  "tag-chips-input": TagChipsInput,
  "inline-copy-field": InlineCopyField,
  "password-strength-meter": PasswordStrengthInput,
  "card-mask-input": CardMaskInput,
  "counter-stepper-input": CounterStepper,
};
