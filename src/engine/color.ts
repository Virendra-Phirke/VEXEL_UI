export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const FALLBACK_RGB: RgbColor = { r: 226, g: 232, b: 240 };

export function parseHexColor(hex: string): RgbColor {
  const normalized = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return FALLBACK_RGB;
  }
  const int = Number.parseInt(normalized, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

export function rgbToRgbaString(color: RgbColor, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${clamped.toFixed(3)})`;
}

export function interpolateRgb(a: RgbColor, b: RgbColor, t: number): RgbColor {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    r: Math.round(a.r + (b.r - a.r) * clamped),
    g: Math.round(a.g + (b.g - a.g) * clamped),
    b: Math.round(a.b + (b.b - a.b) * clamped),
  };
}

export function samplePaletteRgb(palette: readonly RgbColor[], t: number): RgbColor {
  if (palette.length === 0) return FALLBACK_RGB;
  if (palette.length === 1) return palette[0]!;
  const wrapped = ((t % 1) + 1) % 1;
  const scaled = wrapped * (palette.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const from = palette[idx] ?? FALLBACK_RGB;
  const to = palette[Math.min(idx + 1, palette.length - 1)] ?? from;
  return interpolateRgb(from, to, frac);
}

export function isLightColor(hex: string): boolean {
  const { r, g, b } = parseHexColor(hex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.55;
}
