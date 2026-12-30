"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Code2,
  Dices,
  Download,
  FilePlus2,
  PanelLeft,
  PanelRight,
  Pause,
  Play,
  Redo2,
  RotateCcw,
  Save,
  SkipForward,
  Undo2,
  Upload,
} from "lucide-react";
import { parseArtworkConfigJson } from "@/schemas/artwork-config";
import type { EngineMetrics } from "@/engine/types";
import { RenderingScheduler } from "@/engine/scheduler";
import { findPresetById } from "@/features/presets/catalog";
import { useStudioStore } from "@/stores/studio-store";
import { StudioCanvasStage } from "@/features/studio/studio-canvas-stage";
import { StudioLeftSidebar } from "@/features/studio/studio-left-sidebar";
import { StudioRightInspector } from "@/features/studio/studio-right-inspector";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

const ExportDialog = dynamic(
  () => import("@/features/studio/export-dialog").then((m) => m.ExportDialog),
  { ssr: false },
);

const CodeDialog = dynamic(
  () => import("@/features/studio/code-dialog").then((m) => m.CodeDialog),
  { ssr: false },
);

function getWarmupSteps(algorithm: string): number {
  if (algorithm === "flow-field") return 42;
  if (algorithm === "particles") return 26;
  return 12;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function StudioWorkspace() {
  const searchParams = useSearchParams();
  const presetParam = searchParams.get("preset");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const schedulerRef = useRef<RenderingScheduler | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const appliedPresetRef = useRef<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const leftDrawerRef = useRef<HTMLDivElement | null>(null);
  const rightDrawerRef = useRef<HTMLDivElement | null>(null);

  const title = useStudioStore((s) => s.title);
  const config = useStudioStore((s) => s.config);
  const pastCount = useStudioStore((s) => s.past.length);
  const futureCount = useStudioStore((s) => s.future.length);
  const saveState = useStudioStore((s) => s.saveState);
  const saveMessage = useStudioStore((s) => s.saveMessage);

  const hydrateDrafts = useStudioStore((s) => s.hydrateDrafts);
  const setTitle = useStudioStore((s) => s.setTitle);
  const loadConfig = useStudioStore((s) => s.loadConfig);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);
  const randomizeDesign = useStudioStore((s) => s.randomizeDesign);
  const saveDraft = useStudioStore((s) => s.saveDraft);
  const newComposition = useStudioStore((s) => s.newComposition);

  const reducedMotion = usePrefersReducedMotion();
  const [playingOverride, setPlayingOverride] = useState<boolean | null>(null);
  const isPlaying = playingOverride ?? !reducedMotion;
  const [metrics, setMetrics] = useState<EngineMetrics>({
    fps: 0,
    frameMs: 0,
    elapsedSeconds: 0,
    frameCount: 0,
  });
  const [exportOpen, setExportOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useFocusTrap(leftDrawerOpen, leftDrawerRef, () => setLeftDrawerOpen(false));
  useFocusTrap(rightDrawerOpen, rightDrawerRef, () => setRightDrawerOpen(false));

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Load saved local drafts once on mount
  useEffect(() => {
    hydrateDrafts();
  }, [hydrateDrafts]);

  // Apply URL ?preset=<id> once per presetParam
  useEffect(() => {
    if (!presetParam || appliedPresetRef.current === presetParam) return;
    const preset = findPresetById(presetParam);
    if (preset) {
      appliedPresetRef.current = presetParam;
      loadConfig(preset.config, { title: preset.name, resetHistory: true });
    }
  }, [presetParam, loadConfig]);

  // Initialize RenderingScheduler once on mount
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const scheduler = new RenderingScheduler(canvas, {
      startPaused: prefersReduced,
      onMetrics: (nextMetrics) => {
        setMetrics(nextMetrics);
      },
    });
    schedulerRef.current = scheduler;

    const observer = new ResizeObserver(() => {
      scheduler.resize();
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      scheduler.dispose();
      schedulerRef.current = null;
    };
  }, []);

  // Push validated config updates directly to the imperative engine.
  // Live slider/palette tweaks update in place without rebuilding trails or warmup.
  useEffect(() => {
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    scheduler.applyConfig(config, getWarmupSteps(config.algorithm));
  }, [config]);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setToast((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const scheduler = schedulerRef.current;
    if (!scheduler) return;
    if (scheduler.isRunning()) {
      scheduler.pause();
      setPlayingOverride(false);
    } else {
      scheduler.start();
      setPlayingOverride(true);
    }
  }, []);

  const handleReset = useCallback(() => {
    schedulerRef.current?.reset(getWarmupSteps(config.algorithm));
  }, [config.algorithm]);

  const handleStep = useCallback(() => {
    if (schedulerRef.current?.isRunning()) {
      schedulerRef.current.pause();
      setPlayingOverride(false);
    }
    schedulerRef.current?.step(1 / 60);
  }, []);

  const handleImportFile = useCallback(
    async (file: File) => {
      setImportError(null);
      if (file.size > 128 * 1024) {
        setImportError("JSON configuration file must be 128 KB or smaller.");
        return;
      }
      try {
        const text = await file.text();
        const result = parseArtworkConfigJson(text);
        if (!result.ok) {
          setImportError(result.error);
          return;
        }
        const cleanedTitle = file.name.replace(/\.json$/i, "").slice(0, 120);
        loadConfig(result.data, { title: cleanedTitle || "Imported Composition" });
        showToast("Imported JSON configuration");
      } catch {
        setImportError("Could not read the selected file.");
      }
    },
    [loadConfig, showToast],
  );

  // Global Studio keyboard shortcuts (never hijack inputs or animate)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (exportOpen || codeOpen) return;
      const mod = event.metaKey || event.ctrlKey;

      if (mod && event.key.toLowerCase() === "s") {
        event.preventDefault();
        if (saveDraft()) showToast("Saved locally in browser");
        return;
      }

      if (isEditableTarget(event.target)) return;

      if (mod && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
        return;
      }

      if (mod && event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        handleTogglePlay();
        return;
      }

      if (!mod && event.key.toLowerCase() === "r") {
        event.preventDefault();
        randomizeDesign();
        showToast("Shuffled design & seed");
        return;
      }

      if (event.key === "Escape") {
        setLeftDrawerOpen(false);
        setRightDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [codeOpen, exportOpen, handleTogglePlay, randomizeDesign, redo, saveDraft, showToast, undo]);

  return (
    <div className="flex h-[100svh] w-full flex-col overflow-hidden bg-background text-foreground">
      {/* Top Toolbar */}
      <header className="z-20 flex h-12 shrink-0 items-center justify-between gap-1.5 border-b border-border bg-surface px-2.5 sm:gap-2 sm:px-3 md:px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/"
            className="flux-press shrink-0 rounded px-1.5 py-1 font-serif text-xl tracking-[-0.02em] text-foreground hover:text-signal"
            aria-label="Back to Vexel UI home"
          >
            Vexel
          </Link>
          <span aria-hidden="true" className="hidden text-border-strong sm:inline">
            /
          </span>

          {/* Mobile drawer trigger: Library */}
          <button
            type="button"
            onClick={() => setLeftDrawerOpen(true)}
            aria-label="Open library drawer"
            className="flux-press inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground lg:hidden"
          >
            <PanelLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <h1 className="sr-only">Vexel BG Studio</h1>
          <label htmlFor="studio-title" className="sr-only">
            Composition name
          </label>
          <input
            id="studio-title"
            type="text"
            value={title}
            maxLength={120}
            onChange={(event) => setTitle(event.target.value)}
            className="hidden h-8 min-w-0 w-44 rounded border border-transparent bg-transparent px-2 text-sm font-medium text-foreground transition-colors hover:border-border focus:border-signal focus:bg-stage focus:outline-none sm:block md:w-52"
          />

          <span
            aria-live="polite"
            className={cn(
              "hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] uppercase md:inline-flex",
              saveState === "saved"
                ? "text-success"
                : saveState === "error"
                  ? "text-danger"
                  : "text-muted-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                saveState === "saved"
                  ? "bg-success"
                  : saveState === "error"
                    ? "bg-danger"
                    : "bg-muted-foreground/70",
              )}
            />
            {saveState === "saved"
              ? "Local Saved"
              : saveState === "error"
                ? "Save Error"
                : "Unsaved"}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={undo}
            disabled={pastCount === 0}
            aria-label="Undo (Ctrl+Z)"
            title="Undo (Ctrl+Z)"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-transparent text-muted-foreground hover:bg-surface-elevated hover:text-foreground disabled:opacity-30"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={futureCount === 0}
            aria-label="Redo (Ctrl+Shift+Z)"
            title="Redo (Ctrl+Shift+Z)"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-transparent text-muted-foreground hover:bg-surface-elevated hover:text-foreground disabled:opacity-30"
          >
            <Redo2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-border sm:block" />

          <button
            type="button"
            onClick={() => {
              randomizeDesign();
              showToast("Shuffled design & seed");
            }}
            aria-label="Shuffle design parameters and palette (R)"
            title="Mix / Shuffle Design (R)"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:border-signal/60 hover:text-foreground"
          >
            <Dices className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              newComposition();
              showToast("Started fresh composition");
            }}
            aria-label="New composition"
            title="New composition"
            className="flux-press hidden h-8 w-8 items-center justify-center rounded border border-transparent text-muted-foreground hover:bg-surface-elevated hover:text-foreground sm:inline-flex"
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleImportFile(file);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Import JSON configuration"
            title="Import JSON"
            className="flux-press hidden h-8 items-center gap-1.5 rounded border border-border px-2.5 font-mono text-[11px] text-foreground hover:border-border-strong sm:inline-flex"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Import</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (saveDraft()) showToast("Saved locally in browser");
            }}
            title="Save locally in browser (Ctrl+S)"
            className="flux-press inline-flex h-8 items-center gap-1.5 rounded border border-border px-2.5 font-mono text-[11px] text-foreground hover:border-border-strong"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Save</span>
          </button>

          <button
            type="button"
            onClick={() => setCodeOpen(true)}
            aria-label="Copy background code"
            title="Copy background code"
            className="flux-press inline-flex h-8 items-center gap-1.5 rounded border border-border-strong bg-surface-elevated px-2.5 font-mono text-[11px] text-foreground hover:border-signal/60"
          >
            <Code2 className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span className="hidden sm:inline">Code</span>
          </button>

          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="flux-press inline-flex h-8 items-center gap-1.5 rounded bg-foreground px-3 font-mono text-[11px] font-medium text-stage hover:bg-signal"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Mobile drawer trigger: Inspector */}
          <button
            type="button"
            onClick={() => setRightDrawerOpen(true)}
            aria-label="Open inspector drawer"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground lg:hidden"
          >
            <PanelRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile compact composition title & save status strip */}
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-border bg-surface/75 px-3 sm:hidden">
        <label htmlFor="studio-title-mobile" className="sr-only">
          Composition name
        </label>
        <input
          id="studio-title-mobile"
          type="text"
          value={title}
          maxLength={120}
          onChange={(event) => setTitle(event.target.value)}
          className="h-7 min-w-0 flex-1 rounded border border-transparent bg-transparent px-1.5 text-xs font-medium text-foreground focus:border-signal focus:bg-stage focus:outline-none"
        />
        <span
          aria-live="polite"
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase",
            saveState === "saved"
              ? "text-success"
              : saveState === "error"
                ? "text-danger"
                : "text-muted-foreground",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              saveState === "saved"
                ? "bg-success"
                : saveState === "error"
                  ? "bg-danger"
                  : "bg-muted-foreground/70",
            )}
          />
          {saveState === "saved" ? "Saved" : saveState === "error" ? "Error" : "Unsaved"}
        </span>
      </div>

      {/* Inline import or save error alert */}
      {(importError || (saveState === "error" && saveMessage)) && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 border-b border-danger/40 bg-danger/10 px-4 py-2 text-xs text-danger"
        >
          <span>{importError ?? saveMessage}</span>
          <button
            type="button"
            onClick={() => setImportError(null)}
            className="font-mono text-[10px] uppercase underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main 3-column Studio shell */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop left rail */}
        <div className="hidden w-60 shrink-0 border-r border-border lg:block xl:w-64">
          <StudioLeftSidebar />
        </div>

        {/* Center live canvas */}
        <main id="main-content" tabIndex={-1} className="flex min-h-0 flex-1 focus:outline-none">
          <StudioCanvasStage
            canvasRef={canvasRef}
            config={config}
            onImportFile={(file) => void handleImportFile(file)}
          />
        </main>

        {/* Desktop right inspector */}
        <div className="hidden w-72 shrink-0 border-l border-border lg:block xl:w-80">
          <StudioRightInspector />
        </div>

        {/* Mobile/tablet Left drawer */}
        {leftDrawerOpen && (
          <div
            className="vx-backdrop-in fixed inset-0 z-40 flex bg-black/70 lg:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) setLeftDrawerOpen(false);
            }}
          >
            <div
              ref={leftDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Studio library drawer"
              className="vx-drawer-in-left h-full w-[min(86vw,300px)] border-r border-border-strong shadow-2xl will-change-transform"
            >
              <StudioLeftSidebar onCloseMobile={() => setLeftDrawerOpen(false)} />
            </div>
          </div>
        )}

        {/* Mobile/tablet Right drawer */}
        {rightDrawerOpen && (
          <div
            className="vx-backdrop-in fixed inset-0 z-40 flex justify-end bg-black/70 lg:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) setRightDrawerOpen(false);
            }}
          >
            <div
              ref={rightDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Studio inspector drawer"
              className="vx-drawer-in-right h-full w-[min(86vw,310px)] border-l border-border-strong shadow-2xl will-change-transform"
            >
              <StudioRightInspector onCloseMobile={() => setRightDrawerOpen(false)} />
            </div>
          </div>
        )}

        {/* Subtle bottom-center toast */}
        {toast && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border-strong bg-surface-elevated/95 px-4 py-1.5 font-mono text-[11px] text-foreground shadow-lg backdrop-blur-sm"
          >
            {toast}
          </div>
        )}
      </div>

      {/* Bottom Transport & Telemetry Bar */}
      <footer className="flex min-h-12 shrink-0 items-center justify-between gap-3 border-t border-border bg-surface px-3 pb-[env(safe-area-inset-bottom)] font-mono text-[11px] md:px-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause rendering (Space)" : "Resume rendering (Space)"}
            title="Play / Pause (Space)"
            className="flux-press inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded border border-border-strong bg-surface-elevated px-2.5 text-foreground hover:border-signal/60"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
          </button>

          <button
            type="button"
            onClick={handleStep}
            aria-label="Advance one frame"
            title="Step 1 frame"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset composition to initial frame"
            title="Reset"
            className="flux-press inline-flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px] tracking-[0.08em] text-muted-foreground uppercase tabular-nums sm:gap-5">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isPlaying ? "bg-signal" : "bg-muted-foreground/60",
              )}
            />
            {isPlaying
              ? "Live"
              : reducedMotion && metrics.frameCount === 0
                ? "Reduced Motion"
                : "Paused"}
          </span>
          <span className="hidden sm:inline">
            T {metrics.elapsedSeconds.toFixed(1)}s
          </span>
          <span>
            {isPlaying ? `${metrics.fps || "—"} FPS` : `${metrics.frameMs.toFixed(1)} ms`}
          </span>
          <Link
            href="/presets"
            className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline"
          >
            Presets
          </Link>
        </div>
      </footer>

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        config={config}
        title={title}
      />

      <CodeDialog
        open={codeOpen}
        onClose={() => setCodeOpen(false)}
        config={config}
        title={title}
      />
    </div>
  );
}
