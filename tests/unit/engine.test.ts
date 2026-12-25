import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  artworkConfigSchema,
  MAX_IMPORT_BYTES,
  parseArtworkConfigJson,
} from "@/schemas/artwork-config";
import { createPrng, SeededNoise2D } from "@/engine/prng";
import {
  isLightColor,
  parseHexColor,
  samplePaletteRgb,
} from "@/engine/color";
import { sanitizeFilename } from "@/engine/export";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";

describe("seeded PRNG and noise", () => {
  it("reproduces identical sequences for the same seed", () => {
    const a = createPrng(40821);
    const b = createPrng(40821);
    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());
    expect(seqA).toEqual(seqB);

    const c = createPrng(40822);
    expect(Array.from({ length: 10 }, () => c())).not.toEqual(seqA);
  });

  it("produces deterministic bounded fBM noise", () => {
    const n1 = new SeededNoise2D(12345);
    const n2 = new SeededNoise2D(12345);
    for (let i = 0; i < 8; i++) {
      const v1 = n1.fbm(i * 0.37, i * 0.19, 3);
      const v2 = n2.fbm(i * 0.37, i * 0.19, 3);
      expect(v1).toBe(v2);
      expect(v1).toBeGreaterThanOrEqual(-1.2);
      expect(v1).toBeLessThanOrEqual(1.2);
    }
  });
});

describe("color and filename utilities", () => {
  it("parses hex colors, detects light colors, and interpolates palettes", () => {
    expect(parseHexColor("#8fa2ff")).toEqual({ r: 143, g: 162, b: 255 });
    expect(isLightColor("#edeae2")).toBe(true);
    expect(isLightColor("#08090c")).toBe(false);

    const palette = [parseHexColor("#000000"), parseHexColor("#ffffff")];
    expect(samplePaletteRgb(palette, 0.5)).toEqual({ r: 128, g: 128, b: 128 });
  });

  it("sanitizes filenames against traversal and reserved Windows names", () => {
    expect(sanitizeFilename("../../evil:name?.png", "png")).toBe("evil-name.png");
    expect(sanitizeFilename("CON", "json")).toBe("flux-composition.json");
    expect(sanitizeFilename("   ", "png")).toBe("flux-composition.png");
    expect(sanitizeFilename("Obsidian Current 01", "png")).toBe(
      "Obsidian-Current-01.png",
    );
  });
});

describe("artwork config validation and security limits", () => {
  it("validates every curated preset, all 15 algorithm default configs, and optional finish FX", () => {
    expect(Object.keys(ALGORITHM_REGISTRY)).toHaveLength(15);
    expect(STUDIO_PRESETS.length).toBeGreaterThanOrEqual(36);
    const ids = new Set<string>();
    for (const preset of STUDIO_PRESETS) {
      expect(ids.has(preset.id), `duplicate preset id: ${preset.id}`).toBe(false);
      ids.add(preset.id);
      expect(artworkConfigSchema.safeParse(preset.config).success, preset.id).toBe(true);
    }
    for (const algo of Object.values(ALGORITHM_REGISTRY)) {
      const def = algo.createDefaultConfig();
      expect(artworkConfigSchema.safeParse(def).success, algo.id).toBe(true);
      expect(algo.parameters.length).toBeGreaterThanOrEqual(8);
      // Confirm legacy configs without optional fx field still validate
      const withoutFx = { ...def };
      delete withoutFx.fx;
      expect(artworkConfigSchema.safeParse(withoutFx).success).toBe(true);
    }
    // Reject out-of-range FX fields
    expect(
      artworkConfigSchema.safeParse({
        ...STUDIO_PRESETS[0]!.config,
        fx: {
          opacity: 2,
          blendMode: "screen",
          rotation: 0,
          blur: 0,
          contrast: 1,
          saturate: 1,
          brightness: 1,
          vignette: 0,
          grain: 0,
          glow: 0,
          scanlines: 0,
          mirror: "none",
        },
      }).success,
    ).toBe(false);
  });

  it("rejects malicious, oversized, and out-of-bounds JSON imports", () => {
    expect(parseArtworkConfigJson("{not-json").ok).toBe(false);

    const unknownAlgo = JSON.stringify({
      ...STUDIO_PRESETS[0]!.config,
      algorithm: "eval-js",
    });
    expect(parseArtworkConfigJson(unknownAlgo).ok).toBe(false);

    const extremeParticles = JSON.stringify({
      ...STUDIO_PRESETS[0]!.config,
      parameters: {
        ...STUDIO_PRESETS[0]!.config.parameters,
        particleCount: 999_999,
      },
    });
    expect(parseArtworkConfigJson(extremeParticles).ok).toBe(false);

    const protoPollution = `{"__proto__":{"polluted":true},"version":1}`;
    expect(parseArtworkConfigJson(protoPollution).ok).toBe(false);

    const oversized = JSON.stringify({ pad: "a".repeat(MAX_IMPORT_BYTES + 10) });
    expect(parseArtworkConfigJson(oversized).ok).toBe(false);
  });
});

describe("engine architecture boundary", () => {
  it("keeps src/engine free of React, Next.js, and database imports", () => {
    const engineDir = path.resolve(process.cwd(), "src/engine");
    const stack = [engineDir];
    const files: string[] = [];

    while (stack.length > 0) {
      const current = stack.pop()!;
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const fullPath = path.join(current, entry.name);
        if (entry.isDirectory()) stack.push(fullPath);
        else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
          files.push(fullPath);
        }
      }
    }

    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const source = ts.createSourceFile(file, content, ts.ScriptTarget.ES2022, true);
      const specifiers: string[] = [];
      source.forEachChild((node) => {
        if (
          (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
          node.moduleSpecifier &&
          ts.isStringLiteral(node.moduleSpecifier)
        ) {
          specifiers.push(node.moduleSpecifier.text);
        }
      });
      for (const spec of specifiers) {
        expect(spec).not.toMatch(/^(react|next|drizzle-orm|@neondatabase)(\/|$)/);
      }
      expect(content).not.toMatch(/\beval\s*\(|new\s+Function\s*\(/);
    }
  });
});
