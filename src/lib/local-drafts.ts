import { z } from "zod";
import { artworkConfigSchema, type ArtworkConfig } from "@/schemas/artwork-config";

const STORAGE_KEY = "flux-studio:local-drafts:v1";
const MAX_DRAFTS = 40;

const localDraftSchema = z.object({
  id: z.string().min(1).max(64),
  title: z.string().min(1).max(120),
  updatedAt: z.string().min(1),
  config: artworkConfigSchema,
});

export type LocalDraft = z.infer<typeof localDraftSchema>;

const localDraftListSchema = z.array(localDraftSchema).max(MAX_DRAFTS);

export function loadLocalDrafts(): LocalDraft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsedJson: unknown = JSON.parse(raw);
    const validated = localDraftListSchema.safeParse(parsedJson);
    if (!validated.success) return [];
    return validated.data.sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    );
  } catch {
    return [];
  }
}

export function saveLocalDraft(
  draft: Omit<LocalDraft, "updatedAt">,
): { ok: true; drafts: LocalDraft[]; saved: LocalDraft } | { ok: false; error: string } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Local browser storage is unavailable." };
  }
  const validated = artworkConfigSchema.safeParse(draft.config);
  if (!validated.success) {
    return {
      ok: false,
      error: "Invalid composition configuration.",
    };
  }
  const existing = loadLocalDrafts().filter((item) => item.id !== draft.id);
  const nextItem: LocalDraft = {
    id: draft.id,
    title: draft.title.trim().slice(0, 120) || "Untitled Composition",
    updatedAt: new Date().toISOString(),
    config: validated.data,
  };
  const nextList = [nextItem, ...existing].slice(0, MAX_DRAFTS);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    return { ok: true, drafts: nextList, saved: nextItem };
  } catch {
    return {
      ok: false,
      error: "Browser storage is full or unavailable. Export JSON instead.",
    };
  }
}

export function deleteLocalDraft(
  id: string,
): { ok: true; drafts: LocalDraft[] } | { ok: false; error: string } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Local browser storage is unavailable." };
  }
  const nextList = loadLocalDrafts().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    return { ok: true, drafts: nextList };
  } catch {
    return { ok: false, error: "Could not update browser storage." };
  }
}

export function createDraftId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function cloneConfig(config: ArtworkConfig): ArtworkConfig {
  return structuredClone(config);
}
