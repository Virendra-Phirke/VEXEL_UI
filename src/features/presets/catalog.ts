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
  { id: "optical-chalk", name: "Optical Chalk", background: "#08090c", colors: ["#f2f0ec", "#9aa9ff", "#5c73d6", "#2c3d75"] },
  { id: "vermilion-plate", name: "Vermilion Plate", background: "#0b0908", colors: ["#f5ebe0", "#e9724c", "#c84630", "#522524"] },
  { id: "lichen-study", name: "Lichen Study", background: "#080a09", colors: ["#eef2ec", "#9fc4b6", "#548278", "#223b38"] },
  { id: "sodium-lamp", name: "Sodium Lamp", background: "#09080a", colors: ["#f7efe2", "#e3b261", "#b87442", "#47313d"] },
  { id: "silver-gelatin", name: "Silver Gelatin", background: "#070708", colors: ["#f5f5f2", "#b9b8b4", "#6b6b70", "#2f2f36"] },
  { id: "paper-ink", name: "Archival Paper", background: "#edeae2", colors: ["#141416", "#2f3d58", "#8f4a3c", "#5b6461"] },
  { id: "cyber-prism", name: "Cyber Prism", background: "#070812", colors: ["#f8fafc", "#38bdf8", "#a855f7", "#f472b6"] },
  { id: "aurora-boreal", name: "Aurora Boreal", background: "#050b0e", colors: ["#ecfeff", "#2dd4bf", "#34d399", "#3b82f6"] },
  { id: "sunset-synth", name: "Sunset Synth", background: "#0b0614", colors: ["#fde68a", "#fb7185", "#a855f7", "#312e81"] },
  { id: "ceramic-sky", name: "Ceramic Sky", background: "#f2f4f8", colors: ["#0f172a", "#2563eb", "#0ea5e9", "#64748b"] },
  { id: "botanical-linen", name: "Botanical Linen", background: "#f4f2ec", colors: ["#16302b", "#2d6a4f", "#52b788", "#95a5a0"] },
  { id: "cobalt-amber", name: "Cobalt Amber", background: "#060913", colors: ["#f59e0b", "#60a5fa", "#1d4ed8", "#172554"] },
];

export const STUDIO_PRESETS: readonly StudioPreset[] = [
  // Flow Field (3)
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
      parameters: { particleCount: 2600, speed: 1.55, scale: 0.0036, noiseStrength: 2.1, trailFade: 0.028, strokeWidth: 1.1, octaves: 3, strokeAlpha: 0.56, angleOffset: 0, lineCap: "round" },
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
      parameters: { particleCount: 3000, speed: 1.75, scale: 0.0052, noiseStrength: 3.1, trailFade: 0.024, strokeWidth: 1.25, octaves: 4, strokeAlpha: 0.62, angleOffset: 15, lineCap: "round" },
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
      parameters: { particleCount: 2100, speed: 1.35, scale: 0.0032, noiseStrength: 1.75, trailFade: 0.018, strokeWidth: 0.9, octaves: 3, strokeAlpha: 0.52, angleOffset: 0, lineCap: "butt" },
      palette: ["#141416", "#2f3d58", "#8f4a3c", "#5b6461"],
    },
  },
  // Particles (3)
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
      parameters: { particleCount: 440, speed: 0.95, scale: 1.65, noiseStrength: 1.15, linkDistance: 112, trailFade: 0.24, maxLinks: 5, nodeShape: "circle", linkWidth: 0.7 },
      palette: ["#f7efe2", "#e3b261", "#c86d51", "#5a425a"],
    },
  },
  {
    id: "cobalt-lattice",
    name: "Cobalt Lattice",
    category: "particles",
    description: "Tight geometric diamond mesh pulsing gently inside a deep optical field.",
    mood: "Structural · Cool",
    config: {
      version: 1,
      algorithm: "particles",
      seed: 55109,
      canvas: { width: 1200, height: 900, background: "#07090e" },
      parameters: { particleCount: 520, speed: 0.72, scale: 1.3, noiseStrength: 0.65, linkDistance: 128, trailFade: 0.42, maxLinks: 6, nodeShape: "diamond", linkWidth: 0.8 },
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
      parameters: { particleCount: 900, speed: 1.35, scale: 1.4, noiseStrength: 2.1, linkDistance: 0, trailFade: 0.08, maxLinks: 3, nodeShape: "square", linkWidth: 0.5 },
      palette: ["#f5f5f2", "#c4c3be", "#77777d", "#33333b"],
    },
  },
  // Waves (3)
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
      parameters: { particleCount: 38, speed: 0.85, scale: 1.55, noiseStrength: 0.65, amplitude: 88, strokeWidth: 1.3, fillOpacity: 0.07, phaseSpread: 0.35, verticalSpan: 0.72, renderMode: "hybrid" },
      palette: ["#eef2ec", "#9fc4b6", "#548278", "#223b38"],
    },
  },
  {
    id: "copper-ridge",
    name: "Copper Ridge",
    category: "waves",
    description: "High-amplitude filled silk relief sheets lit from warm brass to umber.",
    mood: "Tactile · Bold",
    config: {
      version: 1,
      algorithm: "waves",
      seed: 64209,
      canvas: { width: 1200, height: 900, background: "#0b0908" },
      parameters: { particleCount: 24, speed: 0.55, scale: 1.25, noiseStrength: 1.15, amplitude: 124, strokeWidth: 1.85, fillOpacity: 0.16, phaseSpread: 0.55, verticalSpan: 0.78, renderMode: "filled" },
      palette: ["#f5e6d3", "#de9e62", "#a85c3a", "#3d221c"],
    },
  },
  {
    id: "phase-interference",
    name: "Phase Interference",
    category: "waves",
    description: "Dense high-frequency wireframe moire contours suspended on matte obsidian.",
    mood: "Precision · Optical",
    config: {
      version: 1,
      algorithm: "waves",
      seed: 90210,
      canvas: { width: 1200, height: 900, background: "#08080b" },
      parameters: { particleCount: 64, speed: 1.15, scale: 2.9, noiseStrength: 0.25, amplitude: 64, strokeWidth: 0.85, fillOpacity: 0, phaseSpread: 0.2, verticalSpan: 0.76, renderMode: "lines" },
      palette: ["#f4f3ef", "#a7b4ff", "#6574c4", "#282e52"],
    },
  },
  // Aurora Mesh (3)
  {
    id: "velvet-aurora",
    name: "Velvet Aurora",
    category: "aurora-mesh",
    description: "Indigo, orchid, and seafoam radial poles drifting softly in deep space.",
    mood: "Luminous · Soft",
    config: {
      version: 1,
      algorithm: "aurora-mesh",
      seed: 30419,
      canvas: { width: 1200, height: 900, background: "#070812" },
      parameters: { orbCount: 6, speed: 0.75, orbRadius: 0.58, softness: 0.78, spread: 0.64, intensity: 0.9, wobble: 0.45, blendStyle: "screen", sheen: 0.24 },
      palette: ["#6d8dff", "#c4a7ff", "#34d399", "#f472b6"],
      fx: { opacity: 1, blendMode: "source-over", rotation: 0, blur: 0, contrast: 1.05, saturate: 1.15, brightness: 1, vignette: 0.3, grain: 0.06, glow: 0.12, scanlines: 0, mirror: "none" },
    },
  },
  {
    id: "nordic-lagoon",
    name: "Nordic Lagoon",
    category: "aurora-mesh",
    description: "Glacial teal and emerald atmospheric wash tuned for hero sections.",
    mood: "Airy · Calm",
    config: {
      version: 1,
      algorithm: "aurora-mesh",
      seed: 11842,
      canvas: { width: 1200, height: 900, background: "#050b0e" },
      parameters: { orbCount: 5, speed: 0.55, orbRadius: 0.66, softness: 0.85, spread: 0.52, intensity: 0.82, wobble: 0.3, blendStyle: "screen", sheen: 0.32 },
      palette: ["#ecfeff", "#2dd4bf", "#34d399", "#2563eb"],
    },
  },
  {
    id: "pastel-gallery",
    name: "Pastel Gallery",
    category: "aurora-mesh",
    description: "Soft ceramic morning wash built specifically for light-theme landing pages.",
    mood: "Bright · Editorial",
    config: {
      version: 1,
      algorithm: "aurora-mesh",
      seed: 73105,
      canvas: { width: 1200, height: 900, background: "#f5f4f0" },
      parameters: { orbCount: 5, speed: 0.5, orbRadius: 0.62, softness: 0.9, spread: 0.7, intensity: 0.52, wobble: 0.25, blendStyle: "source-over", sheen: 0.1 },
      palette: ["#93c5fd", "#c4b5fd", "#fcd34d", "#f9a8d4"],
    },
  },
  // Voronoi Glass (3)
  {
    id: "stained-nebula",
    name: "Stained Nebula",
    category: "voronoi-cells",
    description: "Glowing organic cellular glass tiles with luminous cyan and orchid seams.",
    mood: "Crystalline · Rich",
    config: {
      version: 1,
      algorithm: "voronoi-cells",
      seed: 51908,
      canvas: { width: 1200, height: 900, background: "#080b10" },
      parameters: { cellCount: 18, speed: 0.65, edgeSharpness: 0.08, edgeGlow: 0.72, contrast: 0.88, metric: "euclidean", cellStyle: "stained", resolution: 0.24, showSites: false },
      palette: ["#0f172a", "#38bdf8", "#818cf8", "#f472b6"],
    },
  },
  {
    id: "magma-veins",
    name: "Magma Veins",
    category: "voronoi-cells",
    description: "Minimal dark cells split exclusively by glowing amber and vermilion seams.",
    mood: "Dramatic · Volcanic",
    config: {
      version: 1,
      algorithm: "voronoi-cells",
      seed: 20491,
      canvas: { width: 1200, height: 900, background: "#090707" },
      parameters: { cellCount: 22, speed: 0.45, edgeSharpness: 0.06, edgeGlow: 0.95, contrast: 1.1, metric: "euclidean", cellStyle: "ridge", resolution: 0.26, showSites: false },
      palette: ["#fde68a", "#f97316", "#dc2626", "#450a0a"],
    },
  },
  {
    id: "origami-quartz",
    name: "Origami Quartz",
    category: "voronoi-cells",
    description: "Sharp faceted Manhattan crystal diamonds drifting gently in slate light.",
    mood: "Geometric · Crisp",
    config: {
      version: 1,
      algorithm: "voronoi-cells",
      seed: 84112,
      canvas: { width: 1200, height: 900, background: "#0a0c12" },
      parameters: { cellCount: 16, speed: 0.5, edgeSharpness: 0.1, edgeGlow: 0.45, contrast: 0.92, metric: "manhattan", cellStyle: "crystal", resolution: 0.25, showSites: true },
      palette: ["#e2e8f0", "#60a5fa", "#3b82f6", "#1e293b"],
    },
  },
  // Topography (3)
  {
    id: "emerald-atlas",
    name: "Emerald Atlas",
    category: "topography",
    description: "Cartographic isolines with emphasized index contours across emerald hills.",
    mood: "Architectural · Calm",
    config: {
      version: 1,
      algorithm: "topography",
      seed: 67411,
      canvas: { width: 1200, height: 900, background: "#080b0a" },
      parameters: { levels: 15, scale: 2.6, speed: 0.55, strokeWidth: 1.2, octaves: 3, majorEvery: 4, fillBands: false, gridSize: 56, lineOpacity: 0.88 },
      palette: ["#1e3a34", "#52c48c", "#a8e6cf", "#f2f0ec"],
    },
  },
  {
    id: "terracotta-elevation",
    name: "Terracotta Elevation",
    category: "topography",
    description: "Layered hypsometric desert contour map with soft translucent tint bands.",
    mood: "Warm · Cartographic",
    config: {
      version: 1,
      algorithm: "topography",
      seed: 39104,
      canvas: { width: 1200, height: 900, background: "#0d0907" },
      parameters: { levels: 12, scale: 2.2, speed: 0.4, strokeWidth: 1.1, octaves: 4, majorEvery: 3, fillBands: true, gridSize: 48, lineOpacity: 0.8 },
      palette: ["#451a03", "#c2410c", "#fb923c", "#ffedd5"],
    },
  },
  {
    id: "vellum-survey",
    name: "Vellum Survey",
    category: "topography",
    description: "Clean ink elevation survey drafted over bright archival cotton paper.",
    mood: "Print · Minimal",
    config: {
      version: 1,
      algorithm: "topography",
      seed: 14780,
      canvas: { width: 1200, height: 900, background: "#f4f2ec" },
      parameters: { levels: 16, scale: 3.1, speed: 0.35, strokeWidth: 1.0, octaves: 3, majorEvery: 4, fillBands: false, gridSize: 56, lineOpacity: 0.72 },
      palette: ["#16302b", "#2d6a4f", "#52b788", "#95a5a0"],
    },
  },
  // Dot Matrix (2)
  {
    id: "interference-halftone",
    name: "Interference Halftone",
    category: "dot-matrix",
    description: "Dual-source radial dot waves breathing cleanly across matte obsidian.",
    mood: "Swiss · Kinetic",
    config: {
      version: 1,
      algorithm: "dot-matrix",
      seed: 81203,
      canvas: { width: 1200, height: 900, background: "#08090c" },
      parameters: { columns: 30, speed: 1.0, waveScale: 1.65, dotScale: 0.74, rotationAmt: 0, baseAlpha: 0.14, shape: "circle", waveMode: "interference", hollow: false },
      palette: ["#334155", "#60a5fa", "#a78bfa", "#f2f0ec"],
    },
  },
  {
    id: "swiss-cross-field",
    name: "Swiss Cross Field",
    category: "dot-matrix",
    description: "Rotating plus glyphs sweeping diagonally across an alabaster grid.",
    mood: "Graphic · Light",
    config: {
      version: 1,
      algorithm: "dot-matrix",
      seed: 48201,
      canvas: { width: 1200, height: 900, background: "#f2f4f8" },
      parameters: { columns: 26, speed: 0.85, waveScale: 1.9, dotScale: 0.68, rotationAmt: 75, baseAlpha: 0.16, shape: "plus", waveMode: "diagonal", hollow: false },
      palette: ["#94a3b8", "#2563eb", "#0f172a"],
    },
  },
  // Perspective Grid (2)
  {
    id: "vapor-horizon",
    name: "Vapor Horizon",
    category: "grid-horizon",
    description: "Iconic sunset wireframe plane with banded solar disk and mountain ridge.",
    mood: "Retro · Cinematic",
    config: {
      version: 1,
      algorithm: "grid-horizon",
      seed: 44291,
      canvas: { width: 1200, height: 900, background: "#090712" },
      parameters: { gridDensity: 18, speed: 0.9, horizonY: 0.48, fov: 1.25, ridgeHeight: 0.68, sunRadius: 0.21, lineWidth: 1.25, vanishX: 0, showSunBands: true, showStars: true },
      palette: ["#f8fafc", "#f472b6", "#818cf8", "#312e81"],
    },
  },
  {
    id: "blueprint-plane",
    name: "Blueprint Plane",
    category: "grid-horizon",
    description: "Asymmetric architectural perspective plane with crisp cyan vector lines.",
    mood: "Technical · Clean",
    config: {
      version: 1,
      algorithm: "grid-horizon",
      seed: 60512,
      canvas: { width: 1200, height: 900, background: "#06101c" },
      parameters: { gridDensity: 22, speed: 0.65, horizonY: 0.42, fov: 1.6, ridgeHeight: 0.42, sunRadius: 0.12, lineWidth: 1.0, vanishX: 0.16, showSunBands: false, showStars: true },
      palette: ["#e0f2fe", "#38bdf8", "#0284c7", "#0c4a6e"],
    },
  },
  // Prism Beams (2)
  {
    id: "cathedral-prism",
    name: "Cathedral Prism",
    category: "prism-beams",
    description: "Volumetric sapphire and violet light shafts slicing through floating dust motes.",
    mood: "Editorial · Dramatic",
    config: {
      version: 1,
      algorithm: "prism-beams",
      seed: 92817,
      canvas: { width: 1200, height: 900, background: "#07080d" },
      parameters: { beamCount: 9, speed: 0.8, angle: -26, beamWidth: 0.16, dispersion: 0.65, intensity: 0.76, dustCount: 52, fanSpread: 16, showSourceGlow: true },
      palette: ["#f5f3ff", "#8fa2ff", "#38bdf8", "#e879f9"],
    },
  },
  {
    id: "amber-godrays",
    name: "Amber Godrays",
    category: "prism-beams",
    description: "Warm golden studio beams drifting gently across soft dust bokeh.",
    mood: "Warm · Minimal",
    config: {
      version: 1,
      algorithm: "prism-beams",
      seed: 17534,
      canvas: { width: 1200, height: 900, background: "#0a0806" },
      parameters: { beamCount: 7, speed: 0.55, angle: 28, beamWidth: 0.2, dispersion: 0.35, intensity: 0.68, dustCount: 40, fanSpread: 12, showSourceGlow: true },
      palette: ["#fef3c7", "#f59e0b", "#d97706", "#78350f"],
    },
  },
];

export function findPresetById(id: string | null | undefined): StudioPreset | undefined {
  if (!id) return undefined;
  return STUDIO_PRESETS.find((preset) => preset.id === id);
}
