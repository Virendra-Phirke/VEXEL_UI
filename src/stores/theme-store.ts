"use client";

import { create } from "zustand";

export type FontPresetId = "editorial" | "sans" | "mono";
export type ThemeMode = "dark" | "light";

export interface ThemeTokens {
  id: string;
  name: string;
  mode: ThemeMode;
  background: string;
  stage: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  foreground: string;
  mutedForeground: string;
  signal: string;
  radius: number;
  speedScale: number;
  fontPreset: FontPresetId;
  highContrast?: boolean;
  comfortableText?: boolean;
}

export const THEME_PRESETS: readonly ThemeTokens[] = [
  {
    id: "obsidian-optical",
    name: "Obsidian Optical",
    mode: "dark",
    background: "#08080a",
    stage: "#050507",
    surface: "#0e0e11",
    surfaceElevated: "#16161b",
    border: "#23232b",
    borderStrong: "#32323e",
    foreground: "#f2f0ec",
    mutedForeground: "#9d9a94",
    signal: "#8fa2ff",
    radius: 8,
    speedScale: 1,
    fontPreset: "editorial",
  },
  {
    id: "archival-paper",
    name: "Archival Paper",
    mode: "light",
    background: "#f4f1ea",
    stage: "#ebe7dd",
    surface: "#faf8f3",
    surfaceElevated: "#ffffff",
    border: "#dcd6c8",
    borderStrong: "#c5bda9",
    foreground: "#141416",
    mutedForeground: "#5e5a52",
    signal: "#2e4fbf",
    radius: 8,
    speedScale: 1,
    fontPreset: "editorial",
  },
  {
    id: "tokyo-carbon",
    name: "Tokyo Carbon",
    mode: "dark",
    background: "#0b0d10",
    stage: "#07080a",
    surface: "#12151a",
    surfaceElevated: "#1a1f27",
    border: "#252c36",
    borderStrong: "#36404f",
    foreground: "#f4f6f8",
    mutedForeground: "#97a1b0",
    signal: "#34d399",
    radius: 6,
    speedScale: 0.85,
    fontPreset: "sans",
  },
  {
    id: "vermilion-press",
    name: "Vermilion Press",
    mode: "dark",
    background: "#0b0908",
    stage: "#070605",
    surface: "#13100e",
    surfaceElevated: "#1d1815",
    border: "#2d2521",
    borderStrong: "#40342e",
    foreground: "#f7efe4",
    mutedForeground: "#a8988a",
    signal: "#ea6a47",
    radius: 6,
    speedScale: 1,
    fontPreset: "editorial",
  },
  {
    id: "midnight-nordic",
    name: "Midnight Nordic",
    mode: "dark",
    background: "#080d14",
    stage: "#05080d",
    surface: "#0f1723",
    surfaceElevated: "#172233",
    border: "#223146",
    borderStrong: "#314663",
    foreground: "#eef4ff",
    mutedForeground: "#91a6c2",
    signal: "#60a5fa",
    radius: 12,
    speedScale: 1,
    fontPreset: "sans",
  },
  {
    id: "brass-darkroom",
    name: "Brass Darkroom",
    mode: "dark",
    background: "#0b0a08",
    stage: "#070605",
    surface: "#14120e",
    surfaceElevated: "#1f1b15",
    border: "#2e281f",
    borderStrong: "#443a2c",
    foreground: "#f4efe2",
    mutedForeground: "#a69c88",
    signal: "#e0ad52",
    radius: 8,
    speedScale: 1.1,
    fontPreset: "mono",
  },
  {
    id: "slate-rose",
    name: "Slate Rose",
    mode: "dark",
    background: "#0c090e",
    stage: "#08060a",
    surface: "#140f18",
    surfaceElevated: "#1e1724",
    border: "#2d2236",
    borderStrong: "#41324f",
    foreground: "#f6eff8",
    mutedForeground: "#ab9ab5",
    signal: "#f472b6",
    radius: 14,
    speedScale: 1.15,
    fontPreset: "sans",
  },
  {
    id: "forest-mono",
    name: "Forest Mono",
    mode: "dark",
    background: "#070a09",
    stage: "#040605",
    surface: "#0e1412",
    surfaceElevated: "#151f1b",
    border: "#22302b",
    borderStrong: "#31463f",
    foreground: "#edf3ef",
    mutedForeground: "#90a49b",
    signal: "#4ade80",
    radius: 4,
    speedScale: 0.9,
    fontPreset: "mono",
  },
  {
    id: "alabaster-studio",
    name: "Alabaster Studio",
    mode: "light",
    background: "#f8f9fb",
    stage: "#eef0f4",
    surface: "#ffffff",
    surfaceElevated: "#f3f5f8",
    border: "#e2e6ed",
    borderStrong: "#c8d0dc",
    foreground: "#111318",
    mutedForeground: "#5a6270",
    signal: "#3b5bdb",
    radius: 10,
    speedScale: 1,
    fontPreset: "sans",
  },
  {
    id: "porcelain-signal",
    name: "Porcelain Rose",
    mode: "light",
    background: "#fbf8f7",
    stage: "#f2ecea",
    surface: "#ffffff",
    surfaceElevated: "#f6f1ef",
    border: "#e7ddd9",
    borderStrong: "#d2c3bd",
    foreground: "#1a1514",
    mutedForeground: "#665956",
    signal: "#c2410c",
    radius: 12,
    speedScale: 1,
    fontPreset: "editorial",
  },
  {
    id: "sage-linen",
    name: "Sage Linen",
    mode: "light",
    background: "#f4f6f3",
    stage: "#e8ede6",
    surface: "#fbfcfa",
    surfaceElevated: "#ffffff",
    border: "#d5ddd2",
    borderStrong: "#b9c6b4",
    foreground: "#131814",
    mutedForeground: "#525e54",
    signal: "#15803d",
    radius: 8,
    speedScale: 0.95,
    fontPreset: "mono",
  },
];

const STORAGE_KEY = "flux-ui:theme:v1";
export const DEFAULT_THEME = THEME_PRESETS[0]!;

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const FONT_PRESETS = new Set<FontPresetId>(["editorial", "sans", "mono"]);

function isHexColor(v: unknown): v is string {
  return typeof v === "string" && HEX_COLOR_RE.test(v.trim());
}

function parseStoredTheme(raw: string): Partial<ThemeTokens> | null {
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;
  if (!isHexColor(obj.background) || !isHexColor(obj.signal)) return null;

  const num = (v: unknown, min: number, max: number) =>
    typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : undefined;

  // Require valid values for all present fields so corrupt storage never leaks into CSS tokens.
  if (obj.mode !== undefined && obj.mode !== "dark" && obj.mode !== "light") return null;
  if (obj.fontPreset !== undefined && !FONT_PRESETS.has(obj.fontPreset as FontPresetId)) return null;
  if (obj.radius !== undefined && num(obj.radius, 0, 24) === undefined) return null;
  if (obj.speedScale !== undefined && num(obj.speedScale, 0, 2.5) === undefined) return null;
  for (const key of ["stage", "surface", "surfaceElevated", "border", "borderStrong", "foreground", "mutedForeground"]) {
    if (obj[key] !== undefined && !isHexColor(obj[key])) return null;
  }
  if (obj.highContrast !== undefined && typeof obj.highContrast !== "boolean") return null;
  if (obj.comfortableText !== undefined && typeof obj.comfortableText !== "boolean") return null;

  const out: Partial<ThemeTokens> = {
    background: obj.background.trim(),
    signal: obj.signal.trim(),
  };
  if (typeof obj.id === "string" && obj.id.length > 0 && obj.id.length <= 64) out.id = obj.id;
  if (typeof obj.name === "string" && obj.name.length > 0 && obj.name.length <= 64) out.name = obj.name;
  if (obj.mode === "dark" || obj.mode === "light") out.mode = obj.mode;
  if (isHexColor(obj.stage)) out.stage = obj.stage.trim();
  if (isHexColor(obj.surface)) out.surface = obj.surface.trim();
  if (isHexColor(obj.surfaceElevated)) out.surfaceElevated = obj.surfaceElevated.trim();
  if (isHexColor(obj.border)) out.border = obj.border.trim();
  if (isHexColor(obj.borderStrong)) out.borderStrong = obj.borderStrong.trim();
  if (isHexColor(obj.foreground)) out.foreground = obj.foreground.trim();
  if (isHexColor(obj.mutedForeground)) out.mutedForeground = obj.mutedForeground.trim();
  const radius = num(obj.radius, 0, 24);
  if (radius !== undefined) out.radius = radius;
  const speedScale = num(obj.speedScale, 0, 2.5);
  if (speedScale !== undefined) out.speedScale = speedScale;
  if (typeof obj.fontPreset === "string" && FONT_PRESETS.has(obj.fontPreset as FontPresetId)) {
    out.fontPreset = obj.fontPreset as FontPresetId;
  }
  if (typeof obj.highContrast === "boolean") out.highContrast = obj.highContrast;
  if (typeof obj.comfortableText === "boolean") out.comfortableText = obj.comfortableText;
  return out;
}

interface ThemeState {
  theme: ThemeTokens;
  drawerOpen: boolean;
  hydrated: boolean;
  setDrawerOpen: (open: boolean) => void;
  applyPreset: (id: string) => void;
  updateTheme: (patch: Partial<ThemeTokens>) => void;
  toggleMode: () => void;
  resetTheme: () => void;
  hydrate: () => void;
}

function persistTheme(theme: ThemeTokens): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // Ignore storage quota errors for optional UI preference
  }
}

export function applyThemeToDocument(theme: ThemeTokens): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.colorScheme = theme.mode;
  root.style.setProperty("--background", theme.background);
  root.style.setProperty("--stage", theme.stage);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--surface-elevated", theme.surfaceElevated);
  root.style.setProperty("--border", theme.border);
  root.style.setProperty("--border-strong", theme.borderStrong);
  root.style.setProperty("--foreground", theme.foreground);
  root.style.setProperty("--muted-foreground", theme.mutedForeground);
  root.style.setProperty("--accent", theme.foreground);
  root.style.setProperty("--signal", theme.signal);
  root.style.setProperty("--fx-radius-scale", `${theme.radius}px`);
  root.style.setProperty("--fx-speed-scale", String(theme.speedScale));
  root.dataset.themeMode = theme.mode;
  root.dataset.fontPreset = theme.fontPreset;
  root.dataset.motion = theme.speedScale === 0 ? "reduced" : "normal";
  root.dataset.highContrast = theme.highContrast ? "true" : "false";
  root.dataset.comfortableText = theme.comfortableText ? "true" : "false";
}

export function formatThemeCss(theme: ThemeTokens): string {
  return `:root {
  color-scheme: ${theme.mode};
  --background: ${theme.background};
  --stage: ${theme.stage};
  --surface: ${theme.surface};
  --surface-elevated: ${theme.surfaceElevated};
  --border: ${theme.border};
  --border-strong: ${theme.borderStrong};
  --foreground: ${theme.foreground};
  --muted-foreground: ${theme.mutedForeground};
  --signal: ${theme.signal};
  --fx-radius-scale: ${theme.radius}px;
  --fx-speed-scale: ${theme.speedScale};
}
`;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: DEFAULT_THEME,
  drawerOpen: false,
  hydrated: false,

  setDrawerOpen: (open) => set({ drawerOpen: open }),

  hydrate: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const clean = parseStoredTheme(raw);
        if (clean) {
          const merged: ThemeTokens = { ...DEFAULT_THEME, ...clean };
          applyThemeToDocument(merged);
          set({ theme: merged, hydrated: true });
          return;
        }
      }
    } catch {
      // Ignore corrupt stored preference
    }
    applyThemeToDocument(DEFAULT_THEME);
    set({ hydrated: true });
  },

  applyPreset: (id) => {
    const preset = THEME_PRESETS.find((t) => t.id === id);
    if (!preset) return;
    applyThemeToDocument(preset);
    persistTheme(preset);
    set({ theme: preset });
  },

  updateTheme: (patch) => {
    const next: ThemeTokens = { ...get().theme, ...patch, id: "custom" };
    applyThemeToDocument(next);
    persistTheme(next);
    set({ theme: next });
  },

  toggleMode: () => {
    const current = get().theme;
    const target = current.mode === "dark" ? THEME_PRESETS[1]! : THEME_PRESETS[0]!;
    const next: ThemeTokens = {
      ...target,
      signal: current.signal,
      radius: current.radius,
      speedScale: current.speedScale,
      fontPreset: current.fontPreset,
      highContrast: current.highContrast,
      comfortableText: current.comfortableText,
    };
    applyThemeToDocument(next);
    persistTheme(next);
    set({ theme: next });
  },

  resetTheme: () => {
    applyThemeToDocument(DEFAULT_THEME);
    persistTheme(DEFAULT_THEME);
    set({ theme: DEFAULT_THEME });
  },
}));
