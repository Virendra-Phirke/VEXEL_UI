"use client";

import { useState, type ComponentType } from "react";
import { Flame, Heart, MousePointer2, Sparkles, Star, UserCheck, UserPlus } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function AvatarStackFan({ config }: ComponentPreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setExpanded((v) => !v)}
      onPointerEnter={() => setExpanded(true)}
      onPointerLeave={() => setExpanded(false)}
      aria-label="Expand avatar stack"
      className="flex items-center"
    >
      {["AL", "MK", "SR", "DV"].map((txt, i) => (
        <span
          key={txt}
          style={{
            borderColor: i === 0 ? accent : "var(--surface)",
            transform: `translateX(${expanded ? i * 5 : i * -9}px)`,
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border-2 bg-surface-elevated font-mono text-[10px] font-medium text-foreground"
        >
          {txt}
        </span>
      ))}
    </button>
  );
}

function PresenceAvatarCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#4ade80");
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border-strong bg-stage px-3.5 py-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-surface-elevated font-serif text-sm text-foreground">
        AR
        <span
          style={{ backgroundColor: accent }}
          className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-stage"
        />
      </div>
      <div>
        <p className="text-xs font-medium text-foreground">Aria Rao</p>
        <p className="font-mono text-[10px] text-muted-foreground">Design Systems</p>
      </div>
    </div>
  );
}

function ReactionBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const [counts, setCounts] = useState([12, 5, 8]);
  const icons = [Heart, Flame, Star];
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-border-strong bg-stage p-1">
      {icons.map((Icon, i) => (
        <button
          key={i}
          type="button"
          onClick={() =>
            setCounts((prev) => prev.map((c, idx) => (idx === i ? c + 1 : c)))
          }
          className="fx-press-btn inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] text-foreground tabular-nums hover:bg-surface-elevated"
        >
          <Icon className="h-3 w-3" style={{ color: i === 0 ? accent : undefined }} aria-hidden="true" />
          <span key={counts[i]} className="fx-pop-now">
            {counts[i]}
          </span>
        </button>
      ))}
    </div>
  );
}

function MentionHoverChip({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative" onPointerLeave={() => setOpen(false)}>
      <button
        type="button"
        onPointerEnter={() => setOpen(true)}
        onClick={() => setOpen((v) => !v)}
        style={{ color: accent, backgroundColor: `${accent}18` }}
        className="rounded px-2 py-0.5 font-mono text-xs"
      >
        @vexel_team
      </button>
      {open && (
        <div className="fx-pop-now absolute bottom-full left-1/2 z-20 mb-2 w-40 -translate-x-1/2 rounded-md border border-border-strong bg-surface-elevated p-2.5 text-left shadow-xl">
          <p className="text-xs font-medium text-foreground">Vexel Core</p>
          <p className="font-mono text-[10px] text-muted-foreground">12 contributors</p>
        </div>
      )}
    </div>
  );
}

function CollaboratorCursor({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#ea6a47");
  return (
    <div
      style={{ animation: "fx-float 3s ease-in-out infinite" }}
      className="inline-flex flex-col items-start gap-0.5"
    >
      <MousePointer2
        className="h-4 w-4 -rotate-6"
        style={{ color: accent, fill: accent }}
        aria-hidden="true"
      />
      <span
        style={{ backgroundColor: accent }}
        className="ml-2 rounded-full px-2 py-0.5 font-mono text-[9px] font-medium text-[#0a0b0e]"
      >
        {readStr(config, "label", "Maya")}
      </span>
    </div>
  );
}

function FollowToggleButton({ config }: ComponentPreviewProps) {
  const [following, setFollowing] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setFollowing((v) => !v)}
      aria-pressed={following}
      style={{
        backgroundColor: following ? "transparent" : accent,
        borderColor: following ? "var(--border-strong)" : accent,
        color: following ? "var(--foreground)" : "var(--stage)",
        transition: "background-color 180ms ease, border-color 180ms ease, transform 140ms ease",
      }}
      className="fx-press-btn inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium"
    >
      {following ? <UserCheck className="h-3.5 w-3.5" aria-hidden="true" /> : <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />}
      <span>{following ? "Following" : "Follow"}</span>
    </button>
  );
}

function CommentBubbleThread({ config }: ComponentPreviewProps) {
  const [liked, setLiked] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1.5">
      <div className="rounded-lg border border-border-strong bg-stage px-3 py-2 text-[11px] text-foreground">
        Clean easing on the drawer.
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          style={{ color: liked ? accent : undefined }}
          className="font-mono text-[9px] text-muted-foreground uppercase hover:text-foreground"
        >
          {liked ? "Liked · 2" : "Like · 1"}
        </button>
      </div>
    </div>
  );
}

function VerifiedProfileChip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage py-1 pr-3 pl-1">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-elevated font-mono text-[10px] text-foreground">
        V
      </span>
      <span className="text-xs font-medium text-foreground">
        {readStr(config, "label", "Studio Lead")}
      </span>
      <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
    </div>
  );
}

export const SOCIAL_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "avatar-stack-fan": AvatarStackFan,
  "presence-avatar-card": PresenceAvatarCard,
  "reaction-bar": ReactionBar,
  "mention-hover-chip": MentionHoverChip,
  "collaborator-cursor-badge": CollaboratorCursor,
  "follow-toggle-button": FollowToggleButton,
  "comment-bubble-thread": CommentBubbleThread,
  "verified-profile-chip": VerifiedProfileChip,
};
