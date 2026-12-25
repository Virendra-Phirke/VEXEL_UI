import { create } from "zustand";
import {
  artworkConfigSchema,
  MAX_PALETTE_SIZE,
  MAX_SEED,
  type AlgorithmId,
  type ArtworkConfig,
  type FinishFxConfig,
} from "@/schemas/artwork-config";
import { ALGORITHM_REGISTRY, createAlgorithmConfig } from "@/engine/registry";
import { DEFAULT_FINISH_FX, resolveFinishFx } from "@/engine/finish";
import { isLightColor } from "@/engine/color";
import {
  cloneConfig,
  createDraftId,
  deleteLocalDraft,
  loadLocalDrafts,
  saveLocalDraft,
  type LocalDraft,
} from "@/lib/local-drafts";
import { CURATED_PALETTES, STUDIO_PRESETS } from "@/features/presets/catalog";

const MAX_HISTORY = 60;
const INITIAL_PRESET = STUDIO_PRESETS[0]!;

export type SaveState = "saved" | "unsaved" | "error";

interface StudioState {
  draftId: string;
  title: string;
  config: ArtworkConfig;
  past: ArtworkConfig[];
  future: ArtworkConfig[];
  drafts: LocalDraft[];
  draftsLoaded: boolean;
  saveState: SaveState;
  saveMessage: string | null;

  hydrateDrafts: () => void;
  setTitle: (title: string) => void;
  loadConfig: (
    config: ArtworkConfig,
    options?: { title?: string; draftId?: string; resetHistory?: boolean },
  ) => void;
  setAlgorithm: (algorithm: AlgorithmId) => void;
  updateParameter: (
    key: string,
    value: number | string | boolean,
    pushHistory?: boolean,
  ) => void;
  resetAlgorithmParams: () => void;
  updateFx: <K extends keyof FinishFxConfig>(
    key: K,
    value: FinishFxConfig[K],
    pushHistory?: boolean,
  ) => void;
  resetFx: () => void;
  commitHistorySnapshot: (snapshot: ArtworkConfig) => void;
  setSeed: (seed: number) => void;
  randomizeSeed: () => void;
  randomizeDesign: () => void;
  setCanvasSize: (width: number, height: number) => void;
  setBackground: (hex: string) => void;
  toggleGroundPolarity: () => void;
  setPalette: (palette: string[], background?: string) => void;
  updatePaletteColor: (index: number, hex: string) => void;
  addPaletteColor: () => void;
  removePaletteColor: (index: number) => void;
  reversePalette: () => void;
  shufflePalette: () => void;
  undo: () => void;
  redo: () => void;
  saveDraft: () => boolean;
  duplicateDraft: (id: string) => void;
  openDraft: (id: string) => void;
  removeDraft: (id: string) => void;
  newComposition: () => void;
}

function clampSeed(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(MAX_SEED, Math.floor(value)));
}

function cryptoRandInt(maxExclusive: number): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return (array[0] ?? Date.now()) % maxExclusive;
}

function pushPast(past: ArtworkConfig[], current: ArtworkConfig): ArtworkConfig[] {
  const next = [...past, cloneConfig(current)];
  return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
}

export const useStudioStore = create<StudioState>((set, get) => ({
  draftId: createDraftId(),
  title: INITIAL_PRESET.name,
  config: cloneConfig(INITIAL_PRESET.config),
  past: [],
  future: [],
  drafts: [],
  draftsLoaded: false,
  saveState: "unsaved",
  saveMessage: null,

  hydrateDrafts: () => {
    set({ drafts: loadLocalDrafts(), draftsLoaded: true });
  },

  setTitle: (title) => {
    set({ title: title.slice(0, 120), saveState: "unsaved", saveMessage: null });
  },

  loadConfig: (nextConfig, options) => {
    const validated = artworkConfigSchema.safeParse(nextConfig);
    if (!validated.success) return;
    const state = get();
    set({
      draftId: options?.draftId ?? state.draftId,
      title: options?.title ?? state.title,
      config: cloneConfig(validated.data),
      past: options?.resetHistory ? [] : pushPast(state.past, state.config),
      future: [],
      saveState: options?.draftId ? "saved" : "unsaved",
      saveMessage: options?.draftId ? "Loaded local draft" : null,
    });
  },

  setAlgorithm: (algorithm) => {
    const state = get();
    if (state.config.algorithm === algorithm) return;
    const next = createAlgorithmConfig(algorithm, {
      seed: state.config.seed,
      canvas: state.config.canvas,
      palette: state.config.palette,
      fx: state.config.fx,
    });
    set({
      config: next,
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  updateParameter: (key, value, pushHistory = false) => {
    const state = get();
    const candidate = {
      ...state.config,
      parameters: {
        ...state.config.parameters,
        [key]: value,
      },
    };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      past: pushHistory ? pushPast(state.past, state.config) : state.past,
      future: pushHistory ? [] : state.future,
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  resetAlgorithmParams: () => {
    const state = get();
    const fresh = ALGORITHM_REGISTRY[state.config.algorithm].createDefaultConfig(
      state.config.seed,
    );
    set({
      config: {
        ...fresh,
        canvas: state.config.canvas,
        palette: state.config.palette,
        fx: state.config.fx,
      },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  updateFx: (key, value, pushHistory = false) => {
    const state = get();
    const nextFx: FinishFxConfig = {
      ...resolveFinishFx(state.config.fx),
      [key]: value,
    };
    const candidate = { ...state.config, fx: nextFx };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      past: pushHistory ? pushPast(state.past, state.config) : state.past,
      future: pushHistory ? [] : state.future,
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  resetFx: () => {
    const state = get();
    set({
      config: { ...state.config, fx: { ...DEFAULT_FINISH_FX } },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  commitHistorySnapshot: (snapshot) => {
    const state = get();
    if (JSON.stringify(snapshot) === JSON.stringify(state.config)) return;
    set({
      past: pushPast(state.past, snapshot),
      future: [],
    });
  },

  setSeed: (seed) => {
    const state = get();
    const nextSeed = clampSeed(seed);
    if (nextSeed === state.config.seed) return;
    set({
      config: { ...state.config, seed: nextSeed },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  randomizeSeed: () => {
    get().setSeed(cryptoRandInt(MAX_SEED));
  },

  randomizeDesign: () => {
    const state = get();
    const def = ALGORITHM_REGISTRY[state.config.algorithm];
    const seed = cryptoRandInt(MAX_SEED);
    const pal = CURATED_PALETTES[cryptoRandInt(CURATED_PALETTES.length)]!;
    const params: Record<string, number | string | boolean> = {
      ...(def.createDefaultConfig(seed).parameters as Record<string, number | string | boolean>),
    };

    for (const d of def.parameters) {
      if (d.kind === "select") {
        const pick = d.options[cryptoRandInt(d.options.length)];
        if (pick) params[d.key] = pick.value;
      } else if (d.kind === "toggle") {
        params[d.key] = cryptoRandInt(2) === 1;
      } else {
        // Keep randomized sliders inside tasteful middle 70% range so results always look sharp
        const span = d.max - d.min;
        const low = d.min + span * 0.12;
        const high = d.max - span * 0.15;
        const raw = low + (cryptoRandInt(1000) / 1000) * (high - low);
        const snapped = Math.round(raw / d.step) * d.step;
        params[d.key] = Number(Math.max(d.min, Math.min(d.max, snapped)).toFixed(4));
      }
    }

    const candidate = {
      ...state.config,
      seed,
      canvas: { ...state.config.canvas, background: pal.background },
      palette: [...pal.colors],
      parameters: params,
    };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) {
      get().setSeed(seed);
      return;
    }
    set({
      config: validated.data,
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  setCanvasSize: (width, height) => {
    const state = get();
    const candidate = {
      ...state.config,
      canvas: {
        ...state.config.canvas,
        width: Math.round(width),
        height: Math.round(height),
      },
    };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  setBackground: (hex) => {
    const state = get();
    const candidate = {
      ...state.config,
      canvas: { ...state.config.canvas, background: hex },
    };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  toggleGroundPolarity: () => {
    const state = get();
    const nextBg = isLightColor(state.config.canvas.background) ? "#08090c" : "#f4f2ec";
    get().setBackground(nextBg);
  },

  setPalette: (palette, background) => {
    const state = get();
    const candidate = {
      ...state.config,
      palette: palette.slice(0, MAX_PALETTE_SIZE),
      canvas: background
        ? { ...state.config.canvas, background }
        : state.config.canvas,
    };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  updatePaletteColor: (index, hex) => {
    const state = get();
    if (index < 0 || index >= state.config.palette.length) return;
    const nextPalette = [...state.config.palette];
    nextPalette[index] = hex;
    const candidate = { ...state.config, palette: nextPalette };
    const validated = artworkConfigSchema.safeParse(candidate);
    if (!validated.success) return;
    set({
      config: validated.data,
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  addPaletteColor: () => {
    const state = get();
    if (state.config.palette.length >= MAX_PALETTE_SIZE) return;
    const fallback = state.config.palette[state.config.palette.length - 1] ?? "#9aa9ff";
    set({
      config: { ...state.config, palette: [...state.config.palette, fallback] },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  removePaletteColor: (index) => {
    const state = get();
    if (state.config.palette.length <= 1) return;
    const nextPalette = state.config.palette.filter((_, i) => i !== index);
    set({
      config: { ...state.config, palette: nextPalette },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  reversePalette: () => {
    const state = get();
    if (state.config.palette.length <= 1) return;
    set({
      config: { ...state.config, palette: [...state.config.palette].reverse() },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  shufflePalette: () => {
    const state = get();
    if (state.config.palette.length <= 1) return;
    const arr = [...state.config.palette];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = cryptoRandInt(i + 1);
      const tmp = arr[i]!;
      arr[i] = arr[j]!;
      arr[j] = tmp;
    }
    set({
      config: { ...state.config, palette: arr },
      past: pushPast(state.past, state.config),
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  undo: () => {
    const state = get();
    if (state.past.length === 0) return;
    const previous = state.past[state.past.length - 1]!;
    set({
      config: cloneConfig(previous),
      past: state.past.slice(0, -1),
      future: [cloneConfig(state.config), ...state.future].slice(0, MAX_HISTORY),
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  redo: () => {
    const state = get();
    if (state.future.length === 0) return;
    const next = state.future[0]!;
    set({
      config: cloneConfig(next),
      past: pushPast(state.past, state.config),
      future: state.future.slice(1),
      saveState: "unsaved",
      saveMessage: null,
    });
  },

  saveDraft: () => {
    const state = get();
    const result = saveLocalDraft({
      id: state.draftId,
      title: state.title,
      config: state.config,
    });
    if (result.ok) {
      set({
        drafts: result.drafts,
        title: result.saved.title,
        saveState: "saved",
        saveMessage: "Saved locally in browser",
      });
      return true;
    }
    set({ saveState: "error", saveMessage: result.error });
    return false;
  },

  duplicateDraft: (id) => {
    const draft = get().drafts.find((item) => item.id === id);
    if (!draft) return;
    const result = saveLocalDraft({
      id: createDraftId(),
      title: `${draft.title} Copy`.slice(0, 120),
      config: cloneConfig(draft.config),
    });
    if (result.ok) {
      set({ drafts: result.drafts, saveMessage: "Duplicated draft" });
    }
  },

  openDraft: (id) => {
    const draft = get().drafts.find((item) => item.id === id);
    if (!draft) return;
    set({
      draftId: draft.id,
      title: draft.title,
      config: cloneConfig(draft.config),
      past: [],
      future: [],
      saveState: "saved",
      saveMessage: "Loaded local draft",
    });
  },

  removeDraft: (id) => {
    const result = deleteLocalDraft(id);
    if (result.ok) {
      const state = get();
      set({
        drafts: result.drafts,
        ...(state.draftId === id
          ? { draftId: createDraftId(), saveState: "unsaved", saveMessage: "Draft deleted" }
          : {}),
      });
    } else {
      set({ saveState: "error", saveMessage: result.error });
    }
  },

  newComposition: () => {
    const state = get();
    const seed = cryptoRandInt(MAX_SEED);
    const fresh = createAlgorithmConfig(state.config.algorithm, { seed });
    set({
      draftId: createDraftId(),
      title: "Untitled Composition",
      config: fresh,
      past: [],
      future: [],
      saveState: "unsaved",
      saveMessage: null,
    });
  },
}));
