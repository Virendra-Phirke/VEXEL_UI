import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  generateBackgroundCode,
  type CodeFormat,
} from "@/engine/codegen";
import { ALGORITHM_LIST } from "@/engine/registry";
import { STUDIO_PRESETS } from "@/features/presets/catalog";

function getSyntaxDiagnostics(source: string, fileName: string): ts.Diagnostic[] {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.ES2022,
    true,
    fileName.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.JS,
  );
  // parseDiagnostics is an internal field TypeScript populates on every createSourceFile
  return (sourceFile as ts.SourceFile & { parseDiagnostics?: ts.Diagnostic[] })
    .parseDiagnostics ?? [];
}

describe("background code generator", () => {
  const formats: CodeFormat[] = ["react", "vanilla", "html"];

  it("generates syntactically valid, self-contained code for every algorithm and format", () => {
    for (const algo of ALGORITHM_LIST) {
      const config = algo.createDefaultConfig(54321);

      for (const format of formats) {
        const result = generateBackgroundCode(config, {
          format,
          placement: "fixed",
          componentName: "HeroBg",
        });

        expect(result.code).toContain(String(config.seed));
        expect(result.code).toContain(config.canvas.background);
        expect(result.code).toContain("prefers-reduced-motion");
        expect(result.code).toContain("ResizeObserver");
        expect(result.code).toContain("cancelAnimationFrame");
        expect(result.code).not.toMatch(/\beval\s*\(|new\s+Function\s*\(/);
        expect(result.code).not.toMatch(/https?:\/\/cdn\./i);
        expect(result.lineCount).toBeGreaterThan(80);

        if (format === "react") {
          expect(result.filename).toBe("HeroBg.tsx");
          expect(result.code).toContain('position: "fixed"');
          expect(getSyntaxDiagnostics(result.code, "HeroBg.tsx")).toEqual([]);
        } else if (format === "vanilla") {
          expect(result.code).toContain("export function mountFluxBackground");
          expect(getSyntaxDiagnostics(result.code, "bg.js")).toEqual([]);
        } else {
          expect(result.code).toContain("<!doctype html>");
          expect(result.code).toContain('id="flux-bg"');
        }
      }
    }
  });

  it("switches CSS positioning between fixed and container modes", () => {
    const config = STUDIO_PRESETS[0]!.config;
    const reactContainer = generateBackgroundCode(config, {
      format: "react",
      placement: "container",
    });
    expect(reactContainer.code).toContain('position: "absolute"');
    expect(reactContainer.code).not.toContain('position: "fixed"');

    const htmlContainer = generateBackgroundCode(config, {
      format: "html",
      placement: "container",
    });
    expect(htmlContainer.code).toContain("position: absolute;");
  });

  it("sanitizes component names and rejects invalid configs", () => {
    const config = STUDIO_PRESETS[1]!.config;
    const res = generateBackgroundCode(config, {
      format: "react",
      componentName: "123 bad-name; alert(1)",
    });
    expect(res.filename).toBe("FluxBackground.tsx");

    expect(() =>
      generateBackgroundCode(
        {
          ...config,
          canvas: { ...config.canvas, background: "red" },
        },
        { format: "html" },
      ),
    ).toThrow();
  });
});
