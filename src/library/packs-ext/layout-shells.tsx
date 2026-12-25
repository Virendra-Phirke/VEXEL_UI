"use client";

import { useState, type ComponentType } from "react";
import { ArrowLeft, ArrowUp, Compass, Home, Plus, Settings, User } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function LayoutSplitPaneHandle({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 w-44 items-center overflow-hidden rounded border border-border-strong bg-stage">
      <div className="h-full flex-1 bg-surface-elevated/40" />
      <span style={{ backgroundColor: accent }} className="h-full w-1" />
      <div className="h-full flex-1" />
    </div>
  );
}

function LayoutDrawerTab({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center">
      <div className="h-12 w-24 rounded-l border border-border-strong bg-stage" />
      <span style={{ backgroundColor: accent }} className="rounded-r px-1 py-3 font-mono text-[8px] font-bold text-[#0a0b0e]">⋮</span>
    </div>
  );
}

function LayoutSidebarCollapse({ config }: ComponentPreviewProps) {
  const [mini, setMini] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setMini((m) => !m)} className="relative flex h-12 w-44 overflow-hidden rounded border border-border-strong bg-stage">
      <span style={{ backgroundColor: `${accent}24`, transform: `scaleX(${mini ? 0.3 : 1})`, transformOrigin: "left", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }} className="absolute inset-y-0 left-0 w-14 border-r border-border" />
      <span className="relative z-10 flex flex-1 items-center justify-center pl-8 font-mono text-[8px] text-muted-foreground">{mini ? "Collapsed" : "Expanded"}</span>
    </button>
  );
}

function LayoutBottomSheetGrip() {
  return (
    <div className="flex h-12 w-40 flex-col items-center rounded-t-xl border border-b-0 border-border-strong bg-stage pt-2">
      <span className="h-1 w-9 rounded-full bg-border-strong" />
      <span className="mt-2 font-mono text-[8px] text-muted-foreground">Drag sheet</span>
    </div>
  );
}

function LayoutFabCluster({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2">
      {open && <span className="h-7 w-7 rounded-full border border-border-strong bg-stage" />}
      {open && <span className="h-7 w-7 rounded-full border border-border-strong bg-stage" />}
      <button type="button" onClick={() => setOpen((o) => !o)} style={{ backgroundColor: accent }} aria-label="Toggle FAB" className="flex h-9 w-9 items-center justify-center rounded-full text-[#0a0b0e]">
        <Plus className={`h-4 w-4 transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
    </div>
  );
}

function LayoutSpeedDialFan({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-end gap-1.5">
      {[0, 1, 2].map((i) => <span key={i} style={{ backgroundColor: i === 2 ? accent : "var(--surface-elevated)", transform: `translateY(${i === 1 ? -6 : 0}px)` }} className="h-6 w-6 rounded-full border border-border-strong" />)}
    </div>
  );
}

function LayoutCornerPill() {
  return <span className="rounded-bl-lg rounded-tr border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] text-foreground">Top-Right</span>;
}

function LayoutStickySubheader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 overflow-hidden rounded border border-border-strong bg-stage">
      <div className="flex justify-between border-b border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-[8px]"><span style={{ color: accent }}>Section 02</span><span className="text-muted-foreground">Sticky</span></div>
      <div className="h-6" />
    </div>
  );
}

function LayoutScrollShadowEdge() {
  return (
    <div className="relative flex h-12 w-44 items-center justify-center overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px] text-muted-foreground">
      <span className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black to-transparent" />
      <span>Scroll content</span>
      <span className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black to-transparent" />
    </div>
  );
}

function LayoutBentoTwoPlusOne({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid h-14 w-44 grid-cols-3 gap-1">
      <span style={{ backgroundColor: `${accent}30` }} className="col-span-2 rounded border border-border-strong" />
      <span className="rounded border border-border-strong bg-stage" />
    </div>
  );
}

function LayoutMasonryFrame({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid h-14 w-40 grid-cols-3 gap-1">
      <div className="flex flex-col gap-1"><span className="flex-[2] rounded-xs bg-surface-elevated" /><span className="flex-1 rounded-xs bg-border" /></div>
      <div className="flex flex-col gap-1"><span style={{ backgroundColor: `${accent}44` }} className="flex-1 rounded-xs" /><span className="flex-[2] rounded-xs bg-surface-elevated" /></div>
      <div className="flex flex-col gap-1"><span className="flex-1 rounded-xs bg-surface-elevated" /><span className="flex-1 rounded-xs bg-border" /></div>
    </div>
  );
}

function LayoutHeroSplit({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid h-14 w-48 grid-cols-2 gap-1.5 rounded border border-border-strong bg-stage p-1.5">
      <div className="flex flex-col justify-center gap-1"><span className="h-1.5 w-4/5 rounded bg-foreground" /><span className="h-1 w-2/3 rounded bg-muted-foreground/50" /></div>
      <span style={{ backgroundColor: `${accent}35` }} className="rounded-xs" />
    </div>
  );
}

function LayoutAlternatingRow({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1">
      <div className="flex gap-1"><span style={{ backgroundColor: `${accent}40` }} className="h-5 w-12 rounded-xs" /><span className="h-5 flex-1 rounded-xs bg-surface-elevated" /></div>
      <div className="flex gap-1"><span className="h-5 flex-1 rounded-xs bg-surface-elevated" /><span style={{ backgroundColor: `${accent}40` }} className="h-5 w-12 rounded-xs" /></div>
    </div>
  );
}

function LayoutMaskedLogoCloud() {
  return (
    <div className="flex w-44 items-center justify-around font-mono text-[9px] text-muted-foreground opacity-80">
      <span>ACME</span><span>VERD</span><span>KILO</span><span>NOVA</span>
    </div>
  );
}

function LayoutQuoteCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-2.5">
      <span style={{ color: accent }} className="font-serif text-lg leading-none">&ldquo;</span>
      <span className="block text-[9px] text-foreground">Crisp 120Hz feel.</span>
    </div>
  );
}

function LayoutFounderStrip() {
  return (
    <div className="flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5">
      <span className="h-6 w-6 rounded-full bg-surface-elevated" />
      <div className="text-[9px]"><div className="font-medium text-foreground">Viren K.</div><div className="text-muted-foreground">Builder</div></div>
    </div>
  );
}

function LayoutFaqStack() {
  const [open, setOpen] = useState(0);
  return (
    <div className="w-44 divide-y divide-border overflow-hidden rounded border border-border-strong bg-stage text-[9px]">
      {["Is it free?", "MIT license?"].map((q, i) => (
        <button key={q} type="button" onClick={() => setOpen(i)} className="flex w-full justify-between px-2.5 py-1.5 text-left text-foreground">
          <span>{q}</span><span>{open === i ? "−" : "+"}</span>
        </button>
      ))}
    </div>
  );
}

function LayoutPricingHeader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="text-center">
      <div style={{ color: accent }} className="font-mono text-[8px] uppercase">Simple Pricing</div>
      <div className="font-serif text-base text-foreground">Start building free.</div>
    </div>
  );
}

function LayoutVsBadge() {
  return (
    <div className="flex items-center gap-2 font-mono text-[9px]">
      <span className="rounded bg-surface-elevated px-2 py-1 text-foreground">CSS</span>
      <span className="rounded-full border border-border-strong px-1.5 py-0.5 text-[8px] text-muted-foreground">VS</span>
      <span className="rounded bg-surface-elevated px-2 py-1 text-foreground">WAAPI</span>
    </div>
  );
}

function LayoutRoadmapBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 gap-1 font-mono text-[8px]">
      <span style={{ backgroundColor: accent }} className="flex-1 rounded py-1 text-center font-medium text-[#0a0b0e]">Q1</span>
      <span className="flex-1 rounded bg-surface-elevated py-1 text-center text-foreground">Q2</span>
      <span className="flex-1 rounded bg-border py-1 text-center text-muted-foreground">Q3</span>
    </div>
  );
}

function LayoutStatusSummary() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1 font-mono text-[9px] text-success">
      <span className="h-1.5 w-1.5 rounded-full bg-success" /><span>All systems operational</span>
    </div>
  );
}

function LayoutNewsletterBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 overflow-hidden rounded-md border border-border-strong bg-stage p-0.5">
      <span className="flex-1 px-2 py-1 text-[9px] text-muted-foreground">email@site.com</span>
      <span style={{ backgroundColor: accent }} className="rounded px-2.5 py-1 font-mono text-[8px] font-medium text-[#0a0b0e]">Sub</span>
    </div>
  );
}

function LayoutSitemapBlock() {
  return (
    <div className="grid w-44 grid-cols-3 gap-2 rounded border border-border-strong bg-stage p-2 font-mono text-[8px] text-muted-foreground">
      <div><div className="text-foreground">Docs</div><div>API</div></div>
      <div><div className="text-foreground">UI</div><div>Kit</div></div>
      <div><div className="text-foreground">Co.</div><div>Log</div></div>
    </div>
  );
}

function LayoutCookieCorner({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 text-[9px]">
      <span className="text-muted-foreground">Essential cookies only</span>
      <span style={{ color: accent }} className="font-mono">OK</span>
    </div>
  );
}

function LayoutAnnouncementRibbon({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ backgroundColor: `${accent}20`, borderColor: `${accent}50` }} className="w-48 rounded-full border px-3 py-1 text-center font-mono text-[8.5px] text-foreground">
      Vexel v2.0 is live →
    </div>
  );
}

function LayoutPromoCountdown() {
  return (
    <div className="flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <span className="text-muted-foreground">Ends in</span><span className="text-foreground tabular-nums">12:48:03</span>
    </div>
  );
}

function LayoutStickyCtaFooter({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border-t-2 border-border-strong bg-stage px-2.5 py-2" style={{ borderTopColor: accent }}>
      <span className="text-[9px] text-foreground">Ready to try?</span>
      <span style={{ backgroundColor: accent }} className="rounded px-2 py-0.5 font-mono text-[8px] font-medium text-[#0a0b0e]">Start</span>
    </div>
  );
}

function LayoutMobileFourTabs({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const icons = [Home, Compass, User, Settings];
  return (
    <div className="flex w-44 justify-around rounded-xl border border-border-strong bg-stage py-2">
      {icons.map((Icon, i) => (
        <button key={i} type="button" onClick={() => setIdx(i)} aria-label={`Tab ${i}`} style={{ color: idx === i ? accent : "var(--muted-foreground)" }}>
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}

function LayoutSegmentedBottomNav({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 rounded-full border border-border-strong bg-stage p-1 font-mono text-[9px]">
      {["Feed", "Shop", "Me"].map((t, idx) => (
        <button key={t} type="button" onClick={() => setI(idx)} style={{ backgroundColor: i === idx ? accent : "transparent", color: i === idx ? contrastInk(accent) : "var(--muted-foreground)" }} className="rounded-full px-3 py-1">{t}</button>
      ))}
    </div>
  );
}

function LayoutTopProgressLine({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded border border-border-strong bg-stage">
      <span style={{ backgroundColor: accent, transform: "scaleX(0.62)", transformOrigin: "left" }} className="block h-1 w-full" />
      <div className="p-2 text-center font-mono text-[8px] text-muted-foreground">Reading 62%</div>
    </div>
  );
}

function LayoutDualBreadcrumb() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[8.5px]">
      <span className="text-muted-foreground">UI / <span className="text-foreground">Motion</span></span>
      <span className="text-muted-foreground">1,440 items</span>
    </div>
  );
}

function LayoutInspectorTabs({ config }: ComponentPreviewProps) {
  const [t, setT] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 border-b border-border font-mono text-[9px]">
      {["Style", "Motion", "Code"].map((lbl, i) => (
        <button key={lbl} type="button" onClick={() => setT(i)} style={{ color: t === i ? accent : "var(--muted-foreground)", borderBottomColor: t === i ? accent : "transparent" }} className="flex-1 border-b-2 py-1.5">{lbl}</button>
      ))}
    </div>
  );
}

function LayoutTwoColPropGrid() {
  return (
    <div className="grid w-44 grid-cols-2 gap-1 font-mono text-[8.5px]">
      <div className="rounded border border-border bg-stage px-2 py-1"><span className="text-muted-foreground">X</span> 120</div>
      <div className="rounded border border-border bg-stage px-2 py-1"><span className="text-muted-foreground">Y</span> 64</div>
    </div>
  );
}

function LayoutKvBadgePair({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex overflow-hidden rounded border border-border-strong font-mono text-[9px]">
      <span className="bg-stage px-2 py-1 text-muted-foreground">license</span>
      <span style={{ backgroundColor: accent }} className="px-2 py-1 font-medium text-[#0a0b0e]">MIT</span>
    </div>
  );
}

function LayoutToolbarDivider() {
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px] text-foreground">
      <span>Edit</span><span className="h-3.5 w-px bg-border-strong" /><span>View</span><span className="h-3.5 w-px bg-border-strong" /><span>Share</span>
    </div>
  );
}

function LayoutPillActionCluster() {
  return (
    <div className="inline-flex divide-x divide-border overflow-hidden rounded-full border border-border-strong bg-stage font-mono text-[9px]">
      <span className="px-2.5 py-1 text-foreground">Copy</span><span className="px-2.5 py-1 text-muted-foreground">Fork</span>
    </div>
  );
}

function LayoutCardHeaderMeta() {
  return (
    <div className="flex w-44 items-center justify-between border-b border-border pb-1.5">
      <span className="text-[10px] font-medium text-foreground">Shader Lab</span>
      <span className="font-mono text-[8px] text-muted-foreground">2m ago</span>
    </div>
  );
}

function LayoutCardDualCta({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 gap-1.5 font-mono text-[9px]">
      <span className="flex-1 rounded border border-border-strong py-1 text-center text-foreground">Cancel</span>
      <span style={{ backgroundColor: accent }} className="flex-1 rounded py-1 text-center font-medium text-[#0a0b0e]">Save</span>
    </div>
  );
}

function LayoutCoverBanner({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ background: `linear-gradient(120deg, ${accent}38, var(--surface-elevated))` }} className="flex h-12 w-44 items-end rounded border border-border-strong p-2 font-mono text-[8px] text-foreground">
      Profile Cover
    </div>
  );
}

function LayoutOverlapAvatar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex flex-col items-center">
      <div style={{ background: `linear-gradient(120deg, ${accent}38, var(--stage))` }} className="h-7 w-40 rounded-t border border-border-strong" />
      <span style={{ backgroundColor: accent }} className="-mt-4 flex h-8 w-8 items-center justify-center rounded-full border-2 border-stage font-mono text-[9px] font-bold text-[#0a0b0e]">FX</span>
    </div>
  );
}

function LayoutCaptionBar() {
  return (
    <div className="flex w-44 items-center justify-between border-t border-border pt-1.5 font-mono text-[8px] text-muted-foreground">
      <span>FIG. 04</span><span>Studio View</span>
    </div>
  );
}

function LayoutFigureCredit() {
  return <span className="font-mono text-[9px] text-muted-foreground">Photo · <span className="text-foreground underline">Archive 2026</span></span>;
}

function LayoutFootnoteMarker({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="text-xs text-foreground">
      Composite only<sup style={{ color: accent }} className="ml-0.5 font-mono text-[9px]">[1]</sup>
    </div>
  );
}

function LayoutPullQuoteRail({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderLeftColor: accent }} className="w-44 border-l-2 pl-3 font-serif text-sm italic text-foreground">
      Less noise, clearer craft.
    </div>
  );
}

function LayoutDropCapBlock({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <p className="w-44 text-[9px] leading-snug text-muted-foreground">
      <span style={{ color: accent }} className="float-left mr-1.5 font-serif text-2xl leading-none">M</span>otion clarifies state changes across every view.
    </p>
  );
}

function LayoutMasthead() {
  return (
    <div className="w-44 border-y border-border-strong py-1.5 text-center">
      <div className="font-serif text-base tracking-tight text-foreground">The Vexel Index</div>
      <div className="font-mono text-[7px] tracking-[0.2em] text-muted-foreground uppercase">Vol. II · Issue 04</div>
    </div>
  );
}

function LayoutDotLeaderIndex() {
  return (
    <div className="flex w-44 items-baseline gap-1 font-mono text-[9px]">
      <span className="text-foreground">Motion</span>
      <span className="flex-1 border-b border-dotted border-border-strong" />
      <span className="text-muted-foreground tabular-nums">14</span>
    </div>
  );
}

function LayoutTocActive({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-40 space-y-1 border-l border-border pl-2.5 font-mono text-[9px]">
      <div style={{ color: accent }} className="-ml-[11px] border-l-2 pl-2.5 font-medium" >Overview</div>
      <div className="text-muted-foreground">Tokens</div>
    </div>
  );
}

function LayoutScrollTopPill() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] text-foreground">
      <ArrowUp className="h-3 w-3" /><span>Top</span>
    </div>
  );
}

function LayoutBackArrow() {
  return (
    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground hover:text-foreground">
      <ArrowLeft className="h-3.5 w-3.5" /><span>Back to catalog</span>
    </div>
  );
}

export const LAYOUT_SHELL_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "layout-split-pane-handle": LayoutSplitPaneHandle,
  "layout-drawer-tab": LayoutDrawerTab,
  "layout-sidebar-collapse": LayoutSidebarCollapse,
  "layout-bottom-sheet-grip": LayoutBottomSheetGrip,
  "layout-fab-cluster": LayoutFabCluster,
  "layout-speed-dial-fan": LayoutSpeedDialFan,
  "layout-corner-pill": LayoutCornerPill,
  "layout-sticky-subheader": LayoutStickySubheader,
  "layout-scroll-shadow-edge": LayoutScrollShadowEdge,
  "layout-bento-two-plus-one": LayoutBentoTwoPlusOne,
  "layout-masonry-frame": LayoutMasonryFrame,
  "layout-hero-split": LayoutHeroSplit,
  "layout-alternating-row": LayoutAlternatingRow,
  "layout-masked-logo-cloud": LayoutMaskedLogoCloud,
  "layout-quote-card": LayoutQuoteCard,
  "layout-founder-strip": LayoutFounderStrip,
  "layout-faq-stack": LayoutFaqStack,
  "layout-pricing-header": LayoutPricingHeader,
  "layout-vs-badge": LayoutVsBadge,
  "layout-roadmap-bar": LayoutRoadmapBar,
  "layout-status-summary": LayoutStatusSummary,
  "layout-newsletter-bar": LayoutNewsletterBar,
  "layout-sitemap-block": LayoutSitemapBlock,
  "layout-cookie-corner": LayoutCookieCorner,
  "layout-announcement-ribbon": LayoutAnnouncementRibbon,
  "layout-promo-countdown": LayoutPromoCountdown,
  "layout-sticky-cta-footer": LayoutStickyCtaFooter,
  "layout-mobile-four-tabs": LayoutMobileFourTabs,
  "layout-segmented-bottom-nav": LayoutSegmentedBottomNav,
  "layout-top-progress-line": LayoutTopProgressLine,
  "layout-dual-breadcrumb": LayoutDualBreadcrumb,
  "layout-inspector-tabs": LayoutInspectorTabs,
  "layout-two-col-prop-grid": LayoutTwoColPropGrid,
  "layout-kv-badge-pair": LayoutKvBadgePair,
  "layout-toolbar-divider": LayoutToolbarDivider,
  "layout-pill-action-cluster": LayoutPillActionCluster,
  "layout-card-header-meta": LayoutCardHeaderMeta,
  "layout-card-dual-cta": LayoutCardDualCta,
  "layout-cover-banner": LayoutCoverBanner,
  "layout-overlap-avatar": LayoutOverlapAvatar,
  "layout-caption-bar": LayoutCaptionBar,
  "layout-figure-credit": LayoutFigureCredit,
  "layout-footnote-marker": LayoutFootnoteMarker,
  "layout-pull-quote-rail": LayoutPullQuoteRail,
  "layout-drop-cap-block": LayoutDropCapBlock,
  "layout-masthead": LayoutMasthead,
  "layout-dot-leader-index": LayoutDotLeaderIndex,
  "layout-toc-active": LayoutTocActive,
  "layout-scroll-top-pill": LayoutScrollTopPill,
  "layout-back-arrow": LayoutBackArrow,
};
