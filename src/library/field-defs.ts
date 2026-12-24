import type { ConfigField } from "@/library/types";

export const EASING_FIELD: ConfigField = {
  key: "easing",
  label: "Easing",
  type: "select",
  options: [
    { label: "Ease Out (crisp)", value: "ease-out" },
    { label: "Spring (overshoot)", value: "spring" },
    { label: "Ease In-Out", value: "ease-in-out" },
    { label: "Linear", value: "linear" },
  ],
};

export const DURATION_FIELD = (min = 80, max = 900, step = 20): ConfigField => ({
  key: "duration",
  label: "Duration",
  type: "range",
  min,
  max,
  step,
  unit: "ms",
});

export const ACCENT_FIELD: ConfigField = {
  key: "accent",
  label: "Accent",
  type: "color",
};

export const SURFACE_FIELD: ConfigField = {
  key: "surface",
  label: "Surface",
  type: "color",
};

export const INK_FIELD: ConfigField = {
  key: "ink",
  label: "Text Color",
  type: "color",
};

export const RADIUS_FIELD: ConfigField = {
  key: "radius",
  label: "Radius",
  type: "range",
  min: 0,
  max: 32,
  step: 2,
  unit: "px",
};

export const BORDER_WIDTH_FIELD: ConfigField = {
  key: "borderWidth",
  label: "Border Width",
  type: "range",
  min: 0,
  max: 4,
  step: 1,
  unit: "px",
};

export const SCALE_FIELD: ConfigField = {
  key: "scale",
  label: "Scale",
  type: "range",
  min: 0.75,
  max: 1.5,
  step: 0.05,
  unit: "×",
};

export const OPACITY_FIELD: ConfigField = {
  key: "opacity",
  label: "Opacity",
  type: "range",
  min: 0.35,
  max: 1,
  step: 0.05,
};

export const INTENSITY_FIELD: ConfigField = {
  key: "intensity",
  label: "Intensity",
  type: "range",
  min: 0.4,
  max: 2,
  step: 0.1,
  unit: "×",
};

export const LABEL_FIELD: ConfigField = {
  key: "label",
  label: "Label",
  type: "text",
};

export const TEXT_FIELD: ConfigField = {
  key: "text",
  label: "Text",
  type: "text",
};

export const SPEED_FIELD: ConfigField = {
  key: "speed",
  label: "Speed",
  type: "range",
  min: 0.4,
  max: 2.5,
  step: 0.1,
  unit: "×",
};

export const DISABLED_FIELD: ConfigField = {
  key: "disabled",
  label: "Disabled State",
  type: "boolean",
};

export const PAUSED_FIELD: ConfigField = {
  key: "paused",
  label: "Pause Animation",
  type: "boolean",
};

export const STD_CONTROLS: readonly ConfigField[] = [
  LABEL_FIELD,
  ACCENT_FIELD,
  DURATION_FIELD(),
  EASING_FIELD,
  RADIUS_FIELD,
  INTENSITY_FIELD,
];

export const MOTION_CONTROLS: readonly ConfigField[] = [
  ACCENT_FIELD,
  DURATION_FIELD(120, 1200, 20),
  EASING_FIELD,
  INTENSITY_FIELD,
];

export const LOOP_CONTROLS: readonly ConfigField[] = [
  ACCENT_FIELD,
  SPEED_FIELD,
  INTENSITY_FIELD,
];
