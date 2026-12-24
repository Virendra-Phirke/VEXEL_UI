# 02 — UI/UX Design System

**Version:** 1.0  
**Status:** Approved design direction (components implemented in Phase 1 & Phase 3)

## 1. Visual Direction

FLUX Studio should feel like a precision creative instrument—dark, calm, editorial, and gallery-grade. The artwork itself supplies chromatic energy; the chrome remains disciplined and quiet.

- **Dark-first identity:** Deep graphite/obsidian canvas surround so procedural colors pop without eye strain.
- **Editorial typography:** Crisp geometric/grotesk sans for UI chrome paired with monospace for numeric readouts, seeds, coordinates, and version tags (`tabular-nums`).
- **Controlled contrast:** Clear separation between canvas surround, tool panels, elevated controls, and primary text while meeting WCAG AA contrast ratios (>= 4.5:1 for body text, >= 3:1 for large text and UI boundaries).
- **Minimal borders:** Use subtle luminance shifts and hairline 1px dividers rather than heavy boxed card grids.
- **Subtle gradients:** Reserved strictly for rare focal accents (e.g., landing hero glow or active indicator), never loud neon chrome.
- **No generic dashboards:** Avoid KPI cards, chart widgets, or template SaaS nav bars.

## 2. Color Tokens (Initial CSS Custom Properties)

Defined via Tailwind CSS v4 `@theme` and `:root` tokens in `src/app/globals.css`:

| Token | Role | Value (Initial) |
| --- | --- | --- |
| `--background` | App canvas surround / page floor | `#09090b` |
| `--surface` | Sidebars, toolbars, panels | `#111114` |
| `--surface-elevated` | Popovers, menus, dialogs | `#18181d` |
| `--border` | Hairline structural separators | `#26262e` |
| `--foreground` | Primary readable text | `#f4f4f5` |
| `--muted-foreground` | Secondary labels, metadata | `#a1a1aa` |
| `--accent` | Focused controls, active algorithm | `#e4e4e7` |
| `--accent-subtle` | Tinted hover/selected surface | `#22222a` |
| `--signal` | Subtle creative accent (links/active status) | `#8b9cf7` |
| `--danger` | Destructive actions, validation errors | `#ef4444` |
| `--success` | Saved confirmation indicator | `#22c55e` |

All numeric pairings will be contrast-checked during Phase 1 with `axe-core` and adjusted if any control falls below AA.

## 3. Typography & Spacing

- **Display / UI Sans:** `Inter` or `Geist` loaded via `next/font/google` (no external blocking CDN links).
- **Monospace:** `JetBrains Mono` or `Geist Mono` with `font-variant-numeric: tabular-nums` for seeds, FPS, dimensions, sliders, and timestamps.
- **Spacing scale:** 4px base unit (`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64`).
- **Border radius:** Restrained instrument corners (`4px–8px` for controls, `12px` for dialogs).
- **Panel widths (Studio desktop):** Top bar `48–52px`, Left sidebar `240–264px`, Right inspector `272–296px`, Bottom bar `40–44px`.

## 4. Approved UI Libraries

- **Primary:** `shadcn/ui`, `Radix UI` primitives, `Tailwind CSS`
- **Icons:** `lucide-react`
- **Motion:** `motion` (local UI transitions), `gsap` (coordinated timelines)
- **Selective creative components:** Magic UI / Aceternity UI / React Bits only when a specific effect cannot be built cleanly in-house—never install overlapping libraries for identical purposes.

## 5. Creative Studio Layout

```text
+-------------------------------------------------------------------+
| Top Toolbar: Project Name | Save Status | Undo | Redo | Export |* |
+---------------+-----------------------------------+---------------+
| Left Sidebar  | Center Viewport                   | Right Sidebar |
| - Algorithms  |                                   | - Parameters  |
| - Presets     |         Live Canvas Stage         | - Palette     |
| - Saved       |      (zoom/fit + aspect frame)    | - Canvas cfg  |
+---------------+-----------------------------------+---------------+
| Bottom Bar: Play/Pause | Reset | Seed | FPS/Status | Timeline*    |
+-------------------------------------------------------------------+
* Settings menu in top-right; Timeline shown only when relevant.
```

### Responsive Behavior

- **Desktop (>= 1280px):** Both sidebars open by default around the live canvas.
- **Tablet (768px–1279px):** Sidebars collapse into toggleable overlays/drawers to preserve canvas area.
- **Mobile (< 768px):** Canvas takes top priority; inspector controls open via accessible bottom sheets/drawers with >= 44×44px touch targets.

## 6. Component State Standards

Every interactive screen and control must implement:
- **Loading state:** Minimal skeletons or subtle inline spinners without layout shift.
- **Empty state:** Clear copy + single primary action (e.g., "Create your first composition").
- **Error state:** Recoverable inline message with safe error copy and retry path.
- **Disabled / Pending state:** Explicit disabled visual styling and `aria-busy` during mutations.

## 7. Accessibility Requirements

- Visible `:focus-visible` outlines on every interactive element.
- Proper `label` / `aria-label` associations on sliders, seed inputs, swatch pickers, and icon buttons.
- Keyboard shortcuts documented and discoverable (Undo `Cmd/Ctrl+Z`, Redo `Cmd/Ctrl+Shift+Z`, Play/Pause `Space` when canvas or studio shell is focused—never hijacking text inputs).
- Live region (`aria-live="polite"`) for save-status transitions and export completion.
- Full compliance with `prefers-reduced-motion` (see `08-ANIMATION-SPECIFICATION.md`).
