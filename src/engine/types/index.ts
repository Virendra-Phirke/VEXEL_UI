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

export type ParameterGroup = "Structure" | "Motion" | "Detail";

export type ParameterRangeDescriptor = {
  kind?: "range";
  key: string;
  label: string;
  description: string;
  group?: ParameterGroup;
  min: number;
  max: number;
  step: number;
  format?: "int" | "decimal2" | "decimal3" | "px" | "percent" | "deg";
};

export type ParameterSelectDescriptor = {
  kind: "select";
  key: string;
  label: string;
  description: string;
  group?: ParameterGroup;
  options: readonly { label: string; value: string }[];
};

export type ParameterToggleDescriptor = {
  kind: "toggle";
  key: string;
  label: string;
  description: string;
  group?: ParameterGroup;
};

export type ParameterSliderDescriptor =
  | ParameterRangeDescriptor
  | ParameterSelectDescriptor
  | ParameterToggleDescriptor;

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
