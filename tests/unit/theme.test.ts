import { describe, expect, it } from "vitest";
import { formatThemeCss, THEME_PRESETS } from "@/stores/theme-store";

describe("theme presets and CSS export", () => {
  it("defines valid dark and light theme presets with hex color tokens", () => {
    expect(THEME_PRESETS.length).toBeGreaterThanOrEqual(8);
    expect(THEME_PRESETS.some((t) => t.mode === "dark")).toBe(true);
    expect(THEME_PRESETS.some((t) => t.mode === "light")).toBe(true);

    const ids = new Set<string>();
    const hexRe = /^#[0-9a-fA-F]{6}$/;

    for (const preset of THEME_PRESETS) {
      expect(ids.has(preset.id)).toBe(false);
      ids.add(preset.id);
      expect(preset.background).toMatch(hexRe);
      expect(preset.stage).toMatch(hexRe);
      expect(preset.surface).toMatch(hexRe);
      expect(preset.surfaceElevated).toMatch(hexRe);
      expect(preset.border).toMatch(hexRe);
      expect(preset.borderStrong).toMatch(hexRe);
      expect(preset.foreground).toMatch(hexRe);
      expect(preset.mutedForeground).toMatch(hexRe);
      expect(preset.signal).toMatch(hexRe);
    }
  });

  it("formats copyable :root CSS variables cleanly", () => {
    const css = formatThemeCss(THEME_PRESETS[0]!);
    expect(css).toContain(":root {");
    expect(css).toContain("--background:");
    expect(css).toContain("--signal:");
    expect(css).toContain("--fx-radius-scale:");
    expect(css).toContain("--fx-speed-scale:");
  });
});
