"use client";

import {
  Component,
  createElement,
  lazy,
  Suspense,
  useMemo,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import type { CategoryId, ComponentPreviewProps, LibraryComponentDef } from "@/library/types";
import {
  ALL_COMPONENT_META,
  CORE_COMPONENT_META,
  getCategoryCount,
  getComponentMetaBySlug,
} from "@/library/catalog-meta";
import { BUTTON_PREVIEWS } from "@/library/packs/buttons";
import { TOGGLE_PREVIEWS } from "@/library/packs/toggles";
import { INPUT_PREVIEWS } from "@/library/packs/inputs";
import { CARD_PREVIEWS } from "@/library/packs/cards";
import { NAVIGATION_PREVIEWS } from "@/library/packs/navigation";
import { FEEDBACK_PREVIEWS } from "@/library/packs/feedback";
import { BADGE_PREVIEWS } from "@/library/packs/badges";
import { TEXT_PREVIEWS } from "@/library/packs/text";
import { OVERLAY_PREVIEWS } from "@/library/packs/overlays";
import { CURSOR_PREVIEWS } from "@/library/packs/cursors";
import { MEDIA_PREVIEWS } from "@/library/packs/media";
import { BACKGROUND_PREVIEWS } from "@/library/packs/backgrounds";
import { MARQUEE_PREVIEWS } from "@/library/packs/marquees";
import { METRIC_PREVIEWS } from "@/library/packs/metrics";
import { SOCIAL_PREVIEWS } from "@/library/packs/social";
import { TIMELINE_PREVIEWS } from "@/library/packs/timelines";
import { CALLOUT_PREVIEWS } from "@/library/packs/callouts";
import { DIVIDER_PREVIEWS } from "@/library/packs/dividers";

const ALL_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  ...BUTTON_PREVIEWS,
  ...TOGGLE_PREVIEWS,
  ...INPUT_PREVIEWS,
  ...CARD_PREVIEWS,
  ...NAVIGATION_PREVIEWS,
  ...FEEDBACK_PREVIEWS,
  ...BADGE_PREVIEWS,
  ...TEXT_PREVIEWS,
  ...OVERLAY_PREVIEWS,
  ...CURSOR_PREVIEWS,
  ...MEDIA_PREVIEWS,
  ...BACKGROUND_PREVIEWS,
  ...MARQUEE_PREVIEWS,
  ...METRIC_PREVIEWS,
  ...SOCIAL_PREVIEWS,
  ...TIMELINE_PREVIEWS,
  ...CALLOUT_PREVIEWS,
  ...DIVIDER_PREVIEWS,
};

type PackLoader = () => Promise<Record<string, ComponentType<ComponentPreviewProps>>>;

const LAZY_PACK_LOADERS: Partial<Record<CategoryId, PackLoader>> = {
  sliders: () => import("@/library/packs-ext/sliders").then((m) => m.SLIDER_PREVIEWS),
  pickers: () => import("@/library/packs-ext/pickers").then((m) => m.PICKER_PREVIEWS),
  charts: () => import("@/library/packs-ext/charts").then((m) => m.CHART_PREVIEWS),
  tables: () => import("@/library/packs-ext/tables").then((m) => m.TABLE_PREVIEWS),
  code: () => import("@/library/packs-ext/code-ui").then((m) => m.CODE_PREVIEWS),
  "media-players": () => import("@/library/packs-ext/media-players").then((m) => m.MEDIA_PLAYER_PREVIEWS),
  commerce: () => import("@/library/packs-ext/commerce").then((m) => m.COMMERCE_PREVIEWS),
  editors: () => import("@/library/packs-ext/editors").then((m) => m.EDITOR_PREVIEWS),
  dashboards: () => import("@/library/packs-ext/dashboards").then((m) => m.DASHBOARD_PREVIEWS),
  onboarding: () => import("@/library/packs-ext/onboarding").then((m) => m.ONBOARDING_PREVIEWS),
  "motion-fx": () => import("@/library/packs-ext/motion-fx").then((m) => m.MOTION_FX_PREVIEWS),
  "layout-shells": () => import("@/library/packs-ext/layout-shells").then((m) => m.LAYOUT_SHELL_PREVIEWS),
  "doodle-arrows": () => import("@/library/packs-doodles/arrows").then((m) => m.DOODLE_ARROW_PREVIEWS),
  "doodle-shapes": () => import("@/library/packs-doodles/shapes").then((m) => m.DOODLE_SHAPE_PREVIEWS),
  "doodle-annotations": () => import("@/library/packs-doodles/annotations").then((m) => m.DOODLE_ANNOTATION_PREVIEWS),
  "doodle-icons": () => import("@/library/packs-doodles/icons").then((m) => m.DOODLE_ICON_PREVIEWS),
  "doodle-nature": () => import("@/library/packs-doodles/nature").then((m) => m.DOODLE_NATURE_PREVIEWS),
  "doodle-expressions": () => import("@/library/packs-doodles/expressions").then((m) => m.DOODLE_EXPRESSION_PREVIEWS),
  "doodle-tech": () => import("@/library/packs-doodles/tech").then((m) => m.DOODLE_TECH_PREVIEWS),
  "doodle-dividers": () => import("@/library/packs-doodles/dividers").then((m) => m.DOODLE_DIVIDER_PREVIEWS),
  "magic-text": () => import("@/library/packs-next/magic-text").then((m) => m.MAGIC_TEXT_PREVIEWS),
  "magic-surfaces": () => import("@/library/packs-next/magic-surfaces").then((m) => m.MAGIC_SURFACE_PREVIEWS),
  "magic-cards": () => import("@/library/packs-next/magic-cards").then((m) => m.MAGIC_CARD_PREVIEWS),
  "magic-mockups": () => import("@/library/packs-next/magic-mockups").then((m) => m.MAGIC_MOCKUP_PREVIEWS),
  "animate-primitives": () => import("@/library/packs-next/animate-primitives").then((m) => m.ANIMATE_PRIMITIVE_PREVIEWS),
  "animate-numbers": () => import("@/library/packs-next/animate-numbers").then((m) => m.ANIMATE_NUMBER_PREVIEWS),
  "reactbits-motion": () => import("@/library/packs-next/reactbits-motion").then((m) => m.REACTBITS_MOTION_PREVIEWS),
  "reactbits-media": () => import("@/library/packs-next/reactbits-media").then((m) => m.REACTBITS_MEDIA_PREVIEWS),
  "shader-bgs": () => import("@/library/packs-extra/shader-bgs").then((m) => m.SHADER_BG_PREVIEWS),
  "ai-ui": () => import("@/library/packs-extra/ai-ui").then((m) => m.AI_UI_PREVIEWS),
  "halo-widgets": () => import("@/library/packs-extra/halo-widgets").then((m) => m.HALO_WIDGET_PREVIEWS),
  "motion-blocks": () => import("@/library/packs-extra/motion-blocks").then((m) => m.MOTION_BLOCK_PREVIEWS),
  "doodle-social": () => import("@/library/packs-portfolio/doodle-social").then((m) => m.DOODLE_SOCIAL_PREVIEWS),
  "doodle-hero": () => import("@/library/packs-portfolio/doodle-hero").then((m) => m.DOODLE_HERO_PREVIEWS),
  "portfolio-blocks": () => import("@/library/packs-portfolio/portfolio-blocks").then((m) => m.PORTFOLIO_BLOCK_PREVIEWS),
  "case-study-ui": () => import("@/library/packs-suite/case-study-ui").then((m) => m.CASE_STUDY_PREVIEWS),
  "workflow-ui": () => import("@/library/packs-suite/workflow-ui").then((m) => m.WORKFLOW_PREVIEWS),
  "saas-ui": () => import("@/library/packs-suite/saas-ui").then((m) => m.SAAS_PREVIEWS),
  "studio-ui": () => import("@/library/packs-suite/studio-ui").then((m) => m.STUDIO_TOOL_PREVIEWS),
  "doodle-scenes": () => import("@/library/packs-suite/doodle-scenes").then((m) => m.DOODLE_SCENE_PREVIEWS),
  "mobile-ui": () => import("@/library/packs-suite/mobile-ui").then((m) => m.MOBILE_UI_PREVIEWS),
  "collab-ui": () => import("@/library/packs-pro/collab-ui").then((m) => m.COLLAB_UI_PREVIEWS),
  "data-ops": () => import("@/library/packs-pro/data-ops").then((m) => m.DATA_OPS_PREVIEWS),
  "spatial-3d": () => import("@/library/packs-pro/spatial-3d").then((m) => m.SPATIAL_3D_PREVIEWS),
  "media-lab": () => import("@/library/packs-pro/media-lab").then((m) => m.MEDIA_LAB_PREVIEWS),
  "maps-geo": () => import("@/library/packs-pro/maps-geo").then((m) => m.MAPS_GEO_PREVIEWS),
  "auth-security": () => import("@/library/packs-ux/auth-security").then((m) => m.AUTH_SECURITY_PREVIEWS),
  "fintech-ui": () => import("@/library/packs-ux/fintech-ui").then((m) => m.FINTECH_UI_PREVIEWS),
  "dev-observability": () => import("@/library/packs-ux/dev-observability").then((m) => m.DEV_OBS_PREVIEWS),
  "a11y-controls": () => import("@/library/packs-ux/a11y-controls").then((m) => m.A11Y_CONTROLS_PREVIEWS),
  "workspace-ops": () => import("@/library/packs-ux/workspace-ops").then((m) => m.WORKSPACE_OPS_PREVIEWS),
  "chat-messaging": () => import("@/library/packs-craft/chat-messaging").then((m) => m.CHAT_MESSAGING_PREVIEWS),
  "calendar-time": () => import("@/library/packs-craft/calendar-time").then((m) => m.CALENDAR_TIME_PREVIEWS),
  "ecommerce-store": () => import("@/library/packs-craft/ecommerce-store").then((m) => m.ECOMMERCE_STORE_PREVIEWS),
  "analytics-kpis": () => import("@/library/packs-craft/analytics-kpis").then((m) => m.ANALYTICS_KPI_PREVIEWS),
  "system-states": () => import("@/library/packs-craft/system-states").then((m) => m.SYSTEM_STATES_PREVIEWS),
};

// Cache each dynamic pack promise once so switching inside a category triggers zero extra requests.
// Evict rejected promises so transient network failures or deploy skew can recover on retry.
const PACK_PROMISE_CACHE = new Map<CategoryId, Promise<Record<string, ComponentType<ComponentPreviewProps>>>>();

function loadPackComponent(
  category: CategoryId,
  slug: string,
  loader: PackLoader,
) {
  return lazy(async () => {
    let pending = PACK_PROMISE_CACHE.get(category);
    if (!pending) {
      pending = loader().catch((err: unknown) => {
        PACK_PROMISE_CACHE.delete(category);
        throw err;
      });
      PACK_PROMISE_CACHE.set(category, pending);
    }
    const map = await pending;
    const Comp = map[slug];
    if (!Comp) {
      throw new Error(`Lazy pack "${category}" missing export for slug: ${slug}`);
    }
    return { default: Comp };
  });
}

interface PreviewErrorBoundaryProps {
  children?: ReactNode;
  compact?: boolean;
  onRetry: () => void;
}

interface PreviewErrorBoundaryState {
  hasError: boolean;
}

class PreviewErrorBoundary extends Component<
  PreviewErrorBoundaryProps,
  PreviewErrorBoundaryState
> {
  override state: PreviewErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): PreviewErrorBoundaryState {
    return { hasError: true };
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
    this.props.onRetry();
  };

  override render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.compact) {
      return createElement(
        "span",
        {
          role: "status",
          className:
            "inline-flex items-center rounded-md border border-border-strong bg-surface/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-muted-foreground uppercase",
        },
        "Preview unavailable",
      );
    }
    return createElement(
      "div",
      {
        role: "alert",
        className:
          "flex flex-col items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-surface/90 px-5 py-4 text-center",
      },
      createElement(
        "span",
        { className: "font-mono text-[11px] tracking-[0.08em] text-foreground uppercase" },
        "Preview failed to load",
      ),
      createElement(
        "button",
        {
          type: "button",
          onClick: this.handleRetry,
          className:
            "flux-press rounded-full border border-border-strong bg-surface-elevated px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-foreground uppercase hover:border-signal/60",
        },
        "Retry",
      ),
    );
  }
}

function createLazyPreview(category: CategoryId, slug: string): ComponentType<ComponentPreviewProps> {
  const loader = LAZY_PACK_LOADERS[category];
  if (!loader) {
    throw new Error(`Missing preview component for slug: ${slug}`);
  }
  const resolvedLoader: PackLoader = loader;
  const initialLazy = loadPackComponent(category, slug, resolvedLoader);

  function LazyPreviewWrapper(props: ComponentPreviewProps) {
    const [attempt, setAttempt] = useState(0);
    const ActiveLazy = useMemo(
      () => (attempt === 0 ? initialLazy : loadPackComponent(category, slug, resolvedLoader)),
      [attempt],
    );
    const handleRetry = () => {
      PACK_PROMISE_CACHE.delete(category);
      setAttempt((a) => a + 1);
    };
    return createElement(
      PreviewErrorBoundary,
      { key: attempt, compact: props.compact, onRetry: handleRetry },
      createElement(
        Suspense,
        {
          fallback: createElement("span", {
            "aria-hidden": true,
            className: "inline-block h-10 w-24 animate-pulse rounded-md bg-border/60",
          }),
        },
        createElement(ActiveLazy, props),
      ),
    );
  }
  LazyPreviewWrapper.displayName = `Lazy(${slug})`;
  return LazyPreviewWrapper;
}

export const ALL_LIBRARY_COMPONENTS: readonly LibraryComponentDef[] =
  ALL_COMPONENT_META.map((meta) => {
    const eager = ALL_PREVIEWS[meta.slug];
    const preview = eager ?? createLazyPreview(meta.category, meta.slug);
    return { ...meta, preview };
  });

const BY_SLUG = new Map<string, LibraryComponentDef>(
  ALL_LIBRARY_COMPONENTS.map((item) => [item.slug, item]),
);

const BY_CATEGORY = new Map<CategoryId, LibraryComponentDef[]>();
for (const item of ALL_LIBRARY_COMPONENTS) {
  const bucket = BY_CATEGORY.get(item.category);
  if (bucket) bucket.push(item);
  else BY_CATEGORY.set(item.category, [item]);
}

export function getComponentBySlug(slug: string): LibraryComponentDef | undefined {
  return BY_SLUG.get(slug);
}

export function getComponentsByCategory(category: CategoryId): readonly LibraryComponentDef[] {
  return BY_CATEGORY.get(category) ?? [];
}

export {
  ALL_COMPONENT_META,
  CORE_COMPONENT_META,
  getCategoryCount,
  getComponentMetaBySlug,
};
