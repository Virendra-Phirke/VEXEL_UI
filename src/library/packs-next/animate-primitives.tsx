"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronRight, Folder, Star } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";
import { useThemeStore } from "@/stores/theme-store";

function AnimAccordion({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 divide-y divide-border overflow-hidden rounded-lg border border-border-strong bg-surface">
      {["Motion", "Themes"].map((t, i) => (
        <div key={t}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between px-2.5 py-1.5 text-[10px] font-medium text-foreground">
            <span>{t}</span>
            <ChevronDown style={{ color: open === i ? a : undefined, transform: open === i ? "rotate(180deg)" : "none", transition: "transform 200ms ease" }} className="h-3 w-3" />
          </button>
          {open === i && <div className="px-2.5 pb-2 text-[9px] text-muted-foreground">Composite-only transitions.</div>}
        </div>
      ))}
    </div>
  );
}

function AlertConfirmDialog({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const a = nextAccent(config, "#f06464");
  return (
    <div className="w-44 space-y-2 rounded-lg border border-border-strong bg-surface p-2.5 shadow-md">
      <div className="text-[10px] font-semibold text-foreground">{ok ? "Confirmed" : "Delete draft?"}</div>
      <div className="flex justify-end gap-1.5">
        <button type="button" onClick={() => setOk(false)} className="rounded px-2 py-0.5 text-[9px] text-muted-foreground">Cancel</button>
        <button type="button" onClick={() => setOk(true)} style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded px-2 py-0.5 text-[9px] font-semibold">Yes</button>
      </div>
    </div>
  );
}

function ComboboxFilter({ config }: ComponentPreviewProps) {
  const [q, setQ] = useState("");
  const a = nextAccent(config, "#34d399");
  const list = ["React", "Next", "Vite"].filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-44 space-y-1 rounded-lg border border-border-strong bg-surface p-2">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" className="w-full rounded border border-border bg-stage px-2 py-1 text-[9px] text-foreground focus:outline-none" />
      <div className="flex flex-wrap gap-1">{list.map((i) => <span key={i} style={{ color: a }} className="font-mono text-[8px]">{i}</span>)}</div>
    </div>
  );
}

function ContextMenuCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-36 space-y-0.5 rounded-lg border border-border-strong bg-surface p-1 shadow-lg">
      {["Copy", "Duplicate", "Inspect"].map((x, i) => (
        <div key={x} style={{ backgroundColor: i === 0 ? `${a}24` : undefined }} className="rounded px-2 py-1 text-[9px] text-foreground">{x}</div>
      ))}
    </div>
  );
}

function HoverCardPopover({ config }: ComponentPreviewProps) {
  const [show, setShow] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="relative" onPointerEnter={() => setShow(true)} onPointerLeave={() => setShow(false)}>
      <button type="button" onClick={() => setShow((v) => !v)} style={{ color: a }} className="font-mono text-[10px] underline">@vexel</button>
      {show && <div className="mt-1 w-36 rounded-lg border border-border-strong bg-surface p-2 text-[8px] text-muted-foreground shadow">UI motion studio · 120Hz</div>}
    </div>
  );
}

function MenubarStrip({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState("File");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex gap-1 rounded-lg border border-border-strong bg-surface p-1">
      {["File", "Edit", "View"].map((m) => (
        <button key={m} type="button" onClick={() => setActive(m)} style={{ backgroundColor: active === m ? `${a}28` : undefined, color: active === m ? a : undefined }} className="rounded px-2.5 py-1 text-[10px] font-medium text-foreground">
          {m}
        </button>
      ))}
    </div>
  );
}

function NavMegaMenu({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="grid w-44 grid-cols-2 gap-1.5 rounded-lg border border-border-strong bg-surface p-2">
      <div className="rounded bg-stage p-1.5"><span style={{ color: a }} className="block text-[9px] font-semibold">Studio</span><span className="text-[7px] text-muted-foreground">Canvas 2D</span></div>
      <div className="rounded bg-stage p-1.5"><span className="block text-[9px] font-semibold text-foreground">Docs</span><span className="text-[7px] text-muted-foreground">API refs</span></div>
    </div>
  );
}

function PaginationControls({ config }: ComponentPreviewProps) {
  const [p, setP] = useState(2);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4].map((n) => (
        <button key={n} type="button" onClick={() => setP(n)} style={{ backgroundColor: p === n ? a : undefined, color: p === n ? contrastInk(a) : undefined }} className="h-7 w-7 rounded border border-border-strong bg-surface font-mono text-[10px] text-foreground">
          {n}
        </button>
      ))}
    </div>
  );
}

function QuestionnaireStepper({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(0);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 space-y-2 rounded-lg border border-border-strong bg-surface p-2.5">
      <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} style={{ backgroundColor: i <= step ? a : undefined }} className="h-1 flex-1 rounded-full bg-border-strong" />)}</div>
      <button type="button" onClick={() => setStep((s) => (s + 1) % 3)} className="text-[10px] font-medium text-foreground">Step {step + 1}/3 · Next →</button>
    </div>
  );
}

function PinnedList({ config }: ComponentPreviewProps) {
  const [pin, setPin] = useState(0);
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="w-40 space-y-1">
      {["Core", "Doodles", "Tokens"].map((x, i) => (
        <button key={x} type="button" onClick={() => setPin(i)} className="flex w-full items-center justify-between rounded border border-border-strong bg-surface px-2 py-1 text-[9px] text-foreground">
          <span>{x}</span>
          <Star style={{ color: pin === i ? a : undefined }} className="h-2.5 w-2.5 text-muted-foreground" />
        </button>
      ))}
    </div>
  );
}

function CollapsibleDetail({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-surface p-2">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-1 text-[10px] font-medium text-foreground">
        <ChevronRight style={{ color: a, transform: open ? "rotate(90deg)" : "none", transition: "transform 180ms ease" }} className="h-3 w-3" />
        <span>Specs</span>
      </button>
      {open && <div className="mt-1 pl-4 font-mono text-[8px] text-muted-foreground">ARIA · Keyboard ready</div>}
    </div>
  );
}

function RadioCardGroup({ config }: ComponentPreviewProps) {
  const mode = useThemeStore((s) => s.theme.mode);
  const toggleMode = useThemeStore((s) => s.toggleMode);
  const a = nextAccent(config, "#8fa2ff");
  const options = [
    { id: "dark", label: "Dark" },
    { id: "light", label: "Light" },
  ] as const;
  return (
    <div role="radiogroup" aria-label="Site theme mode" className="grid w-44 grid-cols-2 gap-1.5">
      {options.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => {
              if (!active) toggleMode();
            }}
            style={{ borderColor: active ? a : undefined }}
            className="rounded-lg border border-border-strong bg-surface px-2 py-2 text-[10px] font-medium text-foreground"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function SelectDropdownMenu({ config }: ComponentPreviewProps) {
  const [v, setV] = useState("Spring");
  const a = nextAccent(config, "#c4a7ff");
  return (
    <select aria-label="Select curve" value={v} onChange={(e) => setV(e.target.value)} style={{ borderColor: a }} className="h-8 w-40 rounded-md border bg-stage px-2 text-xs text-foreground focus:outline-none">
      <option>Spring</option>
      <option>Ease Out</option>
      <option>Linear</option>
    </select>
  );
}

function SideSheetDrawer({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="relative h-20 w-44 overflow-hidden rounded-lg border border-border-strong bg-stage text-left">
      <span className="p-2 font-mono text-[8px] text-muted-foreground">Toggle sheet</span>
      <span style={{ transform: open ? "translateX(0)" : "translateX(100%)", borderColor: a, transition: "transform 240ms cubic-bezier(0.32,0.72,0,1)" }} className="absolute inset-y-0 right-0 flex w-20 items-center justify-center border-l bg-surface text-[9px] text-foreground">Sheet</span>
    </button>
  );
}

function CommandSidebarRail({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-36 space-y-0.5 rounded-lg border border-border-strong bg-stage p-1.5">
      {["Overview", "Tokens", "Export"].map((t, i) => (
        <button key={t} type="button" onClick={() => setIdx(i)} style={{ borderLeftColor: idx === i ? a : "transparent", color: idx === i ? a : undefined }} className="block w-full border-l-2 px-2 py-1 text-left text-[9px] font-medium text-muted-foreground">
          {t}
        </button>
      ))}
    </div>
  );
}

function SlideToastAlert({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center gap-2 rounded-lg border border-border-strong bg-surface px-3 py-2 shadow-md">
      <Check style={{ color: a }} className="h-3.5 w-3.5" />
      <span className="text-[10px] font-medium text-foreground">Snippet copied</span>
    </div>
  );
}

function ToggleGroupBar({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState("M");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="inline-flex rounded-lg border border-border-strong bg-stage p-0.5">
      {["S", "M", "L"].map((s) => (
        <button key={s} type="button" onClick={() => setSel(s)} style={{ backgroundColor: sel === s ? a : undefined, color: sel === s ? contrastInk(a) : undefined }} className="h-7 w-9 rounded font-mono text-[10px] font-semibold text-foreground">
          {s}
        </button>
      ))}
    </div>
  );
}

function TooltipDelayTrigger({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="relative flex flex-col items-center">
      {on && <span style={{ borderColor: a }} className="mb-1 rounded border bg-surface px-2 py-0.5 font-mono text-[8px] text-foreground">⌘K shortcut</span>}
      <button type="button" onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} onClick={() => setOn((v) => !v)} className="rounded border border-border-strong bg-surface px-3 py-1 text-[10px] text-foreground">Hover me</button>
    </div>
  );
}

function AvatarOverlapGroup({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex -space-x-2">
      {["A", "V", "K", "+4"].map((x, i) => (
        <span key={x} style={{ backgroundColor: i === 1 ? a : undefined, color: i === 1 ? contrastInk(a) : undefined }} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-stage bg-surface font-mono text-[9px] font-bold text-foreground">
          {x}
        </span>
      ))}
    </div>
  );
}

function MotionGridSelector({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState(4);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid grid-cols-3 gap-1">
      {Array.from({ length: 9 }, (_, i) => (
        <button key={i} type="button" onClick={() => setSel(i)} aria-label={`Cell ${i + 1}`} style={{ backgroundColor: sel === i ? a : undefined }} className="h-5 w-5 rounded border border-border-strong bg-surface transition-transform active:scale-90" />
      ))}
    </div>
  );
}

function OTPVerifyInput({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex gap-1.5 font-mono text-xs font-bold">
      {["4", "8", "2", "·"].map((d, i) => (
        <span key={i} style={{ borderColor: i === 3 ? a : undefined }} className="flex h-9 w-8 items-center justify-center rounded border border-border-strong bg-stage text-foreground">
          {d}
        </span>
      ))}
    </div>
  );
}

function ScrollProgressBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border-strong">
        <span style={{ backgroundColor: a, transform: "scaleX(0.68)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
      <span className="font-mono text-[8px] text-muted-foreground">68% scrolled</span>
    </div>
  );
}

function SpringTabStrip({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="relative grid w-44 grid-cols-3 rounded-lg border border-border-strong bg-stage p-0.5">
      <span style={{ transform: `translateX(${i * 100}%)`, backgroundColor: a, transition: "transform 240ms cubic-bezier(0.34,1.56,0.64,1)" }} className="absolute inset-y-0.5 left-0.5 w-[calc(33.33%-2px)] rounded" />
      {["One", "Two", "Three"].map((t, idx) => (
        <button key={t} type="button" onClick={() => setI(idx)} style={{ color: i === idx ? contrastInk(a) : undefined }} className="relative py-1 text-[9px] font-medium text-foreground">
          {t}
        </button>
      ))}
    </div>
  );
}

function CalendarRangePopover({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3 py-1.5 font-mono text-[9px]">
      <span style={{ color: a }}>Dec 10</span>
      <span className="text-muted-foreground">→</span>
      <span className="text-foreground">Dec 24</span>
    </div>
  );
}

function BreadcrumbCollapse({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex items-center gap-1 font-mono text-[9px] text-muted-foreground">
      <span>src</span><span>/</span><span>…</span><span>/</span><span style={{ color: a }}>Button</span>
    </div>
  );
}

function StepperWizardBar({ config }: ComponentPreviewProps) {
  const [cur, setCur] = useState(1);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <button key={i} type="button" onClick={() => setCur(i)} style={{ backgroundColor: i <= cur ? a : undefined, color: i <= cur ? contrastInk(a) : undefined }} className="h-6 w-6 rounded-full border border-border-strong bg-stage font-mono text-[9px] font-bold text-foreground">
          {i + 1}
        </button>
      ))}
    </div>
  );
}

function MultiTagCombo({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex w-44 flex-wrap gap-1 rounded-lg border border-border-strong bg-stage p-1.5">
      {["TSX", "CSS", "SVG"].map((t) => (
        <span key={t} style={{ backgroundColor: `${a}25`, color: a }} className="rounded px-1.5 py-0.5 font-mono text-[8px]">{t} ×</span>
      ))}
    </div>
  );
}

function TreeFileExplorer({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-40 space-y-1 font-mono text-[9px] text-foreground">
      <div className="flex items-center gap-1"><Folder style={{ color: a }} className="h-3 w-3" /> components</div>
      <div className="pl-4 text-muted-foreground">└ button.tsx</div>
    </div>
  );
}

function RatingFeedbackPop({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(4);
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} type="button" onClick={() => setN(s)} aria-label={`Rate ${s}`}>
          <Star style={{ color: s <= n ? a : undefined, fill: s <= n ? a : "none" }} className="h-4 w-4 text-border-strong" />
        </button>
      ))}
    </div>
  );
}

function ConfirmActionPopover({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setDone((v) => !v)} style={{ borderColor: done ? a : undefined, color: done ? a : undefined }} className="rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-[10px] font-medium text-foreground">
      {done ? "✓ Saved" : "Save changes?"}
    </button>
  );
}

export const ANIMATE_PRIMITIVE_PREVIEWS: PreviewMap = {
  "anim-accordion": AnimAccordion,
  "anim-alert-dialog": AlertConfirmDialog,
  "anim-combobox-filter": ComboboxFilter,
  "anim-context-menu": ContextMenuCard,
  "anim-hover-card": HoverCardPopover,
  "anim-menubar-strip": MenubarStrip,
  "anim-mega-menu": NavMegaMenu,
  "anim-pagination": PaginationControls,
  "anim-questionnaire": QuestionnaireStepper,
  "anim-pinned-list": PinnedList,
  "anim-collapsible-detail": CollapsibleDetail,
  "anim-radio-cards": RadioCardGroup,
  "anim-select-dropdown": SelectDropdownMenu,
  "anim-side-sheet": SideSheetDrawer,
  "anim-sidebar-rail": CommandSidebarRail,
  "anim-slide-toast": SlideToastAlert,
  "anim-toggle-group": ToggleGroupBar,
  "anim-tooltip-delay": TooltipDelayTrigger,
  "anim-avatar-group": AvatarOverlapGroup,
  "anim-motion-grid": MotionGridSelector,
  "anim-otp-verify": OTPVerifyInput,
  "anim-scroll-progress": ScrollProgressBar,
  "anim-spring-tabs": SpringTabStrip,
  "anim-calendar-range": CalendarRangePopover,
  "anim-breadcrumb-collapse": BreadcrumbCollapse,
  "anim-stepper-wizard": StepperWizardBar,
  "anim-multi-tag-combo": MultiTagCombo,
  "anim-tree-explorer": TreeFileExplorer,
  "anim-rating-popover": RatingFeedbackPop,
  "anim-confirm-popover": ConfirmActionPopover,
};
