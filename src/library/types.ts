import type { ComponentType } from "react";

export type CategoryId =
  | "buttons"
  | "toggles"
  | "inputs"
  | "cards"
  | "navigation"
  | "feedback"
  | "badges"
  | "text"
  | "overlays"
  | "cursors"
  | "media"
  | "backgrounds"
  | "marquees"
  | "metrics"
  | "social"
  | "timelines"
  | "callouts"
  | "dividers"
  | "sliders"
  | "pickers"
  | "charts"
  | "tables"
  | "code"
  | "media-players"
  | "commerce"
  | "editors"
  | "dashboards"
  | "onboarding"
  | "motion-fx"
  | "layout-shells"
  | "doodle-arrows"
  | "doodle-shapes"
  | "doodle-annotations"
  | "doodle-icons"
  | "doodle-nature"
  | "doodle-expressions"
  | "doodle-tech"
  | "doodle-dividers"
  | "magic-text"
  | "magic-surfaces"
  | "magic-cards"
  | "magic-mockups"
  | "animate-primitives"
  | "animate-numbers"
  | "reactbits-motion"
  | "reactbits-media"
  | "shader-bgs"
  | "ai-ui"
  | "halo-widgets"
  | "motion-blocks"
  | "doodle-social"
  | "doodle-hero"
  | "portfolio-blocks"
  | "case-study-ui"
  | "workflow-ui"
  | "saas-ui"
  | "studio-ui"
  | "doodle-scenes"
  | "mobile-ui"
  | "collab-ui"
  | "data-ops"
  | "spatial-3d"
  | "media-lab"
  | "maps-geo"
  | "auth-security"
  | "fintech-ui"
  | "dev-observability"
  | "a11y-controls"
  | "workspace-ops"
  | "chat-messaging"
  | "calendar-time"
  | "ecommerce-store"
  | "analytics-kpis"
  | "system-states";

export type EasingId = "ease-out" | "spring" | "ease-in-out" | "linear";

export const EASING_CSS: Record<EasingId, string> = {
  "ease-out": "cubic-bezier(0.23, 1, 0.32, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "ease-in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
  linear: "linear",
};

export type ConfigFieldType =
  | "range"
  | "color"
  | "text"
  | "select"
  | "boolean";

export interface ConfigOption {
  label: string;
  value: string;
}

export interface ConfigField {
  key: string;
  label: string;
  type: ConfigFieldType;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: readonly ConfigOption[];
}

export type ConfigValues = Record<string, string | number | boolean>;

export interface ComponentPreviewProps {
  config: ConfigValues;
  compact?: boolean;
}

export interface LibraryCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface LibraryComponentDef {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  trigger: "hover" | "press" | "click" | "input" | "loop" | "pointer" | "drag";
  properties: string[];
  tags: string[];
  /** Optional style family label (e.g., "Magic-style", "Aceternity-style", "Origin-style"). */
  family?: string;
  /** Archetype renderer key for extended parameterized components. */
  archetype?: CategoryId;
  defaults: ConfigValues;
  controls: readonly ConfigField[];
  preview: ComponentType<ComponentPreviewProps>;
}
