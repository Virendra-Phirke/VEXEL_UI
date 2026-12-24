import type { AlgorithmId, ArtworkConfig } from "@/schemas/artwork-config";

export interface GenerativeAlgorithm {
  readonly accumulatesTrails?: boolean;
  initialize(canvas: HTMLCanvasElement, config: ArtworkConfig): void;
  updateConfig?(config: ArtworkConfig): boolean;
  update(deltaTime: number): void;
  render(): void;
  resize(width: number, height: number): void;
  dispose(): void;
}

export interface EngineMetrics {
  fps: number;
  frameMs: number;
  elapsedSeconds: number;
  frameCount: number;
}

export type ParameterSliderDescriptor = {
  key: string;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  format?: "int" | "decimal2" | "decimal3" | "px" | "percent";
};

export interface AlgorithmDefinition {
  id: AlgorithmId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  defaultExportSteps: number;
  create: () => GenerativeAlgorithm;
  createDefaultConfig: (seed?: number) => ArtworkConfig;
  parameters: readonly ParameterSliderDescriptor[];
}
