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

export const finishBlendModeSchema = z.enum([
  "source-over",
  "lighter",
  "screen",
  "multiply",
  "overlay",
]);

export const finishMirrorSchema = z.enum(["none", "x", "y", "quad"]);

export const finishFxSchema = z
  .object({
    opacity: z.number().finite().min(0.1).max(1),
    blendMode: finishBlendModeSchema,
    rotation: z.number().finite().min(-180).max(180),
    blur: z.number().finite().min(0).max(24),
    contrast: z.number().finite().min(0.5).max(1.8),
    saturate: z.number().finite().min(0).max(2.2),
    brightness: z.number().finite().min(0.5).max(1.6),
    vignette: z.number().finite().min(0).max(0.95),
    grain: z.number().finite().min(0).max(0.35),
    glow: z.number().finite().min(0).max(1),
    scanlines: z.number().finite().min(0).max(0.5),
    mirror: finishMirrorSchema,
  })
  .strict();

export type FinishFxConfig = z.infer<typeof finishFxSchema>;
export type FinishBlendMode = z.infer<typeof finishBlendModeSchema>;
export type FinishMirrorMode = z.infer<typeof finishMirrorSchema>;

const baseConfigFields = {
  version: z.literal(1),
  seed: z.number().int().min(0).max(MAX_SEED),
  canvas: canvasConfigSchema,
  palette: z.array(hexColorSchema).min(1).max(MAX_PALETTE_SIZE),
  fx: finishFxSchema.optional(),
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
        octaves: z.number().int().min(1).max(5).optional(),
        strokeAlpha: z.number().finite().min(0.1).max(1).optional(),
        angleOffset: z.number().finite().min(-180).max(180).optional(),
        lineCap: z.enum(["round", "butt", "square"]).optional(),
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
        maxLinks: z.number().int().min(1).max(8).optional(),
        nodeShape: z.enum(["circle", "square", "diamond"]).optional(),
        orbitBias: z.number().finite().min(0).max(1).optional(),
        linkWidth: z.number().finite().min(0.3).max(3).optional(),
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
        fillOpacity: z.number().finite().min(0).max(0.45).optional(),
        phaseSpread: z.number().finite().min(0).max(2).optional(),
        verticalSpan: z.number().finite().min(0.25).max(1).optional(),
        renderMode: z.enum(["hybrid", "lines", "filled"]).optional(),
      })
      .strict(),
  })
  .strict();

export const auroraMeshConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("aurora-mesh"),
    parameters: z
      .object({
        orbCount: z.number().int().min(2).max(10),
        speed: z.number().finite().min(0).max(3),
        orbRadius: z.number().finite().min(0.18).max(0.9),
        softness: z.number().finite().min(0.15).max(1),
        spread: z.number().finite().min(0.1).max(1),
        intensity: z.number().finite().min(0.2).max(1.2),
        wobble: z.number().finite().min(0).max(1.5),
        blendStyle: z.enum(["screen", "lighter", "source-over"]).optional(),
        sheen: z.number().finite().min(0).max(1).optional(),
      })
      .strict(),
  })
  .strict();

export const voronoiCellsConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("voronoi-cells"),
    parameters: z
      .object({
        cellCount: z.number().int().min(6).max(48),
        speed: z.number().finite().min(0).max(3),
        edgeSharpness: z.number().finite().min(0.01).max(0.35),
        edgeGlow: z.number().finite().min(0).max(1),
        contrast: z.number().finite().min(0.2).max(2.2),
        metric: z.enum(["euclidean", "manhattan", "chebyshev"]).optional(),
        cellStyle: z.enum(["stained", "ridge", "crystal"]).optional(),
        resolution: z.number().finite().min(0.15).max(0.45).optional(),
        showSites: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const topographyConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("topography"),
    parameters: z
      .object({
        levels: z.number().int().min(4).max(28),
        scale: z.number().finite().min(0.8).max(7),
        speed: z.number().finite().min(0).max(2.5),
        strokeWidth: z.number().finite().min(0.5).max(4),
        octaves: z.number().int().min(1).max(5).optional(),
        majorEvery: z.number().int().min(2).max(8).optional(),
        fillBands: z.boolean().optional(),
        gridSize: z.number().int().min(28).max(96).optional(),
        lineOpacity: z.number().finite().min(0.2).max(1).optional(),
      })
      .strict(),
  })
  .strict();

export const dotMatrixConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("dot-matrix"),
    parameters: z
      .object({
        columns: z.number().int().min(10).max(64),
        speed: z.number().finite().min(0).max(4),
        waveScale: z.number().finite().min(0.3).max(4.5),
        dotScale: z.number().finite().min(0.25).max(1.2),
        rotationAmt: z.number().finite().min(0).max(180).optional(),
        baseAlpha: z.number().finite().min(0.04).max(0.5).optional(),
        shape: z.enum(["circle", "square", "plus", "diamond", "dash"]).optional(),
        waveMode: z.enum(["radial", "diagonal", "interference"]).optional(),
        hollow: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const gridHorizonConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("grid-horizon"),
    parameters: z
      .object({
        gridDensity: z.number().int().min(6).max(32),
        speed: z.number().finite().min(0).max(4),
        horizonY: z.number().finite().min(0.22).max(0.68),
        fov: z.number().finite().min(0.5).max(2.4),
        ridgeHeight: z.number().finite().min(0).max(1.6),
        sunRadius: z.number().finite().min(0).max(0.45),
        lineWidth: z.number().finite().min(0.5).max(3.5).optional(),
        vanishX: z.number().finite().min(-0.35).max(0.35).optional(),
        showSunBands: z.boolean().optional(),
        showStars: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const prismBeamsConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("prism-beams"),
    parameters: z
      .object({
        beamCount: z.number().int().min(3).max(18),
        speed: z.number().finite().min(0).max(3),
        angle: z.number().finite().min(-80).max(80),
        beamWidth: z.number().finite().min(0.04).max(0.42),
        dispersion: z.number().finite().min(0).max(1.2),
        intensity: z.number().finite().min(0.15).max(1.1),
        dustCount: z.number().int().min(0).max(120).optional(),
        fanSpread: z.number().finite().min(0).max(45).optional(),
        showSourceGlow: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const starfieldWarpConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("starfield-warp"),
    parameters: z
      .object({
        starCount: z.number().int().min(80).max(1200),
        speed: z.number().finite().min(0.1).max(4),
        streakLength: z.number().finite().min(0.2).max(3.5),
        spread: z.number().finite().min(0.4).max(2.2),
        starSize: z.number().finite().min(0.5).max(4),
        twist: z.number().finite().min(-1.5).max(1.5).optional(),
        focusX: z.number().finite().min(-0.4).max(0.4).optional(),
        focusY: z.number().finite().min(-0.4).max(0.4).optional(),
        coreGlow: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const circuitTracesConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("circuit-traces"),
    parameters: z
      .object({
        traceCount: z.number().int().min(10).max(80),
        gridSize: z.number().int().min(18).max(64),
        speed: z.number().finite().min(0).max(3.5),
        pulseLength: z.number().finite().min(0.1).max(0.6),
        lineWidth: z.number().finite().min(0.8).max(4),
        nodeRadius: z.number().finite().min(1.5).max(8).optional(),
        baseAlpha: z.number().finite().min(0.06).max(0.5).optional(),
        diagonalMode: z.boolean().optional(),
        glowNodes: z.boolean().optional(),
      })
      .strict(),
  })
  .strict();

export const metaballsConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("metaballs"),
    parameters: z
      .object({
        blobCount: z.number().int().min(3).max(14),
        speed: z.number().finite().min(0).max(3),
        blobRadius: z.number().finite().min(0.08).max(0.26),
        threshold: z.number().finite().min(0.6).max(2.0),
        softness: z.number().finite().min(0.04).max(0.65),
        renderStyle: z.enum(["liquid", "outline", "iridescent"]).optional(),
        resolution: z.number().finite().min(0.14).max(0.38).optional(),
        orbitPull: z.number().finite().min(0).max(1).optional(),
      })
      .strict(),
  })
  .strict();

export const rainBokehConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("rain-bokeh"),
    parameters: z
      .object({
        dropCount: z.number().int().min(20).max(260),
        bokehCount: z.number().int().min(4).max(32),
        speed: z.number().finite().min(0.2).max(4),
        windAngle: z.number().finite().min(-35).max(35),
        dropLength: z.number().finite().min(10).max(85),
        bokehSize: z.number().finite().min(0.4).max(2.0).optional(),
        rainOpacity: z.number().finite().min(0.1).max(0.95).optional(),
        showRipples: z.boolean().optional(),
        fogAmount: z.number().finite().min(0).max(0.6).optional(),
      })
      .strict(),
  })
  .strict();

export const silkLissajousConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("silk-lissajous"),
    parameters: z
      .object({
        curveCount: z.number().int().min(4).max(48),
        freqA: z.number().int().min(1).max(9),
        freqB: z.number().int().min(1).max(9),
        speed: z.number().finite().min(0).max(3),
        radiusScale: z.number().finite().min(0.2).max(0.48),
        strokeWidth: z.number().finite().min(0.4).max(3.5),
        phaseShift: z.number().finite().min(0.02).max(0.45).optional(),
        segments: z.number().int().min(80).max(360).optional(),
        symmetry: z.number().int().min(1).max(6).optional(),
        strokeAlpha: z.number().finite().min(0.12).max(1).optional(),
      })
      .strict(),
  })
  .strict();

export const hexPulseConfigSchema = z
  .object({
    ...baseConfigFields,
    algorithm: z.literal("hex-pulse"),
    parameters: z
      .object({
        hexSize: z.number().int().min(20).max(96),
        speed: z.number().finite().min(0).max(3.5),
        waveFreq: z.number().finite().min(0.4).max(4.5),
        gap: z.number().finite().min(0.02).max(0.32),
        glowStrength: z.number().finite().min(0).max(1),
        tileStyle: z.enum(["filled", "outline", "bevel"]).optional(),
        waveType: z.enum(["radial", "scan", "noise"]).optional(),
        lineWidth: z.number().finite().min(0.6).max(3).optional(),
        baseAlpha: z.number().finite().min(0.04).max(0.45).optional(),
      })
      .strict(),
  })
  .strict();

export const artworkConfigSchema = z.discriminatedUnion("algorithm", [
  flowFieldConfigSchema,
  particlesConfigSchema,
  wavesConfigSchema,
  auroraMeshConfigSchema,
  voronoiCellsConfigSchema,
  topographyConfigSchema,
  dotMatrixConfigSchema,
  gridHorizonConfigSchema,
  prismBeamsConfigSchema,
  starfieldWarpConfigSchema,
  circuitTracesConfigSchema,
  metaballsConfigSchema,
  rainBokehConfigSchema,
  silkLissajousConfigSchema,
  hexPulseConfigSchema,
]);

export type FlowFieldConfig = z.infer<typeof flowFieldConfigSchema>;
export type ParticlesConfig = z.infer<typeof particlesConfigSchema>;
export type WavesConfig = z.infer<typeof wavesConfigSchema>;
export type AuroraMeshConfig = z.infer<typeof auroraMeshConfigSchema>;
export type VoronoiCellsConfig = z.infer<typeof voronoiCellsConfigSchema>;
export type TopographyConfig = z.infer<typeof topographyConfigSchema>;
export type DotMatrixConfig = z.infer<typeof dotMatrixConfigSchema>;
export type GridHorizonConfig = z.infer<typeof gridHorizonConfigSchema>;
export type PrismBeamsConfig = z.infer<typeof prismBeamsConfigSchema>;
export type StarfieldWarpConfig = z.infer<typeof starfieldWarpConfigSchema>;
export type CircuitTracesConfig = z.infer<typeof circuitTracesConfigSchema>;
export type MetaballsConfig = z.infer<typeof metaballsConfigSchema>;
export type RainBokehConfig = z.infer<typeof rainBokehConfigSchema>;
export type SilkLissajousConfig = z.infer<typeof silkLissajousConfigSchema>;
export type HexPulseConfig = z.infer<typeof hexPulseConfigSchema>;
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
