interface VexelLoaderProps {
  label?: string;
  compact?: boolean;
  showBar?: boolean;
}

/**
 * Composite-only darkroom loader mark shared across route transitions and the initial page reveal.
 * Uses pure GPU transform/opacity keyframes and respects both prefers-reduced-motion and Theme Studio pause.
 */
export function VexelLoader({
  label = "Preparing Vexel UI",
  compact = false,
  showBar = true,
}: VexelLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={
        compact
          ? "flex flex-col items-center justify-center gap-3 text-foreground"
          : "flex flex-col items-center justify-center gap-6 text-foreground"
      }
    >
      {/* Concentric prism reticle */}
      <div
        aria-hidden="true"
        className={
          compact
            ? "relative flex h-12 w-12 items-center justify-center"
            : "relative flex h-24 w-24 items-center justify-center"
        }
      >
        {/* Ambient radial signal halo */}
        <span className="vx-loader-halo absolute inset-0 rounded-full" />

        {/* Outer dashed optical ring */}
        <span className="vx-loader-ring-outer absolute inset-0 rounded-full border border-dashed border-border-strong" />

        {/* Sweeping primary conic arc */}
        <span className="vx-loader-arc absolute inset-1 rounded-full" />

        {/* Counter-rotating precision ticks ring */}
        <span className="vx-loader-ring-inner absolute inset-3 rounded-full border border-border-strong" />

        {/* Orbiting node */}
        <span className="vx-loader-orbit absolute inset-1">
          <span className="absolute -top-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-signal shadow-[0_0_12px_var(--signal)]" />
        </span>

        {/* Corner optical crop marks */}
        {!compact && (
          <>
            <span className="vx-loader-corner absolute -top-2 -left-2 h-2.5 w-2.5 border-t border-l border-signal/70" />
            <span className="vx-loader-corner absolute -top-2 -right-2 h-2.5 w-2.5 border-t border-r border-signal/70" />
            <span className="vx-loader-corner absolute -bottom-2 -left-2 h-2.5 w-2.5 border-b border-l border-signal/70" />
            <span className="vx-loader-corner absolute -bottom-2 -right-2 h-2.5 w-2.5 border-b border-r border-signal/70" />
          </>
        )}

        {/* Breathing diamond prism core */}
        <span className="vx-loader-core h-3.5 w-3.5 rotate-45 rounded-[2px] border border-signal bg-foreground" />
      </div>

      {/* Wordmark + status */}
      <div className="flex flex-col items-center gap-2 text-center">
        {!compact && (
          <div className="vx-loader-wordmark flex items-baseline gap-2">
            <span className="font-serif text-3xl tracking-[-0.02em] text-foreground">
              Vexel
            </span>
            <span className="font-mono text-[10px] tracking-[0.26em] text-signal uppercase">
              UI
            </span>
          </div>
        )}

        {showBar && !compact && (
          <div className="relative h-px w-44 overflow-hidden rounded-full bg-border-strong">
            <span className="vx-loader-bar absolute inset-0 origin-left bg-gradient-to-r from-signal/40 via-signal to-foreground" />
          </div>
        )}

        <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}
