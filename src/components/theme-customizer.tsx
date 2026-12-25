"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Moon, RotateCcw, Sun, X } from "lucide-react";
import {
  formatThemeCss,
  THEME_PRESETS,
  useThemeStore,
  type FontPresetId,
} from "@/stores/theme-store";
import { cn } from "@/lib/utils";

const SIGNAL_SWATCHES = [
  "#8fa2ff",
  "#34d399",
  "#ea6a47",
  "#60a5fa",
  "#e0ad52",
  "#f472b6",
  "#4ade80",
  "#f2f0ec",
];

const FONT_OPTIONS: readonly { id: FontPresetId; label: string }[] = [
  { id: "editorial", label: "Editorial Serif" },
  { id: "sans", label: "Technical Sans" },
  { id: "mono", label: "Instrument Mono" },
];

export function ThemeCustomizer() {
  const open = useThemeStore((s) => s.drawerOpen);
  const theme = useThemeStore((s) => s.theme);
  const setDrawerOpen = useThemeStore((s) => s.setDrawerOpen);
  const applyPreset = useThemeStore((s) => s.applyPreset);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const toggleMode = useThemeStore((s) => s.toggleMode);
  const resetTheme = useThemeStore((s) => s.resetTheme);

  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (event.key === "Tab") {
        const list = focusables();
        if (list.length === 0) return;
        const first = list[0]!;
        const last = list[list.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [open, setDrawerOpen]);

  if (!open) return null;

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard?.writeText(formatThemeCss(theme));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="vx-backdrop-in fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) setDrawerOpen(false);
      }}
    >
      <aside
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-drawer-title"
        className="vx-drawer-in-right flex h-full w-[min(92vw,360px)] flex-col border-l border-border-strong bg-surface shadow-2xl will-change-transform"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 id="theme-drawer-title" className="font-serif text-2xl font-normal text-foreground">
              Theme Studio
            </h2>
            <p className="text-xs text-muted-foreground">
              Live CSS tokens persisted in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close theme configurator"
            className="flux-press rounded p-1.5 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flux-scroll flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Accessibility quick toggles */}
          <section className="space-y-3 border-t border-border pt-5">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Accessibility
            </h3>

            {(
              [
                {
                  id: "a11y-contrast",
                  label: "High Contrast",
                  desc: "Sharper borders & AAA muted ink",
                  checked: Boolean(theme.highContrast),
                  onToggle: () => updateTheme({ highContrast: !theme.highContrast }),
                },
                {
                  id: "a11y-motion",
                  label: "Reduce Motion",
                  desc: "Pause animations across site",
                  checked: theme.speedScale === 0,
                  onToggle: () => updateTheme({ speedScale: theme.speedScale === 0 ? 1 : 0 }),
                },
                {
                  id: "a11y-text",
                  label: "Comfortable Text",
                  desc: "Larger type & looser line spacing",
                  checked: Boolean(theme.comfortableText),
                  onToggle: () => updateTheme({ comfortableText: !theme.comfortableText }),
                },
              ] as const
            ).map((opt) => (
              <div key={opt.id} className="flex items-center justify-between gap-3">
                <div>
                  <label htmlFor={opt.id} className="block text-xs font-medium text-foreground">
                    {opt.label}
                  </label>
                  <p className="text-[11px] text-muted-foreground">{opt.desc}</p>
                </div>
                <button
                  id={opt.id}
                  type="button"
                  role="switch"
                  aria-checked={opt.checked}
                  onClick={opt.onToggle}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                    opt.checked ? "bg-signal" : "bg-border-strong",
                  )}
                >
                  <span
                    style={{
                      transform: opt.checked ? "translateX(16px)" : "translateX(0px)",
                      transition: "transform 160ms cubic-bezier(0.23,1,0.32,1)",
                    }}
                    className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-surface shadow"
                  />
                </button>
              </div>
            ))}
          </section>

          {/* Dark / Light quick switch */}
          <section className="space-y-2.5 border-t border-border pt-5">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Appearance
            </h3>
            <button
              type="button"
              onClick={toggleMode}
              className="flux-press flex w-full items-center justify-between rounded-lg border border-border-strong bg-surface-elevated px-3.5 py-2.5 text-xs font-medium text-foreground"
            >
              <span className="inline-flex items-center gap-2">
                {theme.mode === "dark" ? (
                  <Moon className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                )}
                <span>{theme.mode === "dark" ? "Dark Mode" : "Light Mode"}</span>
              </span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">
                Switch
              </span>
            </button>
          </section>

          {/* 8 Curated Designer Themes */}
          <section className="space-y-2.5 border-t border-border pt-5">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Presets ({THEME_PRESETS.length})
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active = theme.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    aria-pressed={active}
                    className={cn(
                      "flux-press flex flex-col gap-2 rounded-lg border p-2.5 text-left transition-colors",
                      active
                        ? "border-signal bg-surface-elevated"
                        : "border-border bg-stage hover:border-border-strong",
                    )}
                  >
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span
                        className="h-3 w-3 rounded-full border border-border-strong"
                        style={{ backgroundColor: preset.background }}
                      />
                      <span
                        className="h-3 w-3 rounded-full border border-border-strong"
                        style={{ backgroundColor: preset.surfaceElevated }}
                      />
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: preset.signal }}
                      />
                    </span>
                    <span className="text-xs font-medium text-foreground">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Custom Color Tokens */}
          <section className="space-y-4 border-t border-border pt-5">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Signal Accent
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="color"
                aria-label="Custom accent color"
                value={theme.signal}
                onChange={(e) => updateTheme({ signal: e.target.value })}
                className="h-7 w-7 cursor-pointer rounded border border-border bg-transparent p-0"
              />
              {SIGNAL_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Set signal accent to ${hex}`}
                  onClick={() => updateTheme({ signal: hex })}
                  style={{ backgroundColor: hex }}
                  className={cn(
                    "h-5 w-5 rounded-full border transition-transform hover:scale-110",
                    theme.signal.toLowerCase() === hex
                      ? "scale-110 border-foreground ring-2 ring-signal/50"
                      : "border-border-strong",
                  )}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="space-y-1">
                <span className="block font-mono text-[10px] text-muted-foreground uppercase">
                  Background
                </span>
                <div className="flex items-center gap-2 rounded border border-border bg-stage px-2 py-1">
                  <input
                    type="color"
                    value={theme.background}
                    onChange={(e) => updateTheme({ background: e.target.value })}
                    className="h-5 w-5 cursor-pointer bg-transparent p-0"
                  />
                  <span className="font-mono text-[10px] text-foreground uppercase">
                    {theme.background}
                  </span>
                </div>
              </label>
              <label className="space-y-1">
                <span className="block font-mono text-[10px] text-muted-foreground uppercase">
                  Surface
                </span>
                <div className="flex items-center gap-2 rounded border border-border bg-stage px-2 py-1">
                  <input
                    type="color"
                    value={theme.surface}
                    onChange={(e) => updateTheme({ surface: e.target.value })}
                    className="h-5 w-5 cursor-pointer bg-transparent p-0"
                  />
                  <span className="font-mono text-[10px] text-foreground uppercase">
                    {theme.surface}
                  </span>
                </div>
              </label>
            </div>
          </section>

          {/* Radius & Motion Speed */}
          <section className="space-y-4 border-t border-border pt-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="theme-radius" className="text-xs font-medium text-foreground">
                  Global Radius Token
                </label>
                <output htmlFor="theme-radius" className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {theme.radius}px
                </output>
              </div>
              <input
                id="theme-radius"
                type="range"
                min={0}
                max={20}
                step={2}
                value={theme.radius}
                onChange={(e) => updateTheme({ radius: Number(e.target.value) })}
                className="flux-slider"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="theme-speed" className="text-xs font-medium text-foreground">
                  Motion Speed Scale
                </label>
                <output htmlFor="theme-speed" className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {theme.speedScale.toFixed(2)}×
                </output>
              </div>
              <input
                id="theme-speed"
                type="range"
                min={0}
                max={1.8}
                step={0.1}
                value={theme.speedScale}
                onChange={(e) => updateTheme({ speedScale: Number(e.target.value) })}
                className="flux-slider"
              />
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-foreground">
                Heading Voice
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {FONT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={theme.fontPreset === opt.id}
                    onClick={() => updateTheme({ fontPreset: opt.id })}
                    className={cn(
                      "flux-press rounded border px-2 py-1.5 font-mono text-[10px] transition-colors",
                      theme.fontPreset === opt.id
                        ? "border-signal bg-surface-elevated text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-2 border-t border-border bg-surface px-5 py-3.5">
          <button
            type="button"
            onClick={resetTheme}
            className="flux-press inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3 font-mono text-[11px] text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyCss()}
            className="flux-press inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-foreground px-4 font-mono text-[11px] font-medium text-stage hover:bg-signal"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied CSS</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Theme CSS</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
