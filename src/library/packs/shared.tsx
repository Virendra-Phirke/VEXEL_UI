import { EASING_CSS, type ConfigValues, type EasingId } from "@/library/types";

export {
  ACCENT_FIELD,
  BORDER_WIDTH_FIELD,
  DISABLED_FIELD,
  DURATION_FIELD,
  EASING_FIELD,
  INK_FIELD,
  INTENSITY_FIELD,
  LABEL_FIELD,
  LOOP_CONTROLS,
  MOTION_CONTROLS,
  OPACITY_FIELD,
  PAUSED_FIELD,
  RADIUS_FIELD,
  SCALE_FIELD,
  SPEED_FIELD,
  STD_CONTROLS,
  SURFACE_FIELD,
  TEXT_FIELD,
} from "@/library/field-defs";

export function readNum(config: ConfigValues, key: string, fallback: number): number {
  const val = config[key];
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

export function readStr(config: ConfigValues, key: string, fallback: string): string {
  const val = config[key];
  return typeof val === "string" ? val : fallback;
}

export function readEase(config: ConfigValues): string {
  const key = readStr(config, "easing", "ease-out") as EasingId;
  return EASING_CSS[key] ?? EASING_CSS["ease-out"];
}

/**
 * Returns a WCAG-safe foreground ink (#0a0b0e or #f8f9fb) for any hex fill color
 * so text and icons on top of accent buttons/pills remain legible in both Light and Dark themes.
 */
export function contrastInk(hex: string): "#0a0b0e" | "#f8f9fb" {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return "#0a0b0e";
  }
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.36 ? "#0a0b0e" : "#f8f9fb";
}

export function cssVars(config: ConfigValues): React.CSSProperties {
  return {
    "--fx-dur": `${readNum(config, "duration", 200)}ms`,
    "--fx-ease": readEase(config),
    "--fx-accent": readStr(config, "accent", "#8fa2ff"),
    "--fx-radius": `${readNum(config, "radius", 8)}px`,
  } as React.CSSProperties;
}
