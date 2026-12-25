"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, Check, Code2, Copy, Download, Mail, MessageCircle, Star } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function CopyEmailCard({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-60 space-y-2.5 rounded-xl border border-border-strong bg-surface p-3.5 text-left">
      <div className="flex items-center gap-2 font-mono text-[9px] text-muted-foreground uppercase">
        <Mail style={{ color: a }} className="h-3.5 w-3.5" /> Direct Contact
      </div>
      <div className="truncate font-mono text-xs font-medium text-foreground">hello@yourname.dev</div>
      <button
        type="button"
        onClick={() => { setOk(true); window.setTimeout(() => setOk(false), 1600); }}
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flux-press flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[10px] font-semibold"
      >
        {ok ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        <span>{ok ? "Email Copied" : "Copy Email"}</span>
      </button>
    </div>
  );
}

function FloatingSocialDock({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const items = [
    { label: "WA", Icon: MessageCircle },
    { label: "GH", Icon: Code2 },
    { label: "Mail", Icon: Mail },
    { label: "Call", Icon: Calendar },
  ];
  return (
    <div className="inline-flex items-end gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-2 shadow-lg">
      {items.map(({ label, Icon }, i) => (
        <span
          key={label}
          style={{ borderColor: i === 0 ? a : undefined, color: i === 0 ? a : undefined }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-stage text-foreground transition-transform duration-150 hover:-translate-y-1 hover:scale-110"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

function ProjectCaseCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-60 overflow-hidden rounded-xl border border-border-strong bg-surface text-left">
      <div style={{ background: `linear-gradient(135deg, ${a}35, var(--stage))` }} className="flex h-20 items-end p-2.5">
        <span className="rounded bg-surface/90 px-1.5 py-0.5 font-mono text-[8px] text-foreground">2026</span>
      </div>
      <div className="space-y-1 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">Vexel Studio</span>
          <ArrowUpRight style={{ color: a }} className="h-3.5 w-3.5" />
        </div>
        <p className="text-[9px] text-muted-foreground">Next.js · TypeScript · Canvas 2D</p>
      </div>
    </div>
  );
}

function ExperienceBeamTimeline({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-56 space-y-2.5 border-l-2 pl-3 text-left" style={{ borderColor: a }}>
      <div>
        <div className="font-mono text-[8px]" style={{ color: a }}>2025 – NOW</div>
        <div className="text-[11px] font-semibold text-foreground">Staff Frontend Engineer</div>
      </div>
      <div>
        <div className="font-mono text-[8px] text-muted-foreground">2022 – 2025</div>
        <div className="text-[11px] font-medium text-foreground/85">Design Engineer</div>
      </div>
    </div>
  );
}

function TechStackMarquee({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-60 overflow-hidden rounded-lg border border-border-strong bg-stage py-2">
      <div style={{ animation: "vx-next-marquee 6000ms linear infinite" }} className="vx-next-anim flex w-max gap-4 font-mono text-[9px] uppercase">
        <span style={{ color: a }}>React</span><span className="text-foreground">Next.js</span><span className="text-muted-foreground">TypeScript</span>
        <span style={{ color: a }}>React</span><span className="text-foreground">Next.js</span><span className="text-muted-foreground">TypeScript</span>
      </div>
    </div>
  );
}

function CurrentlyBuildingPill({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5 text-[10px] text-foreground">
      <span style={{ backgroundColor: a, animation: "vx-next-flicker 1400ms infinite" }} className="vx-next-anim h-2 w-2 rounded-full" />
      <span>Building <strong style={{ color: a }}>Vexel UI</strong></span>
    </div>
  );
}

function GithubHeatmapSketch({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid w-56 grid-cols-10 gap-1 rounded-lg border border-border-strong bg-stage p-2.5">
      {Array.from({ length: 30 }, (_, i) => (
        <span key={i} style={{ backgroundColor: a, opacity: 0.14 + ((i * 7) % 5) * 0.2 }} className="h-3 rounded-[2px]" />
      ))}
    </div>
  );
}

function BeforeAfterRedesign({ config }: ComponentPreviewProps) {
  const [x, setX] = useState(55);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-56 space-y-1.5">
      <div className="relative h-14 overflow-hidden rounded-lg border border-border-strong bg-stage">
        <div style={{ width: `${x}%`, backgroundColor: `${a}2c` }} className="absolute inset-y-0 left-0 border-r-2 border-foreground" />
        <span className="relative flex h-full items-center justify-between px-3 font-mono text-[8px] text-foreground">
          <span>AFTER</span><span>BEFORE</span>
        </span>
      </div>
      <input type="range" min={15} max={85} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare redesign" className="flux-slider" />
    </div>
  );
}

function DownloadResumeBtn({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => { setDone(true); window.setTimeout(() => setDone(false), 1800); }}
      style={{ borderColor: a, backgroundColor: done ? a : "var(--surface)", color: done ? contrastInk(a) : "var(--foreground)" }}
      className="flux-press inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold"
    >
      {done ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
      <span>{done ? "CV Ready" : "Download CV"}</span>
    </button>
  );
}

function TestimonialNoteDeck({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const quotes = [
    ["Shipped our launch 2× faster.", "— Maya, Founder"],
    ["Crisp physics & zero bloat.", "— Leo, Lead Dev"],
  ] as const;
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % quotes.length)} className="w-60 rounded-xl border border-border-strong bg-surface p-3.5 text-left">
      <span className="block font-serif text-sm italic text-foreground">&ldquo;{quotes[idx]![0]}&rdquo;</span>
      <span style={{ color: a }} className="mt-1.5 block font-mono text-[9px]">{quotes[idx]![1]}</span>
    </button>
  );
}

function AvailabilityBadge({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div style={{ borderColor: `${a}77`, backgroundColor: `${a}16` }} className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] text-foreground">
      <Calendar style={{ color: a }} className="h-3 w-3" /> Booking Q1 2027
    </div>
  );
}

function PortfolioCmdBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-56 overflow-hidden rounded-lg border border-border-strong bg-surface font-mono text-[9px]">
      <div className="border-b border-border px-2.5 py-1.5 text-muted-foreground">⌘K Jump to section…</div>
      <div className="flex items-center justify-between px-2.5 py-1.5 text-foreground"><span>Work</span><span style={{ color: a }}>↵</span></div>
      <div className="px-2.5 pb-1.5 text-muted-foreground">Contact · Resume</div>
    </div>
  );
}

function SkillsRadarCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-56 space-y-1.5 rounded-lg border border-border-strong bg-stage p-3 font-mono text-[9px]">
      {[["Frontend", 96], ["Motion", 92], ["Design", 84]].map(([k, v]) => (
        <div key={k as string} className="space-y-0.5">
          <div className="flex justify-between text-foreground"><span>{k}</span><span>{v}%</span></div>
          <div className="h-1 rounded bg-border-strong"><div style={{ width: `${v}%`, backgroundColor: a }} className="h-full rounded" /></div>
        </div>
      ))}
    </div>
  );
}

function ClientLogoStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-60 items-center justify-between rounded-lg border border-border-strong bg-surface px-4 py-2.5 font-mono text-[9px] text-muted-foreground">
      <span style={{ color: a }}>VERCEL</span><span>LINEAR</span><span>STRIPE</span>
    </div>
  );
}

function AboutMeBento({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="grid w-60 grid-cols-3 gap-1.5 text-left">
      <div className="col-span-2 rounded-lg border border-border-strong bg-surface p-2.5">
        <div className="text-[10px] font-semibold text-foreground">Alex Rivera</div>
        <div className="text-[8px] text-muted-foreground">UI & Motion Engineer</div>
      </div>
      <div style={{ borderColor: a, color: a }} className="flex items-center justify-center rounded-lg border bg-stage font-mono text-xs font-bold">6y+</div>
    </div>
  );
}

function AchievementStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid w-60 grid-cols-3 divide-x divide-border rounded-lg border border-border-strong bg-surface py-2 text-center font-mono">
      <div><div style={{ color: a }} className="text-xs font-bold">40+</div><div className="text-[7px] text-muted-foreground">Sites</div></div>
      <div><div className="text-xs font-bold text-foreground">12k</div><div className="text-[7px] text-muted-foreground">Stars</div></div>
      <div><div className="text-xs font-bold text-foreground">99%</div><div className="text-[7px] text-muted-foreground">Score</div></div>
    </div>
  );
}

function FeaturedPressRow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="flex w-56 items-center gap-2 rounded-lg border border-border-strong bg-stage px-3 py-2 text-[9px] text-foreground">
      <Star style={{ color: a }} className="h-3.5 w-3.5" />
      <span>Featured on Site of the Day</span>
    </div>
  );
}

function OpenSourceRepoCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-56 space-y-1 rounded-lg border border-border-strong bg-surface p-3 text-left font-mono">
      <div className="flex items-center justify-between text-[10px] text-foreground"><span>vexel-ui</span><span style={{ color: a }}>★ 4.2k</span></div>
      <div className="text-[8px] text-muted-foreground">Zero-clone React UI studio</div>
    </div>
  );
}

function NewsletterSketchBox({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex w-60 items-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-stage p-1.5">
      <span className="flex-1 px-2 font-mono text-[9px] text-muted-foreground">you@domain.com</span>
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded px-2.5 py-1 text-[9px] font-semibold">Join</span>
    </div>
  );
}

function FooterCtaBanner({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ borderColor: `${a}66` }} className="flex w-60 items-center justify-between rounded-xl border bg-surface px-3.5 py-2.5">
      <span className="font-serif text-sm text-foreground">Let&apos;s build.</span>
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded-full px-3 py-1 text-[9px] font-semibold">Say Hi</span>
    </div>
  );
}

export const PORTFOLIO_BLOCK_PREVIEWS: PreviewMap = {
  "pb-copy-email-card": CopyEmailCard,
  "pb-floating-social-dock": FloatingSocialDock,
  "pb-project-case-card": ProjectCaseCard,
  "pb-experience-timeline": ExperienceBeamTimeline,
  "pb-tech-stack-marquee": TechStackMarquee,
  "pb-currently-building": CurrentlyBuildingPill,
  "pb-github-heatmap": GithubHeatmapSketch,
  "pb-before-after-redesign": BeforeAfterRedesign,
  "pb-download-resume-btn": DownloadResumeBtn,
  "pb-testimonial-deck": TestimonialNoteDeck,
  "pb-availability-badge": AvailabilityBadge,
  "pb-portfolio-cmd-bar": PortfolioCmdBar,
  "pb-skills-radar-card": SkillsRadarCard,
  "pb-client-logo-strip": ClientLogoStrip,
  "pb-about-me-bento": AboutMeBento,
  "pb-achievement-strip": AchievementStrip,
  "pb-featured-press-row": FeaturedPressRow,
  "pb-oss-repo-card": OpenSourceRepoCard,
  "pb-newsletter-sketch": NewsletterSketchBox,
  "pb-footer-cta-banner": FooterCtaBanner,
};
