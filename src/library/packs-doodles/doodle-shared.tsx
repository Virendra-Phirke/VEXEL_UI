"use client";

import { useState, type ComponentType, type CSSProperties } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";
import { cn } from "@/lib/utils";

export interface DoodleSpec {
  readonly slug: string;
  readonly name: string;
  readonly viewBox?: string;
  readonly wide?: boolean;
  /** Hand-drawn SVG primitives rendered inside a crisp stroke-adaptive vector frame */
  readonly body: readonly DoodlePrim[];
}

export type DoodlePrim =
  | readonly ["p", string] // path with stroke
  | readonly ["pf", string] // path with optional soft/solid secondary fill
  | readonly ["pa", string] // path filled solidly with accent
  | readonly ["c", number, number, number] // circle cx, cy, r (stroke)
  | readonly ["cf", number, number, number] // circle fill accent (dot/eye)
  | readonly ["e", number, number, number, number] // ellipse cx, cy, rx, ry
  | readonly ["r", number, number, number, number, number?] // rect x, y, w, h, rx
  | readonly ["l", number, number, number, number]; // line x1, y1, x2, y2

function dashForStyle(style: string): string | undefined {
  if (style === "dashed") return "6 4";
  if (style === "dotted") return "1.5 4.5";
  if (style === "sketchy") return "18 2 9 1.5";
  return undefined;
}

export function createDoodleComponent(spec: DoodleSpec): ComponentType<ComponentPreviewProps> {
  const viewBox = spec.viewBox ?? (spec.wide ? "0 0 180 48" : "0 0 80 80");

  function DoodlePreview({ config, compact }: ComponentPreviewProps) {
    const [replay, setReplay] = useState(0);
    const accent = readStr(config, "accent", "#8fa2ff");
    const secondary = readStr(config, "secondaryColor", accent);
    const strokeWidth = readNum(config, "strokeWidth", 2.2);
    const strokeStyle = readStr(config, "strokeStyle", "solid");
    const fillMode = readStr(config, "fillMode", "soft");
    const motion = readStr(config, "doodleMotion", "wiggle");
    const speed = Math.max(0.4, readNum(config, "speed", 1));
    const baseDur = readNum(config, "duration", 1400);
    const rotation = readNum(config, "rotation", 0);
    const flipX = config.flipX === true;
    const paused = config.paused === true;
    const showLabel = config.showLabel === true && !compact;
    const caption = readStr(config, "caption", spec.name);
    const customSize = readNum(config, "doodleSize", spec.wide ? 280 : 128);
    const svgStyle: CSSProperties | undefined = compact
      ? undefined
      : spec.wide
        ? { width: `${Math.round(customSize)}px`, height: `${Math.round(customSize * 0.28)}px` }
        : { width: `${Math.round(customSize)}px`, height: `${Math.round(customSize)}px` };

    const dash = dashForStyle(strokeStyle);
    const durMs = Math.round(baseDur / speed);
    const fillColor =
      fillMode === "none"
        ? "none"
        : fillMode === "solid"
          ? `color-mix(in srgb, ${secondary} 32%, transparent)`
          : `color-mix(in srgb, ${secondary} 14%, transparent)`;

    const animClass =
      paused || motion === "none"
        ? ""
        : motion === "draw"
          ? "vx-doodle-anim-draw"
          : `vx-doodle-anim-${motion}`;

    const btnStyle = {
      "--fx-dur": `${durMs}ms`,
      "--fx-accent": accent,
      transform: `rotate(${rotation}deg)${flipX ? " scaleX(-1)" : ""}`,
    } as CSSProperties;

    return (
      <button
        type="button"
        onClick={() => setReplay((n) => n + 1)}
        aria-label={`${spec.name} doodle — click to replay sketch`}
        title={`Click to redraw ${spec.name}`}
        style={btnStyle}
        className={cn(
          "vx-doodle-btn inline-flex flex-col items-center justify-center gap-1 rounded-lg bg-transparent p-1.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal",
          animClass,
          replay > 0 && "vx-doodle-draw-once",
        )}
      >
        <svg
          key={replay}
          viewBox={viewBox}
          fill="none"
          stroke={accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dash}
          style={svgStyle}
          aria-hidden="true"
          className={cn(
            "vx-doodle-svg block max-w-full",
            compact && (spec.wide ? "h-14 w-52" : "h-24 w-24"),
          )}
        >
          {spec.body.map((prim, idx) => {
            const kind = prim[0];
            if (kind === "p") {
              return <path key={idx} pathLength={1} className="vx-doodle-ink" d={prim[1]} />;
            }
            if (kind === "pf") {
              return <path key={idx} pathLength={1} className="vx-doodle-ink" d={prim[1]} fill={fillColor} />;
            }
            if (kind === "pa") {
              return <path key={idx} d={prim[1]} fill={accent} stroke="none" />;
            }
            if (kind === "c") {
              return <circle key={idx} pathLength={1} className="vx-doodle-ink" cx={prim[1]} cy={prim[2]} r={prim[3]} fill={fillColor} />;
            }
            if (kind === "cf") {
              return <circle key={idx} cx={prim[1]} cy={prim[2]} r={prim[3]} fill={accent} stroke="none" />;
            }
            if (kind === "e") {
              return <ellipse key={idx} pathLength={1} className="vx-doodle-ink" cx={prim[1]} cy={prim[2]} rx={prim[3]} ry={prim[4]} fill={fillColor} />;
            }
            if (kind === "r") {
              return (
                <rect
                  key={idx}
                  pathLength={1}
                  className="vx-doodle-ink"
                  x={prim[1]}
                  y={prim[2]}
                  width={prim[3]}
                  height={prim[4]}
                  rx={prim[5] ?? 2}
                  fill={fillColor}
                />
              );
            }
            return <line key={idx} pathLength={1} className="vx-doodle-ink" x1={prim[1]} y1={prim[2]} x2={prim[3]} y2={prim[4]} />;
          })}
        </svg>
        {showLabel && (
          <span
            style={{ color: accent }}
            className="max-w-28 truncate font-mono text-[9px] tracking-[0.06em] uppercase"
          >
            {caption}
          </span>
        )}
      </button>
    );
  }

  DoodlePreview.displayName = spec.name.replace(/[^a-zA-Z0-9]/g, "") + "Doodle";
  return DoodlePreview;
}

export function buildDoodleMap(
  specs: readonly DoodleSpec[],
): Record<string, ComponentType<ComponentPreviewProps>> {
  const out: Record<string, ComponentType<ComponentPreviewProps>> = {};
  for (const spec of specs) {
    out[spec.slug] = createDoodleComponent(spec);
  }
  return out;
}
