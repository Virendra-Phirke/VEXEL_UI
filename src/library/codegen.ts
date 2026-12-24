import type { LibraryComponentMeta } from "@/library/catalog-meta";
import { EASING_CSS, type ConfigValues, type EasingId } from "@/library/types";

function toPascalCase(slug: string): string {
  const cleaned = slug
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
  return !cleaned || /^[0-9]/.test(cleaned) ? "VexelComponent" : cleaned;
}

function safeJson(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(/</g, "\\u003c");
}

export interface GeneratedUiSnippet {
  tsx: string;
  css: string;
  filename: string;
  lineCount: number;
}

export function generateComponentSnippet(
  def: LibraryComponentMeta,
  config: ConfigValues,
): GeneratedUiSnippet {
  const componentName = toPascalCase(def.slug);
  const duration = Number(config.duration ?? 220);
  const easingKey = String(config.easing ?? "ease-out") as EasingId;
  const easing = EASING_CSS[easingKey] ?? EASING_CSS["ease-out"];
  const accent = String(config.accent ?? "#8fa2ff");
  const radius = Number(config.radius ?? 8);
  const intensity = Number(config.intensity ?? 1);
  const scale = Number(config.scale ?? 1);
  const opacity = Number(config.opacity ?? 1);
  const borderWidth = Number(config.borderWidth ?? 1);
  const paused = Boolean(config.paused ?? false);
  const disabled = Boolean(config.disabled ?? false);
  const secondaryColor =
    typeof config.secondaryColor === "string" && config.secondaryColor ? config.secondaryColor : undefined;
  const glowStrength = typeof config.glowStrength === "number" && config.glowStrength > 0 ? config.glowStrength : 0;
  const blurAmount = typeof config.blurAmount === "number" && config.blurAmount > 0 ? config.blurAmount : 0;
  const direction = config.direction === "reverse" ? "reverse" : undefined;
  const loopMode = typeof config.loopMode === "string" && config.loopMode !== "infinite" ? config.loopMode : undefined;
  const fontVariant = typeof config.fontVariant === "string" ? config.fontVariant : undefined;
  const surface = typeof config.surface === "string" && config.surface ? config.surface : undefined;
  const ink = typeof config.ink === "string" && config.ink ? config.ink : undefined;
  const label = String(config.label ?? config.text ?? def.name);

  const extraCssLines: string[] = [];
  if (secondaryColor) extraCssLines.push(`  --fx-secondary: ${secondaryColor};`);
  if (glowStrength > 0 || blurAmount > 0) {
    const filters: string[] = [];
    if (glowStrength > 0) {
      filters.push(`drop-shadow(0 0 ${glowStrength}px color-mix(in srgb, var(--fx-accent) 55%, transparent))`);
    }
    if (blurAmount > 0) filters.push(`blur(${blurAmount}px)`);
    extraCssLines.push(`  filter: ${filters.join(" ")};`);
  }
  if (fontVariant === "mono") extraCssLines.push(`  font-family: var(--font-jetbrains-mono), ui-monospace, monospace;`);
  if (fontVariant === "serif") extraCssLines.push(`  font-family: var(--font-instrument-serif), Georgia, serif;`);
  if (direction) extraCssLines.push(`  animation-direction: ${direction};`);
  if (loopMode === "alternate") extraCssLines.push(`  animation-direction: alternate;`);
  if (loopMode === "once") extraCssLines.push(`  animation-iteration-count: 1;`);
  if (paused) extraCssLines.push(`  animation-play-state: paused;`);
  const extraCss = extraCssLines.length > 0 ? `\n${extraCssLines.join("\n")}` : "";

  const css = `/* ${def.name} — GPU-composited micro-interaction (Vexel UI) */
/* Light & dark theme compatible via semantic CSS tokens. */
.fx-${def.slug} {
  --fx-dur: ${duration}ms;
  --fx-ease: ${easing};
  --fx-accent: ${accent};
  --fx-radius: ${radius}px;
  --fx-intensity: ${intensity};
  border-radius: var(--fx-radius);
  background-color: ${surface ?? "var(--surface, #0e0e11)"};
  color: ${ink ?? "var(--foreground, #f2f0ec)"};
  border: ${borderWidth}px solid var(--border-strong, #32323e);
  opacity: ${opacity};
  transform: scale(${scale});
  transition-property: ${def.properties.join(", ")};
  transition-duration: var(--fx-dur);
  transition-timing-function: var(--fx-ease);${extraCss}
}

.fx-${def.slug}:disabled {
  opacity: 0.45;
  pointer-events: none;
}

.fx-${def.slug}:active:not(:disabled) {
  transform: scale(${(scale * (1 - 0.03 * Math.min(intensity, 1.5))).toFixed(3)});
}

@media (hover: hover) and (pointer: fine) {
  .fx-${def.slug}:hover:not(:disabled) {
    transform: translateY(-${(2 * Math.min(intensity, 1.5)).toFixed(1)}px) scale(${scale});
  }
}

@media (prefers-reduced-motion: reduce) {
  .fx-${def.slug} {
    transition-duration: 0.01ms !important;
    animation: none !important;
  }
}
`;

  const isButtonLike = def.category === "buttons" || def.category === "toggles";
  const jsxMarkup = isButtonLike
    ? `<button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={style}
      className={\`fx-${def.slug} \${className}\`}
    >
      {label}
    </button>`
    : `<div
      aria-disabled={disabled || undefined}
      style={style}
      className={\`fx-${def.slug} \${className}\`}
    >
      {label}
    </div>`;

  const tsx = `// ${def.name} — generated by Vexel UI
// Category: ${def.category} | Animated properties: ${def.properties.join(", ")}
// Theme-aware (light & dark) using CSS custom properties.
"use client";

import type { CSSProperties } from "react";

export const DEFAULT_CONFIG = ${safeJson(config)};

export interface ${componentName}Props {
  label?: string;
  accent?: string;
  surface?: string;
  ink?: string;
  durationMs?: number;
  radius?: number;
  borderWidth?: number;
  scale?: number;
  opacity?: number;
  disabled?: boolean;
  paused?: boolean;${isButtonLike ? "\n  onClick?: () => void;" : ""}
  className?: string;
}

export function ${componentName}({
  label = ${JSON.stringify(label)},
  accent = ${JSON.stringify(accent)},
  surface,
  ink,
  durationMs = ${duration},
  radius = ${radius},
  borderWidth = ${borderWidth},
  scale = ${scale},
  opacity = ${opacity},
  disabled = ${disabled},
  paused = ${paused},${isButtonLike ? "\n  onClick," : ""}
  className = "",
}: ${componentName}Props) {
  const style = {
    "--fx-dur": \`\${durationMs}ms\`,
    "--fx-ease": "${easing}",
    "--fx-accent": accent,
    "--fx-radius": \`\${radius}px\`,
    "--fx-intensity": ${intensity},
    borderRadius: \`\${radius}px\`,
    borderWidth: \`\${borderWidth}px\`,
    backgroundColor: surface,
    color: ink,
    opacity,
    transform: \`scale(\${scale})\`,
    animationPlayState: paused ? "paused" : undefined,
  } as CSSProperties;

  return (
    ${jsxMarkup}
  );
}
`;

  return {
    tsx,
    css,
    filename: `${componentName}.tsx`,
    lineCount: tsx.split("\n").length,
  };
}
