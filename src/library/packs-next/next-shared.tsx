"use client";

import type { ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readEase, readNum, readStr } from "@/library/packs/shared";

export { contrastInk, readEase, readNum, readStr };

export function nextAccent(config: ComponentPreviewProps["config"], fallback = "#8fa2ff"): string {
  return readStr(config, "accent", fallback);
}

export function nextSecondary(config: ComponentPreviewProps["config"], fallback = "#34d399"): string {
  return readStr(config, "secondaryColor", fallback);
}

export function nextDur(config: ComponentPreviewProps["config"], fallback = 260): number {
  const speed = Math.max(0.4, readNum(config, "speed", 1));
  return Math.max(60, Math.round(readNum(config, "duration", fallback) / speed));
}

export function nextRadius(config: ComponentPreviewProps["config"], fallback = 8): number {
  return readNum(config, "radius", fallback);
}

export function nextText(config: ComponentPreviewProps["config"], fallback: string): string {
  return readStr(config, "text", readStr(config, "label", fallback));
}

export type PreviewMap = Record<string, ComponentType<ComponentPreviewProps>>;
