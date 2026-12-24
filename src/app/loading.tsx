export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-background text-muted-foreground"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 rounded-full border-2 border-border-strong border-t-signal"
        style={{ animation: "fx-spin 0.8s linear infinite" }}
      />
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
        Loading Vexel UI…
      </span>
    </div>
  );
}
