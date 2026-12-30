import type { LibraryComponentDef } from "@/library/types";

type LibraryComponentMeta = Omit<LibraryComponentDef, "preview">;

const makeMeta = (
  slug: string,
  name: string,
  category: LibraryComponentMeta["category"],
  family: string,
  description: string,
  trigger: LibraryComponentMeta["trigger"],
  tags: string[],
): LibraryComponentMeta => ({
  slug,
  name,
  category,
  family,
  description,
  trigger,
  properties: ["transform", "opacity"],
  tags,
  defaults: { accent: "#8fa2ff", duration: 240, easing: "ease-out", radius: 10 },
  controls: [],
});

export const PACKS_PRO_META: readonly LibraryComponentMeta[] = [
  // Realtime & Collaboration (10)
  makeMeta("clb-live-cursor-trail", "Live Cursor Trail", "collab-ui", "Realtime & Collaboration", "Multi-user pointer presence trail with one-click follow toggle.", "click", ["collab", "cursor", "presence"]),
  makeMeta("clb-huddle-voice-bar", "Huddle Voice Bar", "collab-ui", "Realtime & Collaboration", "Compact audio room strip with participant count and mute toggle.", "click", ["collab", "voice", "audio"]),
  makeMeta("clb-doc-lock-banner", "Document Lock Banner", "collab-ui", "Realtime & Collaboration", "Shared editing lock indicator with instant unlock state toggle.", "click", ["collab", "lock", "editor"]),
  makeMeta("clb-invite-link-scopes", "Invite Link Scopes", "collab-ui", "Realtime & Collaboration", "Share link card switching view/edit permissions with copy feedback.", "click", ["collab", "share", "invite"]),
  makeMeta("clb-comment-pin-marker", "Comment Pin Marker", "collab-ui", "Realtime & Collaboration", "Collapsible spatial feedback pin attached to canvas regions.", "click", ["collab", "comment", "pin"]),
  makeMeta("clb-conflict-merge-resolver", "Conflict Merge Card", "collab-ui", "Realtime & Collaboration", "Side-by-side local vs remote diff picker for collaborative conflicts.", "click", ["collab", "merge", "git"]),
  makeMeta("clb-live-activity-ticker", "Live Activity Ticker", "collab-ui", "Realtime & Collaboration", "Compact presence status pill cycling recent team updates.", "click", ["collab", "activity", "status"]),
  makeMeta("clb-mention-popover", "Mention Selector", "collab-ui", "Realtime & Collaboration", "Interactive @mention autocomplete list with active check mark.", "click", ["collab", "mention", "autocomplete"]),
  makeMeta("clb-guest-countdown", "Guest Access Timer", "collab-ui", "Realtime & Collaboration", "Expiring guest session chip with quick +4h extension control.", "click", ["collab", "guest", "expiry"]),
  makeMeta("clb-coedit-follow-chip", "Co-Edit Follow Chip", "collab-ui", "Realtime & Collaboration", "Toggle chip syncing viewport navigation with active editors.", "click", ["collab", "sync", "chip"]),

  // Forms, Data & Filters (10)
  makeMeta("dop-query-builder", "Query Condition Builder", "data-ops", "Forms, Data & Filters", "Boolean AND/OR filter pill row for structured search tools.", "click", ["data", "filter", "query"]),
  makeMeta("dop-csv-column-mapper", "CSV Column Mapper", "data-ops", "Forms, Data & Filters", "Inline source-to-target schema mapping toggle for imports.", "click", ["data", "csv", "import"]),
  makeMeta("dop-bulk-rename-row", "Bulk Rename Input", "data-ops", "Forms, Data & Filters", "Prefix editor showing live filename transformation preview.", "input", ["data", "rename", "batch"]),
  makeMeta("dop-saved-view-tabs", "Saved View Tabs", "data-ops", "Forms, Data & Filters", "Compact segmented tabs for switching saved table queries.", "click", ["data", "tabs", "views"]),
  makeMeta("dop-range-histogram", "Histogram Range Filter", "data-ops", "Forms, Data & Filters", "Clickable distribution bars setting minimum bucket thresholds.", "click", ["data", "histogram", "filter"]),
  makeMeta("dop-schema-check-card", "Schema Check Card", "data-ops", "Forms, Data & Filters", "Runtime validation status card toggling clean and warning states.", "click", ["data", "zod", "validation"]),
  makeMeta("dop-webhook-retry-row", "Webhook Retry Row", "data-ops", "Forms, Data & Filters", "Delivery attempt status strip with tactile retry trigger.", "click", ["data", "webhook", "retry"]),
  makeMeta("dop-cron-schedule-picker", "Cron Schedule Picker", "data-ops", "Forms, Data & Filters", "One-tap cron expression cycler with human-readable schedule label.", "click", ["data", "cron", "schedule"]),
  makeMeta("dop-import-diff-summary", "Import Diff Summary", "data-ops", "Forms, Data & Filters", "Three-column summary counter showing new, updated, and skipped rows.", "loop", ["data", "diff", "summary"]),
  makeMeta("dop-pivot-axis-dropzone", "Pivot Axis Swapper", "data-ops", "Forms, Data & Filters", "Row/column axis pairing widget with instant swap control.", "click", ["data", "pivot", "table"]),

  // Glass, Depth & Spatial UI (10)
  makeMeta("sp3-gyro-badge", "Gyro Perspective Badge", "spatial-3d", "Glass, Depth & Spatial UI", "Pointer-tilted 3D perspective badge with smooth spring return.", "pointer", ["spatial", "3d", "tilt"]),
  makeMeta("sp3-depth-stack", "Layered Depth Stack", "spatial-3d", "Glass, Depth & Spatial UI", "Click-to-fan stacked plate card using GPU translate3d and rotate.", "click", ["spatial", "stack", "layers"]),
  makeMeta("sp3-glass-dock-pill", "Glass Dock Pill", "spatial-3d", "Glass, Depth & Spatial UI", "Frosted pill navigation bar with active accent selection.", "click", ["spatial", "glass", "dock"]),
  makeMeta("sp3-spotlight-pricing", "Spotlight Tier Card", "spatial-3d", "Glass, Depth & Spatial UI", "Top-lit radial spotlight pricing surface tuned for dark and light themes.", "hover", ["spatial", "pricing", "spotlight"]),
  makeMeta("sp3-iso-device-stand", "Isometric Device Plate", "spatial-3d", "Glass, Depth & Spatial UI", "Angled 3D device showcase plate anchored over a subtle base line.", "hover", ["spatial", "isometric", "device"]),
  makeMeta("sp3-elastic-bento", "Elastic Bento Tile", "spatial-3d", "Glass, Depth & Spatial UI", "Spring-scaling bento grid tile highlighting active selection.", "click", ["spatial", "bento", "spring"]),
  makeMeta("sp3-magnetic-fab", "Action Counter FAB", "spatial-3d", "Glass, Depth & Spatial UI", "Tactile floating action pill with live click increment feedback.", "press", ["spatial", "fab", "cta"]),
  makeMeta("sp3-metal-plate", "Brushed Alloy Plate", "spatial-3d", "Glass, Depth & Spatial UI", "Directional metallic gradient card surface adapting to theme tokens.", "hover", ["spatial", "metal", "surface"]),
  makeMeta("sp3-prism-edge-callout", "Prism Edge Callout", "spatial-3d", "Glass, Depth & Spatial UI", "Ultra-crisp 1px gradient border callout with zero blur overhead.", "hover", ["spatial", "border", "prism"]),
  makeMeta("sp3-focus-lens", "Focus Lens Magnifier", "spatial-3d", "Glass, Depth & Spatial UI", "Interactive zoom-toggle inspect pill using composite scale transform.", "click", ["spatial", "lens", "zoom"]),

  // Video, Image & Creative FX (10)
  makeMeta("mlb-filmstrip-trim-bar", "Filmstrip Trim Bar", "media-lab", "Video, Image & Creative FX", "Selectable multi-frame clip trimmer showing elapsed cut timestamp.", "click", ["media", "video", "trim"]),
  makeMeta("mlb-aspect-crop-frame", "Aspect Crop Switcher", "media-lab", "Video, Image & Creative FX", "Live 16:9, 4:3, and 1:1 crop frame selector for media editors.", "click", ["media", "crop", "aspect"]),
  makeMeta("mlb-color-histogram", "Color Histogram Strip", "media-lab", "Video, Image & Creative FX", "Minimalist luminance distribution bar chart for image inspectors.", "loop", ["media", "histogram", "color"]),
  makeMeta("mlb-lut-preset-strip", "LUT Preset Strip", "media-lab", "Video, Image & Creative FX", "Three-swatch color-grading thumbnail picker with active rim state.", "click", ["media", "lut", "grading"]),
  makeMeta("mlb-split-compare-curtain", "Split Compare Curtain", "media-lab", "Video, Image & Creative FX", "Clip-path before/after comparison slider for images and shaders.", "drag", ["media", "compare", "clip-path"]),
  makeMeta("mlb-keyframe-diamond-track", "Keyframe Diamond Track", "media-lab", "Video, Image & Creative FX", "Timeline rail of clickable rotated diamond animation keyframes.", "click", ["media", "keyframe", "timeline"]),
  makeMeta("mlb-safe-area-grid", "Safe-Area Guide Toggle", "media-lab", "Video, Image & Creative FX", "Interactive dashed title-safe frame guide for video overlays.", "click", ["media", "safe-area", "grid"]),
  makeMeta("mlb-bitrate-estimator", "Bitrate Size Estimator", "media-lab", "Video, Image & Creative FX", "Range slider calculating live estimated export file size in MB.", "input", ["media", "bitrate", "export"]),
  makeMeta("mlb-waveform-region", "Waveform Region Select", "media-lab", "Video, Image & Creative FX", "Audio bar strip with highlighted active clip region overlay.", "loop", ["media", "waveform", "audio"]),
  makeMeta("mlb-exposure-ev-dial", "Exposure EV Stepper", "media-lab", "Video, Image & Creative FX", "Half-stop exposure compensation stepper displaying signed EV values.", "click", ["media", "exposure", "camera"]),

  // Travel, Location & Scheduling (10)
  makeMeta("geo-route-leg-connector", "Route Leg Connector", "maps-geo", "Travel, Location & Scheduling", "Airport code transit connector linking origin and destination legs.", "loop", ["geo", "flight", "route"]),
  makeMeta("geo-timezone-overlap", "Timezone Overlap Bar", "maps-geo", "Travel, Location & Scheduling", "Shared working-hours overlap bar between two remote timezones.", "loop", ["geo", "timezone", "schedule"]),
  makeMeta("geo-gate-boarding-strip", "Gate Boarding Strip", "maps-geo", "Travel, Location & Scheduling", "Compact boarding summary strip showing gate, group, and time.", "loop", ["geo", "travel", "boarding"]),
  makeMeta("geo-live-eta-beacon", "Live ETA Beacon", "maps-geo", "Travel, Location & Scheduling", "Status-dot countdown pill updating estimated arrival minutes.", "click", ["geo", "eta", "beacon"]),
  makeMeta("geo-weather-uv-gauge", "UV Index Meter", "maps-geo", "Travel, Location & Scheduling", "Interactive solar UV gauge scaling cleanly via transform scaleX.", "click", ["geo", "weather", "uv"]),
  makeMeta("geo-compass-bearing-dial", "Compass Bearing Dial", "maps-geo", "Travel, Location & Scheduling", "Step-rotating directional compass icon with live heading readout.", "click", ["geo", "compass", "bearing"]),
  makeMeta("geo-pickup-zone-card", "Pickup Zone Card", "maps-geo", "Travel, Location & Scheduling", "Location pin card summarizing terminal curb and walking distance.", "hover", ["geo", "location", "pickup"]),
  makeMeta("geo-flight-delay-notice", "Delay Alert Strip", "maps-geo", "Travel, Location & Scheduling", "Theme-safe warning notice comparing delay offset and revised time.", "loop", ["geo", "delay", "warning"]),
  makeMeta("geo-map-cluster-bubble", "Map Cluster Bubble", "maps-geo", "Travel, Location & Scheduling", "Expandable map pin cluster pill revealing zoomed pin count.", "click", ["geo", "cluster", "map"]),
  makeMeta("geo-parking-timer-ring", "Parking Timer Chip", "maps-geo", "Travel, Location & Scheduling", "Interactive garage parking level and remaining-minutes stepper.", "click", ["geo", "parking", "timer"]),
];
