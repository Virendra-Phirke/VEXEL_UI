"use client";

import { useState } from "react";
import { Compass, MapPin, Navigation, Plane, Sun } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function RouteLegConnector({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3.5 py-3 font-mono text-[10px]">
      <span className="font-semibold text-foreground">BOM</span>
      <span className="flex flex-1 items-center gap-1.5">
        <span className="h-px flex-1 bg-border-strong" />
        <Plane className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        <span className="h-px flex-1 bg-border-strong" />
      </span>
      <span className="font-semibold text-foreground">SFO</span>
    </div>
  );
}

function TimezoneOverlapBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3 font-mono text-[8.5px]">
      <div className="flex justify-between text-muted-foreground">
        <span>IST 19:30</span>
        <span style={{ color: a }}>3h overlap</span>
        <span>PST 06:00</span>
      </div>
      <div className="relative h-2.5 overflow-hidden rounded-full bg-stage">
        <span style={{ left: "35%", width: "26%", backgroundColor: a }} className="absolute inset-y-0 rounded-full" />
      </div>
    </div>
  );
}

function GateBoardingStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="grid w-64 grid-cols-3 divide-x divide-border rounded-xl border border-border-strong bg-surface py-2.5 text-center font-mono">
      <div><span className="block text-[7.5px] text-muted-foreground">GATE</span><span className="text-xs font-bold text-foreground">B14</span></div>
      <div><span className="block text-[7.5px] text-muted-foreground">GROUP</span><span className="text-xs font-bold" style={{ color: a }}>02</span></div>
      <div><span className="block text-[7.5px] text-muted-foreground">BOARD</span><span className="text-xs font-bold text-foreground tabular-nums">14:20</span></div>
    </div>
  );
}

function LiveEtaBeacon({ config }: ComponentPreviewProps) {
  const [mins, setMins] = useState(6);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setMins((m) => (m <= 1 ? 12 : m - 1))}
      className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-2 font-mono text-[10px] text-foreground"
    >
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" aria-hidden="true" />
      <span className="tabular-nums">Arriving in {mins} min</span>
    </button>
  );
}

function WeatherUvGauge({ config }: ComponentPreviewProps) {
  const [uv, setUv] = useState(5);
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setUv((u) => (u >= 11 ? 1 : u + 2))}
      className="w-56 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3 text-left font-mono"
    >
      <span className="flex items-center justify-between text-[9.5px] text-foreground">
        <span className="inline-flex items-center gap-1.5"><Sun className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />UV Index</span>
        <span className="tabular-nums" style={{ color: a }}>{uv} / 11</span>
      </span>
      <span className="block h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <span
          style={{
            transform: `scaleX(${(uv / 11).toFixed(2)})`,
            transformOrigin: "left",
            backgroundColor: a,
            transition: "transform 220ms ease",
          }}
          className="block h-full w-full"
        />
      </span>
    </button>
  );
}

function CompassBearingDial({ config }: ComponentPreviewProps) {
  const [deg, setDeg] = useState(42);
  const a = nextAccent(config, "#60a5fa");
  return (
    <button
      type="button"
      onClick={() => setDeg((d) => (d + 45) % 360)}
      className="inline-flex items-center gap-3 rounded-xl border border-border-strong bg-surface px-4 py-2.5 font-mono text-[10px] text-foreground"
    >
      <Compass
        className="h-5 w-5"
        style={{
          color: a,
          transform: `rotate(${deg}deg)`,
          transition: "transform 260ms cubic-bezier(0.23,1,0.32,1)",
        }}
        aria-hidden="true"
      />
      <span className="tabular-nums">{deg}° NE</span>
    </button>
  );
}

function PickupZoneCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center gap-2.5 rounded-xl border border-border-strong bg-surface p-3 text-left">
      <span
        style={{ backgroundColor: `${a}24`, color: a }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 text-[10px]">
        <span className="block truncate font-medium text-foreground">Terminal 2 · Curb C</span>
        <span className="block text-muted-foreground">2 min walk from exit</span>
      </span>
    </div>
  );
}

function FlightDelayNotice({ config }: ComponentPreviewProps) {
  const a = nextSecondary(config, "#f59e0b");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-warning/40 bg-warning/10 px-3 py-2 font-mono text-[9.5px]">
      <span className="text-warning">Delayed +25m</span>
      <span className="tabular-nums text-foreground" style={{ color: a }}>New: 16:45</span>
    </div>
  );
}

function MapClusterBubble({ config }: ComponentPreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button
      type="button"
      onClick={() => setExpanded((e) => !e)}
      aria-pressed={expanded}
      aria-label="Toggle map cluster"
      className="flex items-center gap-2"
    >
      <span
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-bold shadow-lg"
      >
        {expanded ? "4" : "18"}
      </span>
      {expanded && (
        <span className="rounded-full border border-border-strong bg-surface px-2.5 py-1 font-mono text-[9px] text-foreground">
          +14 zoomed pins
        </span>
      )}
    </button>
  );
}

function ParkingTimerRing({ config }: ComponentPreviewProps) {
  const [mins, setMins] = useState(45);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setMins((m) => (m >= 90 ? 15 : m + 15))}
      className="flex items-center gap-2.5 rounded-xl border border-border-strong bg-surface px-3.5 py-2.5 font-mono text-[10px] text-foreground"
    >
      <Navigation className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
      <span className="tabular-nums">P-Level 3 · {mins}m left</span>
    </button>
  );
}

export const MAPS_GEO_PREVIEWS: PreviewMap = {
  "geo-route-leg-connector": RouteLegConnector,
  "geo-timezone-overlap": TimezoneOverlapBar,
  "geo-gate-boarding-strip": GateBoardingStrip,
  "geo-live-eta-beacon": LiveEtaBeacon,
  "geo-weather-uv-gauge": WeatherUvGauge,
  "geo-compass-bearing-dial": CompassBearingDial,
  "geo-pickup-zone-card": PickupZoneCard,
  "geo-flight-delay-notice": FlightDelayNotice,
  "geo-map-cluster-bubble": MapClusterBubble,
  "geo-parking-timer-ring": ParkingTimerRing,
};
