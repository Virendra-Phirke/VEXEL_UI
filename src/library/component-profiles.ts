import type { CategoryId, ConfigField, ConfigValues, EasingId } from "@/library/types";
import {
  ACCENT_FIELD,
  BORDER_WIDTH_FIELD,
  DISABLED_FIELD,
  DURATION_FIELD,
  EASING_FIELD,
  INK_FIELD,
  INTENSITY_FIELD,
  OPACITY_FIELD,
  PAUSED_FIELD,
  RADIUS_FIELD,
  SCALE_FIELD,
  SPEED_FIELD,
  SURFACE_FIELD,
} from "@/library/field-defs";

export interface RawComponentMeta {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  trigger: "hover" | "press" | "click" | "input" | "loop" | "pointer" | "drag";
  properties: string[];
  tags: string[];
  family?: string;
  archetype?: CategoryId;
  defaults: ConfigValues;
  controls: readonly ConfigField[];
}

// Curated dark & light accessible accent palettes tuned per domain mood
const PALETTES = {
  cobalt: ["#8fa2ff", "#60a5fa", "#7aa2f7", "#6d8dff", "#5c73d6", "#93b4ff"],
  emerald: ["#34d399", "#52c48c", "#4ade80", "#2dd4bf", "#38bdf8", "#10b981"],
  amber: ["#e3b261", "#f59e0b", "#e0ad52", "#fbbf24", "#d9a05b", "#f0a957"],
  coral: ["#f06464", "#ea6a47", "#fb7185", "#f87171", "#e56767", "#ef5350"],
  iris: ["#c4a7ff", "#f472b6", "#a78bfa", "#e879f9", "#b794f4", "#d8b4fe"],
  slate: ["#7f9cf5", "#68b5a0", "#c9a66b", "#9ca3ff", "#70a1ff", "#88c0d0"],
} as const;

const EASING_CYCLE: readonly EasingId[] = ["ease-out", "spring", "ease-in-out", "linear"];

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickPaletteForComponent(slug: string, category: CategoryId, hash: number): string {
  const s = slug.toLowerCase();
  if (/danger|delete|error|alert|conflict|stack-trace|overage|stamp|laser|live-red|revoke|scarcity|critical/.test(s)) {
    return PALETTES.coral[hash % PALETTES.coral.length]!;
  }
  if (/success|check|verify|verified|pass|coverage|battery|signal|ecg|radar|uptime|health|deploy|ready|shipping|refund|warranty|terminal|hex|cron|flag|habit|commit|audit|focus-peaking|branch/.test(s)) {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (/star|rating|gold|amber|bpm|kelvin|temp|exposure|drum|auction|due|maintenance|incident|warning|lint|award|milestone|keycap|trophy|hourglass|pendulum|squash|zoom-ring|clip-trimmer/.test(s)) {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (/prism|foil|holo|morph|blob|graphql|hue|sat|gradient|blend|conic|iris|helix|origami|ribbon|sparkle|welcome|aurora|chroma|glitch/.test(s)) {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "doodle-social") {
    if (/whatsapp|spotify|cal/.test(s)) return PALETTES.emerald[hash % PALETTES.emerald.length]!;
    if (/youtube|gmail|instagram|dribbble|reddit/.test(s)) return PALETTES.coral[hash % PALETTES.coral.length]!;
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "doodle-hero") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "portfolio-blocks" || category === "case-study-ui") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "workflow-ui" || category === "mobile-ui" || category === "collab-ui" || category === "data-ops") {
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "spatial-3d" || category === "media-lab") {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "maps-geo" || category === "dev-observability") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "auth-security" || category === "workspace-ops") {
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "fintech-ui" || category === "a11y-controls" || category === "ecommerce-store") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "chat-messaging" || category === "calendar-time") {
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "analytics-kpis" || category === "system-states") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "saas-ui") {
    return PALETTES.slate[hash % PALETTES.slate.length]!;
  }
  if (category === "studio-ui") {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "doodle-scenes") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "shader-bgs" || category === "motion-blocks") {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "ai-ui") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "halo-widgets") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "magic-text" || category === "reactbits-motion") {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "magic-surfaces" || category === "animate-numbers") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "magic-cards" || category === "reactbits-media") {
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "magic-mockups") {
    return PALETTES.slate[hash % PALETTES.slate.length]!;
  }
  if (category === "animate-primitives") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "doodle-nature" || category === "doodle-dividers") {
    return PALETTES.emerald[hash % PALETTES.emerald.length]!;
  }
  if (category === "doodle-shapes" || category === "doodle-expressions") {
    return PALETTES.amber[hash % PALETTES.amber.length]!;
  }
  if (category === "doodle-annotations" || category === "doodle-icons") {
    return PALETTES.coral[hash % PALETTES.coral.length]!;
  }
  if (category === "doodle-arrows" || category === "doodle-tech") {
    return PALETTES.iris[hash % PALETTES.iris.length]!;
  }
  if (category === "charts" || category === "metrics" || category === "dashboards" || category === "code") {
    return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
  }
  if (category === "commerce" || category === "tables" || category === "layout-shells") {
    return PALETTES.slate[hash % PALETTES.slate.length]!;
  }
  return PALETTES.cobalt[hash % PALETTES.cobalt.length]!;
}

const makeSelect = (
  key: string,
  label: string,
  values: readonly { label: string; value: string }[],
): ConfigField => ({ key, label, type: "select", options: values });

const makeRange = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  unit?: string,
): ConfigField => ({ key, label, type: "range", min, max, step, unit });

const makeBool = (key: string, label: string): ConfigField => ({
  key,
  label,
  type: "boolean",
});

const makeText = (key: string, label: string): ConfigField => ({
  key,
  label,
  type: "text",
});

const makeColor = (key: string, label: string): ConfigField => ({
  key,
  label,
  type: "color",
});

const DENSITY_OPTIONS = [
  { label: "Compact", value: "compact" },
  { label: "Normal", value: "normal" },
  { label: "Roomy", value: "roomy" },
] as const;

const ELEVATION_OPTIONS = [
  { label: "Flat", value: "flat" },
  { label: "Soft Shadow", value: "soft" },
  { label: "Deep Studio", value: "deep" },
] as const;

const FONT_VARIANT_OPTIONS = [
  { label: "Mono", value: "mono" },
  { label: "Sans", value: "sans" },
  { label: "Editorial Serif", value: "serif" },
] as const;

const LOOP_MODE_OPTIONS = [
  { label: "Infinite", value: "infinite" },
  { label: "Alternate", value: "alternate" },
  { label: "Play Once", value: "once" },
] as const;

const SYNTAX_OPTIONS = [
  { label: "Follow Theme", value: "theme" },
  { label: "Midnight", value: "midnight" },
  { label: "Archival Paper", value: "archival" },
  { label: "Terminal Emerald", value: "emerald" },
] as const;

function getCategoryExtraProfile(
  item: RawComponentMeta,
  hash: number,
): { controls: ConfigField[]; defaults: ConfigValues } {
  const s = item.slug.toLowerCase();
  // Deterministic per-slug independent mixing so every field varies freely without lockstep cycles
  const h2 = hashSlug(`${item.slug}:motion`);
  const h3 = hashSlug(`${item.slug}:shape`);
  const baseRadius = [0, 4, 6, 8, 10, 12, 14, 16, 999][h3 % 9]!;
  const pillOk = ["buttons", "badges", "marquees"].includes(item.category) || /pill|badge|dot|chip|knob|dial|vinyl|shutter|volume/.test(s);
  const tunedRadius = baseRadius === 999 && !pillOk ? 10 : baseRadius;

  // Deterministic per-slug step so every component receives a genuinely distinct cadence
  const baseDuration = 110 + (h2 % 40) * 10; // 110ms – 500ms in crisp 10ms steps
  const longDuration = 800 + (h2 % 60) * 20; // 800ms – 1980ms for loops/ambient fx
  const baseEasing =
    item.category === "motion-fx"
      ? (["ease-in-out", "linear", "spring", "ease-out"] as const)[(h2 >>> 3) % 4]!
      : EASING_CYCLE[(h2 >>> 3) % EASING_CYCLE.length]!;

  switch (item.category) {
    case "buttons":
      return {
        controls: [
          makeSelect("variant", "Button Style", [
            { label: "Solid", value: "solid" },
            { label: "Outline", value: "outline" },
            { label: "Soft Tint", value: "soft" },
          ]),
          makeRange("padding", "Padding", 0, 20, 2, "px"),
          makeRange("hoverLift", "Hover Lift", 0, 8, 1, "px"),
          makeRange("letterSpacing", "Tracking", 0, 16, 1, "%"),
          makeSelect("fontWeight", "Weight", [
            { label: "Normal (400)", value: "400" },
            { label: "Medium (500)", value: "500" },
            { label: "Semibold (600)", value: "600" },
          ]),
          DISABLED_FIELD,
        ],
        defaults: {
          variant: (["solid", "outline", "soft"] as const)[hash % 3]!,
          padding: 0,
          hoverLift: 1 + (hash % 4),
          letterSpacing: (hash % 4) * 2,
          fontWeight: (["500", "600", "400"] as const)[hash % 3]!,
          duration: baseDuration,
          easing: baseEasing,
          disabled: false,
        },
      };

    case "toggles":
      return {
        controls: [
          makeSelect("trackStyle", "Track Style", [
            { label: "Rounded Pill", value: "pill" },
            { label: "Sharp Instrument", value: "sharp" },
            { label: "Outline Track", value: "outline" },
          ]),
          makeRange("padding", "Spacing", 0, 16, 2, "px"),
          makeBool("showStateText", "Show State Label"),
          makeColor("secondaryColor", "Off Track Tint"),
          DISABLED_FIELD,
        ],
        defaults: {
          trackStyle: (["pill", "outline", "sharp"] as const)[hash % 3]!,
          padding: (hash % 3) * 2,
          showStateText: hash % 2 === 0,
          secondaryColor: "#4b5563",
          radius: tunedRadius,
          duration: baseDuration,
          easing: hash % 2 === 0 ? "spring" : "ease-out",
          disabled: false,
        },
      };

    case "inputs":
      return {
        controls: [
          makeText("placeholder", "Placeholder"),
          makeSelect("size", "Field Size", DENSITY_OPTIONS),
          BORDER_WIDTH_FIELD,
          makeBool("errorState", "Error State"),
          makeBool("showHelper", "Show Helper Hint"),
          makeSelect("fontVariant", "Font Voice", FONT_VARIANT_OPTIONS),
          DISABLED_FIELD,
        ],
        defaults: {
          placeholder: `Enter ${item.tags[0] ?? "value"}…`,
          size: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          borderWidth: 1 + (hash % 2),
          errorState: /shake|validation/.test(s),
          showHelper: hash % 2 === 0,
          fontVariant: /otp|card|copy|mask|password/.test(s) ? "mono" : "sans",
          radius: tunedRadius,
          duration: baseDuration,
          easing: baseEasing,
          disabled: false,
        },
      };

    case "cards":
      return {
        controls: [
          makeSelect("elevation", "Elevation", ELEVATION_OPTIONS),
          BORDER_WIDTH_FIELD,
          makeRange("padding", "Inner Padding", 0, 24, 4, "px"),
          makeColor("secondaryColor", "Glow / Edge Tint"),
          makeBool("glassSurface", "Frosted Surface"),
          makeRange("blurAmount", "Backdrop Blur", 0, 12, 1, "px"),
        ],
        defaults: {
          elevation: (["soft", "flat", "deep"] as const)[hash % 3]!,
          borderWidth: 1,
          padding: (hash % 4) * 4,
          secondaryColor: PALETTES.iris[hash % PALETTES.iris.length]!,
          glassSurface: /glass|foil/.test(s),
          blurAmount: /glass/.test(s) ? 6 : 0,
          radius: Math.max(6, Math.min(20, tunedRadius || 12)),
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "navigation":
      return {
        controls: [
          makeSelect("activeStyle", "Active Indicator", [
            { label: "Filled Pill", value: "pill" },
            { label: "Underline Rule", value: "rule" },
            { label: "Border Outline", value: "outline" },
          ]),
          makeSelect("density", "Item Density", DENSITY_OPTIONS),
          makeRange("gap", "Item Gap", 0, 16, 2, "px"),
          makeBool("uppercase", "Uppercase Labels"),
          BORDER_WIDTH_FIELD,
        ],
        defaults: {
          activeStyle: (["pill", "rule", "outline"] as const)[hash % 3]!,
          density: (["normal", "compact", "roomy"] as const)[hash % 3]!,
          gap: 2 + (hash % 4) * 2,
          uppercase: hash % 2 === 0,
          borderWidth: 1,
          radius: tunedRadius,
          duration: 140 + (hash % 7) * 25,
          easing: baseEasing,
        },
      };

    case "feedback":
      return {
        controls: [
          SPEED_FIELD,
          makeSelect("loopMode", "Playback Mode", LOOP_MODE_OPTIONS),
          makeRange("glowStrength", "Ambient Glow", 0, 40, 4, "px"),
          makeSelect("elevation", "Frame Depth", ELEVATION_OPTIONS),
          PAUSED_FIELD,
        ],
        defaults: {
          speed: Number((0.7 + (hash % 9) * 0.15).toFixed(2)),
          loopMode: "infinite",
          glowStrength: hash % 3 === 0 ? 12 : 0,
          elevation: "flat",
          radius: tunedRadius,
          duration: longDuration,
          easing: baseEasing,
          paused: false,
        },
      };

    case "badges":
      return {
        controls: [
          makeSelect("badgeStyle", "Badge Style", [
            { label: "Soft Tint", value: "soft" },
            { label: "Solid Fill", value: "solid" },
            { label: "Hairline", value: "outline" },
          ]),
          makeBool("uppercase", "Uppercase Text"),
          makeRange("letterSpacing", "Letter Spacing", 0, 20, 2, "%"),
          makeRange("padding", "Padding", 0, 14, 2, "px"),
          BORDER_WIDTH_FIELD,
        ],
        defaults: {
          badgeStyle: (["soft", "outline", "solid"] as const)[hash % 3]!,
          uppercase: true,
          letterSpacing: 4 + (hash % 5) * 2,
          padding: 0,
          borderWidth: 1,
          radius: hash % 2 === 0 ? 999 : 6,
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "text":
      return {
        controls: [
          makeSelect("fontVariant", "Typeface", FONT_VARIANT_OPTIONS),
          makeRange("fontSize", "Scale Adjust", 12, 26, 1, "px"),
          makeRange("letterSpacing", "Tracking", 0, 24, 2, "%"),
          makeRange("lineHeight", "Line Height", 1.0, 2.0, 0.1),
          makeSelect("fontWeight", "Weight", [
            { label: "Light (300)", value: "300" },
            { label: "Regular (400)", value: "400" },
            { label: "Medium (500)", value: "500" },
            { label: "Semibold (600)", value: "600" },
          ]),
          makeRange("blurAmount", "Soft Blur FX", 0, 6, 1, "px"),
        ],
        defaults: {
          fontVariant: /cipher|scramble|typewriter|ticker/.test(s) ? "mono" : (hash % 2 === 0 ? "serif" : "sans"),
          fontSize: 15 + (hash % 6),
          letterSpacing: (hash % 5) * 2,
          lineHeight: Number((1.1 + (hash % 4) * 0.15).toFixed(2)),
          fontWeight: (["400", "500", "600"] as const)[hash % 3]!,
          blurAmount: 0,
          radius: 4,
          duration: 320 + (hash % 10) * 60,
          easing: baseEasing,
        },
      };

    case "overlays":
    case "callouts":
      return {
        controls: [
          makeSelect("elevation", "Shadow Depth", ELEVATION_OPTIONS),
          BORDER_WIDTH_FIELD,
          makeRange("padding", "Padding", 0, 24, 4, "px"),
          makeRange("blurAmount", "Surface Blur", 0, 12, 1, "px"),
          makeSelect("tone", "Notice Tone", [
            { label: "Neutral", value: "neutral" },
            { label: "Info", value: "info" },
            { label: "Success", value: "success" },
            { label: "Warning", value: "warning" },
          ]),
          makeBool("dismissible", "Dismissible"),
        ],
        defaults: {
          elevation: item.category === "overlays" ? "deep" : "soft",
          borderWidth: 1,
          padding: (hash % 3) * 4,
          blurAmount: 0,
          tone: /warn|amber/.test(s) ? "warning" : /success|check/.test(s) ? "success" : "info",
          dismissible: hash % 2 === 0,
          radius: Math.max(6, Math.min(18, tunedRadius || 10)),
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "cursors":
    case "media":
      return {
        controls: [
          INTENSITY_FIELD,
          makeRange("padding", "Frame Padding", 0, 20, 4, "px"),
          makeRange("blurAmount", "Soft Blur", 0, 10, 1, "px"),
          makeRange("glowStrength", "Halo Glow", 0, 36, 4, "px"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Frame Depth", ELEVATION_OPTIONS),
        ],
        defaults: {
          intensity: Number((0.7 + (hash % 10) * 0.12).toFixed(2)),
          padding: (hash % 3) * 4,
          blurAmount: 0,
          glowStrength: hash % 2 === 0 ? 10 : 0,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "soft" : "flat",
          radius: Math.max(4, Math.min(16, tunedRadius || 8)),
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "backgrounds":
      return {
        controls: [
          SPEED_FIELD,
          makeRange("glowStrength", "Ambient Glow", 0, 40, 4, "px"),
          makeRange("blurAmount", "Diffusion Blur", 0, 14, 1, "px"),
          makeRange("padding", "Frame Padding", 0, 20, 4, "px"),
          PAUSED_FIELD,
        ],
        defaults: {
          speed: Number((0.6 + (hash % 8) * 0.2).toFixed(2)),
          glowStrength: 8 + (hash % 4) * 6,
          blurAmount: 0,
          padding: 0,
          radius: 10 + (hash % 4) * 2,
          duration: 1200 + (hash % 50) * 40,
          easing: "ease-in-out",
          paused: false,
        },
      };

    case "marquees":
      return {
        controls: [
          SPEED_FIELD,
          makeSelect("direction", "Scroll Direction", [
            { label: "Forward", value: "normal" },
            { label: "Reverse", value: "reverse" },
          ]),
          makeBool("pauseOnHover", "Pause on Hover"),
          makeRange("gap", "Item Spacing", 0, 20, 2, "px"),
          PAUSED_FIELD,
        ],
        defaults: {
          speed: Number((0.7 + (hash % 9) * 0.15).toFixed(2)),
          direction: hash % 2 === 0 ? "normal" : "reverse",
          pauseOnHover: true,
          gap: 4 + (hash % 4) * 2,
          radius: tunedRadius,
          duration: 2400 + (hash % 5) * 400,
          easing: "linear",
          paused: false,
        },
      };

    case "metrics":
    case "social":
    case "timelines":
    case "dividers":
      return {
        controls: [
          makeColor("secondaryColor", "Secondary Accent"),
          makeSelect("density", "Layout Density", DENSITY_OPTIONS),
          makeSelect("fontVariant", "Typography", FONT_VARIANT_OPTIONS),
          makeRange("padding", "Padding", 0, 20, 4, "px"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Depth", ELEVATION_OPTIONS),
        ],
        defaults: {
          secondaryColor: PALETTES.emerald[(hash + 2) % PALETTES.emerald.length]!,
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          fontVariant: item.category === "metrics" ? "mono" : "sans",
          padding: (hash % 3) * 4,
          borderWidth: item.category === "dividers" ? 0 : 1,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: tunedRadius,
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "sliders":
      return {
        controls: [
          makeColor("secondaryColor", "Track Accent"),
          makeSelect("thumbShape", "Thumb Shape", [
            { label: "Circle", value: "circle" },
            { label: "Vertical Bar", value: "bar" },
            { label: "Hollow Ring", value: "ring" },
          ]),
          makeBool("showTicks", "Show Tick Marks"),
          makeRange("padding", "Stage Padding", 0, 18, 2, "px"),
          makeSelect("fontVariant", "Readout Font", FONT_VARIANT_OPTIONS),
          makeRange("glowStrength", "Thumb Glow", 0, 24, 4, "px"),
          DISABLED_FIELD,
        ],
        defaults: {
          secondaryColor: PALETTES.slate[(hash + 1) % PALETTES.slate.length]!,
          thumbShape: (["circle", "bar", "ring"] as const)[hash % 3]!,
          showTicks: /notch|step|ev|aperture|fstop|bpm|column/.test(s) || hash % 2 === 0,
          padding: (hash % 4) * 2,
          fontVariant: "mono",
          glowStrength: /dial|knob|led|compass/.test(s) ? 12 : 0,
          radius: /pill/.test(s) ? 999 : tunedRadius,
          duration: baseDuration,
          easing: /dial|wheel|damping|stiffness/.test(s) ? "spring" : baseEasing,
          disabled: false,
        },
      };

    case "pickers":
      return {
        controls: [
          makeSelect("selectionStyle", "Active Style", [
            { label: "Solid Fill", value: "solid" },
            { label: "Outline Ring", value: "outline" },
            { label: "Soft Tint", value: "tint" },
          ]),
          makeSelect("density", "Option Spacing", DENSITY_OPTIONS),
          makeRange("padding", "Container Padding", 0, 18, 2, "px"),
          makeSelect("elevation", "Surface Depth", ELEVATION_OPTIONS),
          makeBool("showHex", /swatch|shade|tone|gradient/.test(s) ? "Show Color Codes" : "Show Badges"),
          BORDER_WIDTH_FIELD,
          DISABLED_FIELD,
        ],
        defaults: {
          selectionStyle: (["solid", "outline", "tint"] as const)[hash % 3]!,
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          padding: (hash % 3) * 2,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          showHex: hash % 2 === 0,
          borderWidth: 1,
          radius: /swatch|dot|toggle|unit/.test(s) ? 999 : Math.max(4, Math.min(16, tunedRadius)),
          duration: baseDuration,
          easing: /clock|anchor|hotkey|easing/.test(s) ? "spring" : baseEasing,
          disabled: false,
        },
      };

    case "charts":
      return {
        controls: [
          makeColor("secondaryColor", "Series B Color"),
          makeSelect("paletteMode", "Palette Mode", [
            { label: "Monochrome", value: "mono" },
            { label: "Dual Series", value: "duo" },
            { label: "Semantic", value: "semantic" },
          ]),
          makeRange("padding", "Chart Padding", 0, 20, 4, "px"),
          makeRange("glowStrength", "Series Glow", 0, 24, 4, "px"),
          makeBool("showGrid", "Show Gridlines"),
          makeBool("showValues", "Show Value Labels"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Card Depth", ELEVATION_OPTIONS),
        ],
        defaults: {
          secondaryColor: PALETTES.emerald[(hash + 3) % PALETTES.emerald.length]!,
          paletteMode: (["duo", "mono", "semantic"] as const)[hash % 3]!,
          padding: (hash % 3) * 4,
          glowStrength: /radar|radial|gauge|area/.test(s) ? 10 : 0,
          showGrid: /area|step|scatter|ohlc|candle|gantt/.test(s),
          showValues: hash % 2 === 0,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "tables":
      return {
        controls: [
          makeSelect("density", "Row Density", DENSITY_OPTIONS),
          makeSelect("fontVariant", "Data Font", FONT_VARIANT_OPTIONS),
          makeRange("padding", "Frame Padding", 0, 16, 2, "px"),
          BORDER_WIDTH_FIELD,
          makeBool("showHeader", "Show Header Row"),
          makeBool("zebraRows", "Alternating Tint"),
          makeSelect("elevation", "Container Depth", ELEVATION_OPTIONS),
          DISABLED_FIELD,
        ],
        defaults: {
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          fontVariant: /diff|env|dns|api|json|cookie|bundle|hash/.test(s) ? "mono" : "sans",
          padding: (hash % 3) * 2,
          borderWidth: 1,
          showHeader: /header|sort|pin|pricing|sticky/.test(s) || hash % 2 === 0,
          zebraRows: hash % 3 === 0,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
          disabled: false,
        },
      };

    case "code":
      return {
        controls: [
          makeSelect("syntaxTheme", "Syntax Theme", SYNTAX_OPTIONS),
          makeRange("fontSize", "Font Size", 10, 16, 1, "px"),
          makeRange("lineHeight", "Line Height", 1.2, 2.0, 0.1),
          makeBool("showLineNumbers", "Line Numbers"),
          makeBool("wrapLines", "Wrap Long Lines"),
          makeRange("padding", "Padding", 0, 20, 4, "px"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Block Depth", ELEVATION_OPTIONS),
        ],
        defaults: {
          syntaxTheme: /terminal|console|cli|build/.test(s)
            ? "emerald"
            : (["theme", "midnight", "archival", "emerald"] as const)[hash % 4]!,
          fontSize: /chip|timer|badge/.test(s) ? 11 : 11 + (hash % 4),
          lineHeight: Number((1.4 + (hash % 4) * 0.12).toFixed(2)),
          showLineNumbers: /diff|line|fold|stack|snippet|gutter/.test(s),
          wrapLines: /log|output|console/.test(s) || hash % 3 === 0,
          padding: (hash % 3) * 2,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: /chip|pill/.test(s) ? 999 : 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "media-players":
      return {
        controls: [
          SPEED_FIELD,
          makeRange("glowStrength", "Deck Glow", 0, 28, 4, "px"),
          makeSelect("density", "Control Size", DENSITY_OPTIONS),
          makeBool("autoLoop", "Auto Loop"),
          makeBool("muted", "Muted State"),
          makeSelect("elevation", "Deck Depth", ELEVATION_OPTIONS),
          PAUSED_FIELD,
          DISABLED_FIELD,
        ],
        defaults: {
          speed: Number((0.75 + (hash % 7) * 0.15).toFixed(2)),
          glowStrength: /vinyl|eq|live|shutter|meter/.test(s) ? 14 : 0,
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          autoLoop: /vinyl|cassette|loop|eq/.test(s),
          muted: false,
          elevation: hash % 2 === 0 ? "soft" : "deep",
          radius: /vinyl|shutter|volume|knob/.test(s) ? 999 : 6 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
          paused: false,
          disabled: false,
        },
      };

    case "commerce":
      return {
        controls: [
          makeSelect("currency", "Currency", [
            { label: "USD ($)", value: "USD" },
            { label: "EUR (€)", value: "EUR" },
            { label: "GBP (£)", value: "GBP" },
            { label: "JPY (¥)", value: "JPY" },
          ]),
          makeSelect("buttonStyle", "Action Style", [
            { label: "Solid", value: "solid" },
            { label: "Outline", value: "outline" },
            { label: "Pill", value: "pill" },
          ]),
          makeBool("showBadge", "Show Promo Badge"),
          makeBool("taxIncluded", "Tax Inclusive"),
          makeRange("padding", "Card Padding", 0, 20, 4, "px"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Depth", ELEVATION_OPTIONS),
          DISABLED_FIELD,
        ],
        defaults: {
          currency: (["USD", "EUR", "GBP", "JPY"] as const)[hash % 4]!,
          buttonStyle: (["solid", "pill", "outline"] as const)[hash % 3]!,
          showBadge: /promo|bundle|sale|tier|drop|auction/.test(s) || hash % 2 === 0,
          taxIncluded: hash % 3 === 0,
          padding: (hash % 3) * 4,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "soft" : "flat",
          radius: 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: /cart|heart|qty|bid/.test(s) ? "spring" : baseEasing,
          disabled: false,
        },
      };

    case "editors":
      return {
        controls: [
          makeSelect("density", "Toolbar Size", DENSITY_OPTIONS),
          makeRange("gap", "Control Gap", 0, 14, 2, "px"),
          makeRange("padding", "Bar Padding", 0, 16, 2, "px"),
          makeBool("snapToGrid", "Snap to Grid"),
          makeBool("showShortcuts", "Show Key Hints"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Bar Depth", ELEVATION_OPTIONS),
          DISABLED_FIELD,
        ],
        defaults: {
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          gap: (hash % 4) * 2,
          padding: (hash % 3) * 2,
          snapToGrid: /snap|grid|align|distribute|crop/.test(s),
          showShortcuts: hash % 2 === 0,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
          disabled: false,
        },
      };

    case "dashboards":
      return {
        controls: [
          makeColor("secondaryColor", "Status Color"),
          makeSelect("density", "Card Density", DENSITY_OPTIONS),
          makeRange("padding", "Inner Padding", 0, 20, 4, "px"),
          makeBool("showTimestamp", "Show Timestamp"),
          makeBool("showStatusDot", "Show Status Dot"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Elevation", ELEVATION_OPTIONS),
          DISABLED_FIELD,
        ],
        defaults: {
          secondaryColor: PALETTES.emerald[(hash + 1) % PALETTES.emerald.length]!,
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          padding: (hash % 3) * 4,
          showTimestamp: /deploy|audit|log|incident|agenda|due/.test(s) || hash % 2 === 0,
          showStatusDot: true,
          borderWidth: 1,
          elevation: hash % 2 === 0 ? "flat" : "soft",
          radius: 4 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: baseEasing,
          disabled: false,
        },
      };

    case "onboarding":
      return {
        controls: [
          makeSelect("alignment", "Alignment", [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
          ]),
          makeSelect("stepStyle", "Step Style", [
            { label: "Dots", value: "dots" },
            { label: "Progress Bar", value: "bar" },
            { label: "Numbers", value: "numbers" },
          ]),
          makeBool("showSkip", "Show Skip Link"),
          makeRange("padding", "Card Padding", 0, 24, 4, "px"),
          makeSelect("elevation", "Surface Depth", ELEVATION_OPTIONS),
          BORDER_WIDTH_FIELD,
          DISABLED_FIELD,
        ],
        defaults: {
          alignment: /welcome|carousel|empty|ready|star/.test(s) ? "center" : "left",
          stepStyle: (["dots", "bar", "numbers"] as const)[hash % 3]!,
          showSkip: hash % 2 === 0,
          padding: (hash % 3) * 4,
          elevation: hash % 2 === 0 ? "soft" : "flat",
          borderWidth: 1,
          radius: 6 + (h3 % 6) * 2,
          duration: baseDuration,
          easing: /beacon|seal|confetti|progress/.test(s) ? "spring" : baseEasing,
          disabled: false,
        },
      };

    case "motion-fx":
      return {
        controls: [
          makeColor("secondaryColor", "Secondary Color"),
          SPEED_FIELD,
          INTENSITY_FIELD,
          makeSelect("loopMode", "Loop Mode", LOOP_MODE_OPTIONS),
          makeSelect("direction", "Direction", [
            { label: "Normal", value: "normal" },
            { label: "Reverse", value: "reverse" },
          ]),
          makeRange("glowStrength", "Kinetic Glow", 0, 40, 4, "px"),
          makeRange("blurAmount", "Motion Blur", 0, 8, 1, "px"),
          PAUSED_FIELD,
        ],
        defaults: {
          secondaryColor: PALETTES.iris[(hash + 2) % PALETTES.iris.length]!,
          speed: Number((0.6 + (hash % 10) * 0.14).toFixed(2)),
          intensity: Number((0.75 + (hash % 8) * 0.12).toFixed(2)),
          loopMode: (["infinite", "alternate", "infinite"] as const)[hash % 3]!,
          direction: hash % 5 === 0 ? "reverse" : "normal",
          glowStrength: 8 + (hash % 5) * 6,
          blurAmount: 0,
          radius: 6 + (hash % 6) * 3,
          duration: longDuration,
          easing: baseEasing,
          paused: false,
        },
      };

    case "layout-shells":
      return {
        controls: [
          makeRange("padding", "Padding", 0, 28, 4, "px"),
          makeRange("gap", "Inner Gap", 0, 20, 2, "px"),
          BORDER_WIDTH_FIELD,
          makeSelect("elevation", "Elevation", ELEVATION_OPTIONS),
          makeSelect("density", "Scale Density", DENSITY_OPTIONS),
          makeSelect("fontVariant", "Heading Voice", FONT_VARIANT_OPTIONS),
          makeBool("showDivider", "Show Divider"),
        ],
        defaults: {
          padding: (hash % 4) * 4,
          gap: 2 + (hash % 5) * 2,
          borderWidth: 1,
          elevation: (["flat", "soft", "deep"] as const)[hash % 3]!,
          density: (["compact", "normal", "roomy"] as const)[hash % 3]!,
          fontVariant: /quote|masthead|drop-cap|footnote/.test(s) ? "serif" : "sans",
          showDivider: /divider|header|footer|subheader|breadcrumb/.test(s),
          radius: 4 + (h3 % 7) * 2,
          duration: baseDuration,
          easing: baseEasing,
        },
      };

    case "doodle-arrows":
    case "doodle-shapes":
    case "doodle-annotations":
    case "doodle-icons":
    case "doodle-nature":
    case "doodle-expressions":
    case "doodle-tech":
    case "doodle-dividers":
    case "doodle-social":
    case "doodle-hero":
    case "doodle-scenes": {
      const h4 = hashSlug(`${item.slug}:doodle`);
      const strokeChoices = [1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25] as const;
      const styleChoices = ["solid", "sketchy", "dashed", "dotted"] as const;
      const fillChoices = ["soft", "none", "solid"] as const;
      const motionChoices =
        item.category === "doodle-dividers"
          ? (["draw", "pulse", "float", "none"] as const)
          : item.category === "doodle-arrows" || item.category === "doodle-social"
            ? (["draw", "wiggle", "float", "bounce"] as const)
            : (["wiggle", "float", "bounce", "pulse", "tilt", "draw"] as const);
      const secPool = [
        ...PALETTES.cobalt,
        ...PALETTES.emerald,
        ...PALETTES.amber,
        ...PALETTES.coral,
        ...PALETTES.iris,
      ];
      const defaultSize =
        item.category === "doodle-dividers" || item.category === "doodle-scenes"
          ? 280
          : item.category === "doodle-hero"
            ? 200
            : item.category === "doodle-social"
              ? 156
              : 132;
      return {
        controls: [
          makeRange("doodleSize", "Doodle Size", 48, 300, 4, "px"),
          makeColor("secondaryColor", "Wash Tint"),
          makeRange("strokeWidth", "Ink Thickness", 1, 4, 0.25, "px"),
          makeSelect("strokeStyle", "Stroke Style", [
            { label: "Solid Ink", value: "solid" },
            { label: "Sketchy Pen", value: "sketchy" },
            { label: "Dashed", value: "dashed" },
            { label: "Dotted", value: "dotted" },
          ]),
          makeSelect("fillMode", "Fill Wash", [
            { label: "Soft Wash", value: "soft" },
            { label: "Outline Only", value: "none" },
            { label: "Solid Tint", value: "solid" },
          ]),
          makeSelect("doodleMotion", "Doodle Motion", [
            { label: "Wiggle", value: "wiggle" },
            { label: "Float", value: "float" },
            { label: "Bounce", value: "bounce" },
            { label: "Pulse", value: "pulse" },
            { label: "Tilt", value: "tilt" },
            { label: "Draw Loop", value: "draw" },
            { label: "Spin", value: "spin" },
            { label: "Still", value: "none" },
          ]),
          SPEED_FIELD,
          makeRange("rotation", "Tilt Angle", -25, 25, 1, "°"),
          makeBool("flipX", "Mirror Horizontal"),
          makeRange("glowStrength", "Ink Glow", 0, 28, 4, "px"),
          makeBool("showLabel", "Show Caption"),
          makeText("caption", "Caption Text"),
          PAUSED_FIELD,
        ],
        defaults: {
          doodleSize: defaultSize,
          secondaryColor: secPool[h4 % secPool.length]!,
          strokeWidth: strokeChoices[h3 % strokeChoices.length]!,
          strokeStyle: item.category === "doodle-social" ? "solid" : styleChoices[(h4 >>> 2) % styleChoices.length]!,
          fillMode: item.category === "doodle-arrows" || item.category === "doodle-dividers" ? "none" : fillChoices[(h4 >>> 4) % fillChoices.length]!,
          doodleMotion: motionChoices[(h2 >>> 2) % motionChoices.length]!,
          speed: Number((0.7 + (h4 % 8) * 0.15).toFixed(2)),
          rotation: item.category === "doodle-dividers" || item.category === "doodle-hero" || item.category === "doodle-scenes" ? 0 : ((h3 % 13) - 6) * 2,
          flipX: false,
          glowStrength: (h4 % 4) === 0 ? 8 : 0,
          showLabel: item.category === "doodle-social" || item.category === "doodle-scenes",
          caption: item.name,
          radius: 8,
          duration: 900 + (h2 % 70) * 25,
          easing: baseEasing,
          paused: false,
        },
      };
    }

    case "magic-text":
    case "magic-surfaces":
    case "magic-cards":
    case "magic-mockups":
    case "animate-primitives":
    case "animate-numbers":
    case "reactbits-motion":
    case "reactbits-media":
    case "shader-bgs":
    case "ai-ui":
    case "halo-widgets":
    case "motion-blocks":
    case "portfolio-blocks":
    case "case-study-ui":
    case "workflow-ui":
    case "saas-ui":
    case "studio-ui":
    case "mobile-ui":
    case "collab-ui":
    case "data-ops":
    case "spatial-3d":
    case "media-lab":
    case "maps-geo":
    case "auth-security":
    case "fintech-ui":
    case "dev-observability":
    case "a11y-controls":
    case "workspace-ops":
    case "chat-messaging":
    case "calendar-time":
    case "ecommerce-store":
    case "analytics-kpis":
    case "system-states": {
      const h5 = hashSlug(`${item.slug}:next`);
      const secPool = [
        ...PALETTES.cobalt,
        ...PALETTES.emerald,
        ...PALETTES.amber,
        ...PALETTES.coral,
        ...PALETTES.iris,
      ];
      return {
        controls: [
          makeColor("secondaryColor", "Secondary Color"),
          SPEED_FIELD,
          makeSelect("elevation", "Surface Depth", ELEVATION_OPTIONS),
          makeSelect("density", "Layout Density", DENSITY_OPTIONS),
          makeSelect("fontVariant", "Typography", FONT_VARIANT_OPTIONS),
          makeRange("glowStrength", "Ambient Glow", 0, 32, 4, "px"),
          makeSelect("loopMode", "Loop Mode", LOOP_MODE_OPTIONS),
          makeSelect("direction", "Motion Direction", [
            { label: "Forward", value: "normal" },
            { label: "Reverse", value: "reverse" },
          ]),
          BORDER_WIDTH_FIELD,
          PAUSED_FIELD,
        ],
        defaults: {
          secondaryColor: secPool[h5 % secPool.length]!,
          speed: Number((0.65 + (h5 % 9) * 0.15).toFixed(2)),
          elevation: (["flat", "soft", "deep"] as const)[h5 % 3]!,
          density: (["compact", "normal", "roomy"] as const)[(h5 >>> 2) % 3]!,
          fontVariant:
            item.category === "animate-numbers"
              ? "mono"
              : item.category === "magic-text"
                ? (["sans", "serif", "mono"] as const)[(h5 >>> 3) % 3]!
                : "sans",
          glowStrength:
            item.category === "magic-surfaces" ||
            item.category === "shader-bgs" ||
            item.category === "magic-cards"
              ? (h5 % 4) * 4
              : 0,
          loopMode:
            item.category === "magic-surfaces" || item.category === "shader-bgs"
              ? (["infinite", "alternate"] as const)[h5 % 2]!
              : "infinite",
          direction: (h5 % 5) === 0 ? "reverse" : "normal",
          borderWidth: 1,
          radius: 4 + (h3 % 7) * 2,
          duration:
            item.category === "magic-surfaces" || item.category === "shader-bgs"
              ? 1100 + (h2 % 60) * 30
              : 140 + (h2 % 50) * 15,
          easing: baseEasing,
          paused: false,
        },
      };
    }
  }
}

/**
 * Loops over every component and produces a uniquely tailored
 * configuration profile: distinct accent, timing, easing, radius, theme overrides,
 * and category/keyword-specific controls.
 */
export function enrichComponentConfig(item: RawComponentMeta): RawComponentMeta {
  const hash = hashSlug(item.slug);
  const extra = getCategoryExtraProfile(item, hash);

  const semanticAccent = pickPaletteForComponent(item.slug, item.category, hash);

  // Detect uniform boilerplate defaults emitted by packs-ext-meta.ts / doodles-meta.ts
  // so every extended & doodle component receives its tailored per-slug timing, easing, radius, and accent.
  const isUniformExtBoilerplate =
    (item.controls.length === 4 || item.controls.length === 0) &&
    item.defaults.accent === "#8fa2ff" &&
    (item.defaults.duration === 220 ||
      item.defaults.duration === 1400 ||
      item.defaults.duration === 1300 ||
      item.defaults.duration === 240 ||
      item.defaults.duration === 260) &&
    item.defaults.easing === "ease-out" &&
    (item.defaults.radius === 8 || item.defaults.radius === 10);

  const origAccent = typeof item.defaults.accent === "string" ? item.defaults.accent : undefined;
  const accent =
    !origAccent || origAccent.toLowerCase() === "#8fa2ff"
      ? semanticAccent
      : origAccent;

  const mergedDefaults: ConfigValues = isUniformExtBoilerplate
    ? {
        ...item.defaults,
        ...extra.defaults,
        accent,
        scale: 1,
        opacity: 1,
      }
    : {
        ...extra.defaults,
        ...item.defaults,
        accent,
        scale: 1,
        opacity: 1,
      };

  // Deduplicate controls, keeping original bespoke fields first, then theme colors,
  // motion/geometry controls, and category/component-specific options.
  const seen = new Set<string>();
  const controls: ConfigField[] = [];
  const add = (field: ConfigField) => {
    if (seen.has(field.key)) return;
    seen.add(field.key);
    controls.push(field);
  };

  for (const f of item.controls) add(f);
  add(ACCENT_FIELD);
  add(SURFACE_FIELD);
  add(INK_FIELD);
  add(DURATION_FIELD(80, 3200, 20));
  add(EASING_FIELD);
  add(RADIUS_FIELD);
  add(SCALE_FIELD);
  add(OPACITY_FIELD);
  for (const f of extra.controls) add(f);

  return {
    ...item,
    defaults: mergedDefaults,
    controls,
  };
}
