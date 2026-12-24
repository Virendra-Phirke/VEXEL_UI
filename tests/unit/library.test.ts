import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { generateComponentSnippet } from "@/library/codegen";
import { contrastInk } from "@/library/packs/shared";
import {
  ALL_COMPONENT_META,
  CORE_COMPONENT_META,
  EXTENDED_COMPONENT_META,
  PACKS_EXT_META,
  getCategoryCount,
  getComponentMetaBySlug,
} from "@/library/catalog-meta";

function getSyntaxDiagnostics(source: string, fileName: string): ts.Diagnostic[] {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  return (
    (sourceFile as ts.SourceFile & { parseDiagnostics?: ts.Diagnostic[] })
      .parseDiagnostics ?? []
  );
}

describe("Vexel UI unique component library (656 bespoke components)", () => {
  it("contains 656 unique, distinct components across all 30 categories with zero duplicates", () => {
    expect(LIBRARY_CATEGORIES.length).toBe(30);
    expect(CORE_COMPONENT_META.length).toBe(108);
    expect(EXTENDED_COMPONENT_META.length).toBe(48);
    expect(PACKS_EXT_META.length).toBe(500);
    expect(ALL_COMPONENT_META.length).toBe(656);

    const slugs = new Set<string>();
    const names = new Set<string>();
    const validCategories = new Set(LIBRARY_CATEGORIES.map((c) => c.id));

    for (const item of ALL_COMPONENT_META) {
      expect(slugs.has(item.slug)).toBe(false);
      expect(names.has(item.name)).toBe(false);
      slugs.add(item.slug);
      names.add(item.name);
      expect(validCategories.has(item.category)).toBe(true);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.properties.length).toBeGreaterThan(0);
      expect(item.controls.length).toBeGreaterThanOrEqual(8);
      const keys = new Set(item.controls.map((c) => c.key));
      expect(keys.has("accent")).toBe(true);
      expect(keys.has("surface")).toBe(true);
      expect(keys.has("ink")).toBe(true);
      expect(keys.has("duration")).toBe(true);
      expect(keys.has("easing")).toBe(true);
      expect(keys.has("radius")).toBe(true);
      expect(keys.has("scale")).toBe(true);
      expect(keys.has("opacity")).toBe(true);
      expect(item.controls.length).toBeGreaterThanOrEqual(10);
      expect(getComponentMetaBySlug(item.slug)).toBe(item);
    }

    // Verify all 656 components receive diverse, valid, tailored config profiles
    const accents = new Set<string>();
    const signatures = new Set<string>();
    const controlCounts: number[] = [];
    for (const item of ALL_COMPONENT_META) {
      controlCounts.push(item.controls.length);
      if (typeof item.defaults.accent === "string") accents.add(item.defaults.accent.toLowerCase());
      signatures.add(`${item.category}:${JSON.stringify(item.defaults)}`);
      for (const field of item.controls) {
        const val = item.defaults[field.key];
        if (val === undefined) continue;
        if (field.type === "range" && typeof val === "number") {
          expect(Number.isFinite(val), `${item.slug}.${field.key}`).toBe(true);
        }
        if (field.type === "select" && field.options) {
          expect(
            field.options.some((o) => o.value === val),
            `${item.slug}.${field.key}=${String(val)}`,
          ).toBe(true);
        }
        if (field.type === "boolean") {
          expect(typeof val, `${item.slug}.${field.key}`).toBe("boolean");
        }
      }
    }
    expect(accents.size).toBeGreaterThanOrEqual(30);
    expect(signatures.size).toBeGreaterThanOrEqual(620);
    expect(Math.min(...controlCounts)).toBeGreaterThanOrEqual(10);

    for (const category of LIBRARY_CATEGORIES) {
      expect(getCategoryCount(category.id)).toBeGreaterThanOrEqual(6);
    }
  });

  it("generates syntactically valid, reduced-motion-safe TSX and CSS for all 656 components", () => {
    for (const item of ALL_COMPONENT_META) {
      const snippet = generateComponentSnippet(item, item.defaults);
      expect(getSyntaxDiagnostics(snippet.tsx, snippet.filename)).toEqual([]);
      expect(snippet.css).toContain("prefers-reduced-motion");
      expect(snippet.css).not.toMatch(/transition\s*:\s*all\b|transition-property\s*:\s*all\b/i);
      expect(snippet.tsx).not.toMatch(/\beval\s*\(|new\s+Function\s*\(/);
      expect(snippet.tsx).not.toMatch(/https?:\/\/cdn\./i);
    }
  });

  it("contains zero invalid block elements (div/p/h*) nested inside <button> across all 30 packs", () => {
    const dirs = [
      path.resolve(process.cwd(), "src/library/packs"),
      path.resolve(process.cwd(), "src/library/packs-ext"),
    ];
    const blockTags = new Set(["div", "p", "h1", "h2", "h3", "ul", "section", "article"]);

    for (const packsDir of dirs) {
      for (const file of fs.readdirSync(packsDir)) {
        if (!file.endsWith(".tsx") || file === "shared.tsx") continue;
        const fullPath = path.join(packsDir, file);
        const src = fs.readFileSync(fullPath, "utf8");
        const sf = ts.createSourceFile(file, src, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TSX);
        const violations: string[] = [];

        const walk = (node: ts.Node, inButton: boolean) => {
          if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
            const tag = node.tagName.getText(sf);
            if (inButton && blockTags.has(tag)) {
              const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
              violations.push(`${file}:${line + 1} <${tag}> inside <button>`);
            }
          }
          if (ts.isJsxElement(node) && node.openingElement.tagName.getText(sf) === "button") {
            node.children.forEach((child) => walk(child, true));
            return;
          }
          ts.forEachChild(node, (child) => walk(child, inButton));
        };

        walk(sf, false);
        expect(violations).toEqual([]);
      }
    }
  });

  it("forbids transition-all inside extended component packs", () => {
    const extDir = path.resolve(process.cwd(), "src/library/packs-ext");
    for (const file of fs.readdirSync(extDir)) {
      if (!file.endsWith(".tsx")) continue;
      const src = fs.readFileSync(path.join(extDir, file), "utf8");
      expect(src).not.toMatch(/\btransition-all\b|transition:\s*["'`]all\b/i);
    }
  });

  it("computes WCAG-safe ink colors and avoids hardcoded dark-only traps across all 30 packs", () => {
    expect(contrastInk("#f2f0ec")).toBe("#0a0b0e");
    expect(contrastInk("#8fa2ff")).toBe("#0a0b0e");
    expect(contrastInk("#fff")).toBe("#0a0b0e");
    expect(contrastInk("#141416")).toBe("#f8f9fb");
    expect(contrastInk("#2e4fbf")).toBe("#f8f9fb");
    expect(contrastInk("invalid")).toBe("#0a0b0e");

    const dirs = [
      path.resolve(process.cwd(), "src/library/packs"),
      path.resolve(process.cwd(), "src/library/packs-ext"),
    ];
    for (const dir of dirs) {
      for (const file of fs.readdirSync(dir)) {
        if (!file.endsWith(".tsx") || file === "shared.tsx") continue;
        const src = fs.readFileSync(path.join(dir, file), "utf8");
        expect(src).not.toMatch(/backgroundColor:\s*"#f2f0ec"/);
        expect(src).not.toMatch(/\bbg-black\b/);
        expect(src).not.toMatch(/\btext-white\b/);
      }
    }
  });

  it("forbids transition: all and enforces reduced-motion and offscreen pause rules in runtime CSS", () => {
    const cssPath = path.resolve(process.cwd(), "src/library/runtime.css");
    const css = fs.readFileSync(cssPath, "utf8");
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(stripped).not.toMatch(/transition\s*:\s*all\b|transition-property\s*:\s*all\b/i);
    expect(stripped).toContain("prefers-reduced-motion");
    expect(stripped).toContain("animation-play-state: paused");
    expect(stripped).toContain('data-motion="reduced"');
  });
});
