import {
  artworkConfigSchema,
  exportDimensionsSchema,
  type ArtworkConfig,
} from "@/schemas/artwork-config";
import { ALGORITHM_REGISTRY } from "@/engine/registry";
import { compositeFinishedCanvas } from "@/engine/finish";

const RESERVED_WINDOWS_NAMES = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;

export function sanitizeFilename(rawName: string, extension: "png" | "json"): string {
  const baseName = rawName.trim().split(/[\\/]/).pop() ?? "";
  const cleaned = baseName
    .replace(/\.[^/.]+$/, "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.-]+|-+$/g, "")
    .slice(0, 64);

  const safeBase =
    !cleaned || RESERVED_WINDOWS_NAMES.test(cleaned) ? "flux-composition" : cleaned;
  return `${safeBase}.${extension}`;
}

export function renderStaticSnapshot(
  canvas: HTMLCanvasElement,
  config: ArtworkConfig,
  steps?: number,
): void {
  const validated = artworkConfigSchema.parse(config);
  const definition = ALGORITHM_REGISTRY[validated.algorithm];
  const stepCount = steps ?? Math.min(definition.defaultExportSteps, 120);
  const instance = definition.create();
  try {
    instance.initialize(canvas, validated);
    const fixedDt = 1 / 60;
    const accumulates = instance.accumulatesTrails !== false;
    for (let i = 0; i < stepCount; i++) {
      instance.update(fixedDt);
      if (accumulates) instance.render();
    }
    if (!accumulates) instance.render();
  } finally {
    instance.dispose();
  }
}

export async function exportArtworkPng(
  config: ArtworkConfig,
  options: { width: number; height: number; steps: number; filename: string },
): Promise<void> {
  const dims = exportDimensionsSchema.parse({
    width: options.width,
    height: options.height,
    steps: options.steps,
  });
  const validated = artworkConfigSchema.parse(config);

  const offscreen = document.createElement("canvas");
  offscreen.width = dims.width;
  offscreen.height = dims.height;

  const definition = ALGORITHM_REGISTRY[validated.algorithm];
  const instance = definition.create();
  const exportConfig: ArtworkConfig = {
    ...validated,
    canvas: {
      ...validated.canvas,
      width: dims.width,
      height: dims.height,
    },
  };

  try {
    instance.initialize(offscreen, exportConfig);
    const fixedDt = 1 / 60;
    const accumulates = instance.accumulatesTrails !== false;
    for (let i = 0; i < dims.steps; i++) {
      instance.update(fixedDt);
      if (accumulates) instance.render();
    }
    if (!accumulates) instance.render();

    const finalCanvas = compositeFinishedCanvas(
      offscreen,
      exportConfig.canvas.background,
      exportConfig.fx,
      exportConfig.seed,
      exportConfig.palette[0] ?? "#8fa2ff",
    );

    const blob = await new Promise<Blob>((resolve, reject) => {
      finalCanvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("Canvas failed to encode PNG blob."));
      }, "image/png");
    });

    if (finalCanvas !== offscreen) {
      finalCanvas.width = 0;
      finalCanvas.height = 0;
    }

    triggerBlobDownload(blob, sanitizeFilename(options.filename, "png"));
  } finally {
    instance.dispose();
    offscreen.width = 0;
    offscreen.height = 0;
  }
}

export function exportArtworkJson(config: ArtworkConfig, filename: string): void {
  const validated = artworkConfigSchema.parse(config);
  const json = JSON.stringify(validated, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  triggerBlobDownload(blob, sanitizeFilename(filename, "json"));
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
