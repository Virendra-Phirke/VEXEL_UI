import { z } from "zod";

export const MAX_IMPORT_BYTES = 128 * 1024;
export const MAX_CANVAS_DIMENSION = 4096;
export const MIN_CANVAS_DIMENSION = 128;
export const MAX_EXPORT_DIMENSION = 8192;
export const MAX_SEED = 2_147_483_647;
export const MAX_PALETTE_SIZE = 16;

export const hexColorSchema = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex value (e.g. #8fa2ff)");

export const canvasConfigSchema = z.object({
  width: z.number().int().min(MIN_CANVAS_DIMENSION).max(MAX_CANVAS_DIMENSION),
  height: z.number().int().min(MIN_CANVAS_DIMENSION).max(MAX_CANVAS_DIMENSION),
  background: hexColorSchema,
});

const baseConfigFields = {
  version: z.literal(1),
  seed: z.number().int().min(0).max(MAX_SEED),
  canvas: canvasConfigSchema,
  palette: z.array(hexColorSchema).min(1).max(MAX_PALETTE_SIZE),
};

export const flowFieldConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("flow-field"),
    parameters: z
      .object({
        particleCount: z.number().int().min(100).max(12000),
        speed: z.number().finite().min(0.1).max(5),
        scale: z.number().finite().min(0.001).max(0.025),
        noiseStrength: z.number().finite().min(0.2).max(6),
        trailFade: z.number().finite().min(0.005).max(0.25),
        strokeWidth: z.number().finite().min(0.4).max(4),
      })
      .strict(),
  })
  .strict();

export const particlesConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("particles"),
    parameters: z
      .object({
        particleCount: z.number().int().min(40).max(3000),
        speed: z.number().finite().min(0.1).max(5),
        scale: z.number().finite().min(0.5).max(6),
        noiseStrength: z.number().finite().min(0).max(4),
        linkDistance: z.number().finite().min(0).max(200),
        trailFade: z.number().finite().min(0.02).max(1),
      })
      .strict(),
  })
  .strict();

export const wavesConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("waves"),
    parameters: z
      .object({
        particleCount: z.number().int().min(3).max(80),
        speed: z.number().finite().min(0).max(4),
        scale: z.number().finite().min(0.4).max(6),
        noiseStrength: z.number().finite().min(0).max(3),
        amplitude: z.number().finite().min(10).max(320),
        strokeWidth: z.number().finite().min(0.5).max(6),
      })
      .strict(),
  })
  .strict();

export const artworkConfigSchema = z.discriminatedUnion("algorithm", [
  flowFieldConfigSchema,
  particlesConfigSchema,
  wavesConfigSchema,
]);

export type FlowFieldConfig = z.infer<typeof flowFieldConfigSchema>;
export type ParticlesConfig = z.infer<typeof particlesConfigSchema>;
export type WavesConfig = z.infer<typeof wavesConfigSchema>;
export type ArtworkConfig = z.infer<typeof artworkConfigSchema>;
export type AlgorithmId = ArtworkConfig["algorithm"];

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function hasForbiddenKeys(value: unknown, depth = 0): boolean {
  if (depth > 8 || value === null || typeof value !== "object") return false;
  if (Array.isArray(value)) {
    return value.some((item) => hasForbiddenKeys(item, depth + 1));
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.getOwnPropertyNames(obj)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
    if (hasForbiddenKeys(obj[key], depth + 1)) return true;
  }
  return false;
}

export type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export function parseArtworkConfigJson(rawJson: string): ParseResult<ArtworkConfig> {
  const byteLength = new TextEncoder().encode(rawJson).byteLength;
  if (byteLength > MAX_IMPORT_BYTES) {
    return {
      ok: false,
      error: `Configuration exceeds ${Math.round(MAX_IMPORT_BYTES / 1024)} KB limit.`,
    };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "File is not valid JSON." };
  }

  if (hasForbiddenKeys(parsedJson)) {
    return { ok: false, error: "Configuration contains disallowed object keys." };
  }

  const validated = artworkConfigSchema.safeParse(parsedJson);
  if (!validated.success) {
    const firstIssue = validated.error.issues[0];
    const path = firstIssue?.path.join(".") || "config";
    return {
      ok: false,
      error: `Invalid ${path}: ${firstIssue?.message ?? "schema validation failed"}.`,
    };
  }

  return { ok: true, data: validated.data };
}

export const exportDimensionsSchema = z.object({
  width: z.number().int().min(MIN_CANVAS_DIMENSION).max(MAX_EXPORT_DIMENSION),
  height: z.number().int().min(MIN_CANVAS_DIMENSION).max(MAX_EXPORT_DIMENSION),
  steps: z.number().int().min(1).max(600),
});
