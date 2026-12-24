import type { AlgorithmId, ArtworkConfig } from "@/schemas/artwork-config";

export interface StudioPreset {
  id: string;
  name: string;
  category: AlgorithmId;
  description: string;
  mood: string;
  config: ArtworkConfig;
}

export interface PalettePreset {
  id: string;
  name: string;
  background: string;
  colors: string[];
}

export const CURATED_PALETTES: readonly PalettePreset[] = [
  {
    id: "optical-chalk",
    name: "Optical Chalk",
    background: "#08090c",
    colors: ["#f2f0ec", "#9aa9ff", "#5c73d6", "#2c3d75"],
  },
  {
    id: "vermilion-plate",
    name: "Vermilion Plate",
    background: "#0b0908",
    colors: ["#f5ebe0", "#e9724c", "#c84630", "#522524"],
  },
  {
    id: "lichen-study",
    name: "Lichen Study",
    background: "#080a09",
    colors: ["#eef2ec", "#9fc4b6", "#548278", "#223b38"],
  },
  {
    id: "sodium-lamp",
    name: "Sodium Lamp",
    background: "#09080a",
    colors: ["#f7efe2", "#e3b261", "#b87442", "#47313d"],
  },
  {
    id: "silver-gelatin",
    name: "Silver Gelatin",
    background: "#070708",
    colors: ["#f5f5f2", "#b9b8b4", "#6b6b70", "#2f2f36"],
  },
  {
    id: "paper-ink",
    name: "Archival Paper",
    background: "#edeae2",
    colors: ["#141416", "#2f3d58", "#8f4a3c", "#5b6461"],
  },
];

export const STUDIO_PRESETS: readonly StudioPreset[] = [
  {
    id: "obsidian-current",
    name: "Obsidian Current",
    category: "flow-field",
    description: "Long-exposure indigo and bone currents drifting across a calm fBM ridge.",
    mood: "Nocturnal · Fluid",
    config: {
      version: 1,
      algorithm: "flow-field",
      seed: 40821,
      canvas: { width: 1200, height: 900, background: "#08090c" },
      parameters: {
        particleCount: 2600,
        speed: 1.55,
        scale: 0.0036,
        noiseStrength: 2.1,
        trailFade: 0.028,
        strokeWidth: 1.1,
      },
      palette: ["#f2f0ec", "#9aa9ff", "#5c73d6", "#2c3d75"],
    },
  },
  {
    id: "vermilion-drift",
    name: "Vermilion Drift",
    category: "flow-field",
    description: "High-turbulence terracotta ink ribbons curving like lacquer in dark water.",
    mood: "Warm · Expressive",
    config: {
      version: 1,
      algorithm: "flow-field",
      seed: 88217,
      canvas: { width: 1200, height: 900, background: "#0c0908" },
      parameters: {
        particleCount: 3000,
        speed: 1.75,
        scale: 0.0052,
        noiseStrength: 3.1,
        trailFade: 0.024,
        strokeWidth: 1.25,
      },
      palette: ["#f5ebe0", "#e9724c", "#c84630", "#522524"],
    },
  },
  {
    id: "archival-contour",
    name: "Archival Contour",
    category: "flow-field",
    description: "Fine dark graphite lines plotted on warm cotton rag paper stock.",
    mood: "Editorial · Print",
    config: {
      version: 1,
      algorithm: "flow-field",
      seed: 12904,
      canvas: { width: 1200, height: 900, background: "#edeae2" },
      parameters: {
        particleCount: 2100,
        speed: 1.35,
        scale: 0.0032,
        noiseStrength: 1.75,
        trailFade: 0.018,
        strokeWidth: 0.9,
      },
      palette: ["#141416", "#2f3d58", "#8f4a3c", "#5b6461"],
    },
  },
  {
    id: "sodium-constellation",
    name: "Sodium Constellation",
    category: "particles",
    description: "Orbital amber dust bridged by hairline proximity filaments.",
    mood: "Atmospheric · Delicate",
    config: {
      version: 1,
      algorithm: "particles",
      seed: 77312,
      canvas: { width: 1200, height: 900, background: "#09080b" },
      parameters: {
        particleCount: 440,
        speed: 0.95,
        scale: 1.65,
        noiseStrength: 1.15,
        linkDistance: 112,
        trailFade: 0.24,
      },
      palette: ["#f7efe2", "#e3b261", "#c86d51", "#5a425a"],
    },
  },
  {
    id: "cobalt-lattice",
    name: "Cobalt Lattice",
    category: "particles",
    description: "Tight geometric mesh pulsing gently inside a deep optical field.",
    mood: "Structural · Cool",
    config: {
      version: 1,
      algorithm: "particles",
      seed: 55109,
      canvas: { width: 1200, height: 900, background: "#07090e" },
      parameters: {
        particleCount: 560,
        speed: 0.72,
        scale: 1.2,
        noiseStrength: 0.65,
        linkDistance: 128,
        trailFade: 0.42,
      },
      palette: ["#eef2ff", "#8fa2ff", "#4d67c7", "#233261"],
    },
  },
  {
    id: "silver-nebula",
    name: "Silver Nebula",
    category: "particles",
    description: "Monochrome grain swarm leaving long phosphor motion trails.",
    mood: "Minimal · Kinetic",
    config: {
      version: 1,
      algorithm: "particles",
      seed: 31415,
      canvas: { width: 1200, height: 900, background: "#070708" },
      parameters: {
        particleCount: 900,
        speed: 1.35,
        scale: 1.4,
        noiseStrength: 2.1,
        linkDistance: 0,
        trailFade: 0.08,
      },
      palette: ["#f5f5f2", "#c4c3be", "#77777d", "#33333b"],
    },
  },
  {
    id: "lichen-harmonics",
    name: "Lichen Harmonics",
    category: "waves",
    description: "Thirty-eight acoustic contour ribbons undulating in muted mineral green.",
    mood: "Calm · Sculptural",
    config: {
      version: 1,
      algorithm: "waves",
      seed: 19404,
      canvas: { width: 1200, height: 900, background: "#080a09" },
      parameters: {
        particleCount: 38,
        speed: 0.85,
        scale: 1.55,
        noiseStrength: 0.65,
        amplitude: 88,
        strokeWidth: 1.3,
      },
      palette: ["#eef2ec", "#9fc4b6", "#548278", "#223b38"],
    },
  },
  {
    id: "copper-ridge",
    name: "Copper Ridge",
    category: "waves",
    description: "High-amplitude topographic relief lines lit from warm brass to umber.",
    mood: "Tactile · Bold",
    config: {
      version: 1,
      algorithm: "waves",
      seed: 64209,
      canvas: { width: 1200, height: 900, background: "#0b0908" },
      parameters: {
        particleCount: 28,
        speed: 0.55,
        scale: 1.25,
        noiseStrength: 1.15,
        amplitude: 124,
        strokeWidth: 1.85,
      },
      palette: ["#f5e6d3", "#de9e62", "#a85c3a", "#3d221c"],
    },
  },
  {
    id: "phase-interference",
    name: "Phase Interference",
    category: "waves",
    description: "Dense high-frequency silk moire sheets suspended on matte obsidian.",
    mood: "Precision · Optical",
    config: {
      version: 1,
      algorithm: "waves",
      seed: 90210,
      canvas: { width: 1200, height: 900, background: "#08080b" },
      parameters: {
        particleCount: 64,
        speed: 1.15,
        scale: 2.9,
        noiseStrength: 0.25,
        amplitude: 64,
        strokeWidth: 0.85,
      },
      palette: ["#f4f3ef", "#a7b4ff", "#6574c4", "#282e52"],
    },
  },
];

export function findPresetById(id: string | null | undefined): StudioPreset | undefined {
  if (!id) return undefined;
  return STUDIO_PRESETS.find((preset) => preset.id === id);
}
