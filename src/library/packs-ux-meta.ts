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
  defaults: { accent: "#8fa2ff", duration: 220, easing: "ease-out", radius: 10 },
  controls: [],
});

export const PACKS_UX_META: readonly LibraryComponentMeta[] = [
  // Auth, Security & Access (10)
  makeMeta("sec-2fa-recovery-codes", "2FA Recovery Codes", "auth-security", "Auth, Security & Access", "Backup recovery code matrix with reveal mask and instant copy feedback.", "click", ["auth", "2fa", "security"]),
  makeMeta("sec-session-device-row", "Active Session Row", "auth-security", "Auth, Security & Access", "Device session entry with live revoke and restore state toggle.", "click", ["auth", "session", "device"]),
  makeMeta("sec-api-key-reveal", "Scoped API Key Row", "auth-security", "Auth, Security & Access", "Masked production key bar with permission badge, peek, and copy controls.", "click", ["security", "api-key", "token"]),
  makeMeta("sec-passkey-manager", "Passkey Verify Card", "auth-security", "Auth, Security & Access", "Biometric passkey row cycling idle, checking, and verified states.", "click", ["auth", "passkey", "webauthn"]),
  makeMeta("sec-password-policy", "Password Rule Meter", "auth-security", "Auth, Security & Access", "Live password input validating length, uppercase, digit, and symbol rules.", "input", ["auth", "password", "validation"]),
  makeMeta("sec-ip-allowlist-chip", "IP Allowlist Chips", "auth-security", "Auth, Security & Access", "Manageable CIDR allowlist tag strip with add and remove actions.", "click", ["security", "cidr", "network"]),
  makeMeta("sec-sso-provider-grid", "SSO Provider Grid", "auth-security", "Auth, Security & Access", "Selectable enterprise identity provider grid for SAML, OIDC, and OAuth.", "click", ["auth", "sso", "saml"]),
  makeMeta("sec-permission-matrix", "Role Permission Matrix", "auth-security", "Auth, Security & Access", "Interactive Read, Write, and Admin scope toggle panel for team roles.", "click", ["auth", "rbac", "permissions"]),
  makeMeta("sec-audit-log-entry", "Audit Log Row", "auth-security", "Auth, Security & Access", "Expandable security event row displaying actor, IP, and response status.", "click", ["security", "audit", "logs"]),
  makeMeta("sec-security-score-bar", "Security Posture Meter", "auth-security", "Auth, Security & Access", "Checklist-driven workspace hardening bar scaling smoothly via transform.", "click", ["security", "posture", "meter"]),

  // Finance, Billing & Checkout (10)
  makeMeta("fin-card-number-mask", "Masked Card Input", "fintech-ui", "Finance, Billing & Checkout", "Payment card preview toggling masked last-four and full card readout.", "click", ["fintech", "card", "billing"]),
  makeMeta("fin-split-bill-bar", "Split Bill Equalizer", "fintech-ui", "Finance, Billing & Checkout", "Interactive seat stepper calculating live per-person totals.", "click", ["fintech", "split", "calculator"]),
  makeMeta("fin-currency-swap-box", "Currency Swap Control", "fintech-ui", "Finance, Billing & Checkout", "One-tap currency converter flipping base and quote pairs smoothly.", "click", ["fintech", "currency", "fx"]),
  makeMeta("fin-invoice-status-row", "Invoice Status Row", "fintech-ui", "Finance, Billing & Checkout", "Invoice ledger row cycling Paid, Pending, and Overdue states with copy.", "click", ["fintech", "invoice", "billing"]),
  makeMeta("fin-spending-limit-arc", "Monthly Spend Cap", "fintech-ui", "Finance, Billing & Checkout", "Budget meter with threshold warning tone driven by scaleX fill.", "input", ["fintech", "budget", "limit"]),
  makeMeta("fin-tip-preset-pills", "Tip Preset Selector", "fintech-ui", "Finance, Billing & Checkout", "Percentage pill group computing exact tip total from subtotal.", "click", ["fintech", "checkout", "tip"]),
  makeMeta("fin-iban-copy-pill", "IBAN Copy Strip", "fintech-ui", "Finance, Billing & Checkout", "Grouped bank account pill with one-click copy confirmation state.", "click", ["fintech", "iban", "bank"]),
  makeMeta("fin-subscription-prorate", "Plan Proration Card", "fintech-ui", "Finance, Billing & Checkout", "Monthly vs annual billing switch showing instant credit comparison.", "click", ["fintech", "saas", "pricing"]),
  makeMeta("fin-tax-breakdown-card", "Tax Summary Drawer", "fintech-ui", "Finance, Billing & Checkout", "Collapsible checkout breakdown listing subtotal, VAT, and shipping.", "click", ["fintech", "tax", "checkout"]),
  makeMeta("fin-payout-schedule-chip", "Payout Stage Strip", "fintech-ui", "Finance, Billing & Checkout", "Three-step bank settlement rail tracking Initiated, Clearing, and Settled.", "click", ["fintech", "payout", "steps"]),

  // DevTools & Observability (10)
  makeMeta("obs-log-severity-filter", "Log Severity Filter", "dev-observability", "DevTools & Observability", "Multi-toggle INFO, WARN, ERR, and DBG filter updating matching counts.", "click", ["devops", "logs", "filter"]),
  makeMeta("obs-http-status-pill", "Endpoint Health Pill", "dev-observability", "DevTools & Observability", "Interactive health check badge cycling simulated latency readouts.", "click", ["devops", "http", "latency"]),
  makeMeta("obs-deploy-pipeline-rail", "Deploy Stage Rail", "dev-observability", "DevTools & Observability", "Build, Test, Canary, and Prod stepper tracking release progression.", "click", ["devops", "ci", "deploy"]),
  makeMeta("obs-rate-limit-quota", "Rate Limit Window", "dev-observability", "DevTools & Observability", "API quota meter with burst simulation and warning threshold fill.", "click", ["devops", "quota", "api"]),
  makeMeta("obs-env-diff-toggle", "Env Variable Diff", "dev-observability", "DevTools & Observability", "Side-by-side stage vs prod env comparison with secret mask toggle.", "click", ["devops", "env", "diff"]),
  makeMeta("obs-trace-span-waterfall", "Trace Span Waterfall", "dev-observability", "DevTools & Observability", "Clickable distributed trace waterfall highlighting span duration.", "click", ["devops", "trace", "otel"]),
  makeMeta("obs-feature-flag-row", "Feature Flag Rollout", "dev-observability", "DevTools & Observability", "Kill switch toggle paired with live percentage rollout slider.", "input", ["devops", "flags", "rollout"]),
  makeMeta("obs-cache-hit-gauge", "Cache Hit Ratio", "dev-observability", "DevTools & Observability", "Segmented edge vs origin cache hit-ratio bar with live switcher.", "click", ["devops", "cache", "cdn"]),
  makeMeta("obs-queue-backlog-card", "Queue Backlog Card", "dev-observability", "DevTools & Observability", "Worker queue depth widget with instant pause and drain toggle.", "click", ["devops", "queue", "workers"]),
  makeMeta("obs-incident-timer-bar", "Incident Status Bar", "dev-observability", "DevTools & Observability", "Escalation bar cycling Acknowledge, Mitigate, and Resolve states.", "click", ["devops", "incident", "sre"]),

  // Accessibility & Reading (10)
  makeMeta("a11y-font-scale-stepper", "Text Scale Stepper", "a11y-controls", "Accessibility & Reading", "Accessible A-/A+ text zoom stepper previewing body scale live.", "click", ["a11y", "font", "reading"]),
  makeMeta("a11y-contrast-ratio-badge", "WCAG Contrast Card", "a11y-controls", "Accessibility & Reading", "Clickable foreground/background specimen displaying AA and AAA ratios.", "click", ["a11y", "contrast", "wcag"]),
  makeMeta("a11y-reading-ruler-bar", "Focus Reading Ruler", "a11y-controls", "Accessibility & Reading", "Interactive line highlighter guiding eyes across dense copy.", "click", ["a11y", "reading", "focus"]),
  makeMeta("a11y-motion-pref-card", "Motion Intensity Switch", "a11y-controls", "Accessibility & Reading", "Three-state Full, Gentle, and Off preference switch with preview dot.", "click", ["a11y", "motion", "reduced"]),
  makeMeta("a11y-captions-preview", "Live Captions Strip", "a11y-controls", "Accessibility & Reading", "Closed captions toggle bar previewing accessible subtitle output.", "click", ["a11y", "captions", "media"]),
  makeMeta("a11y-focus-ring-preview", "Focus Ring Picker", "a11y-controls", "Accessibility & Reading", "Style selector comparing Solid, Offset, and Double focus outlines.", "click", ["a11y", "focus", "keyboard"]),
  makeMeta("a11y-alt-text-editor", "Alt Text Audit Input", "a11y-controls", "Accessibility & Reading", "Inline image description editor with live minimum-clarity check.", "input", ["a11y", "alt-text", "audit"]),
  makeMeta("a11y-skip-link-demo", "Skip Navigation Chip", "a11y-controls", "Accessibility & Reading", "Simulated skip-to-content control visualizing keyboard focus target.", "click", ["a11y", "keyboard", "skip"]),
  makeMeta("a11y-line-height-slider", "Leading Rhythm Slider", "a11y-controls", "Accessibility & Reading", "Range control adjusting paragraph line-height dynamically.", "input", ["a11y", "typography", "reading"]),
  makeMeta("a11y-aria-live-tester", "Live Region Tester", "a11y-controls", "Accessibility & Reading", "Polite and assertive screen-reader status announcer toggle.", "click", ["a11y", "aria", "sr"]),

  // Docs, Notes & Knowledge (10)
  makeMeta("doc-toc-scroll-spy", "Table of Contents Spy", "workspace-ops", "Docs, Notes & Knowledge", "Clickable nested section rail highlighting active documentation heading.", "click", ["docs", "toc", "navigation"]),
  makeMeta("doc-slash-command-menu", "Slash Block Menu", "workspace-ops", "Docs, Notes & Knowledge", "Keyboard-friendly editor block picker for headings, callouts, and code.", "click", ["docs", "editor", "slash"]),
  makeMeta("doc-footnote-popover", "Footnote Citation Chip", "workspace-ops", "Docs, Notes & Knowledge", "Inline superscript reference expanding a concise citation card.", "click", ["docs", "footnote", "citation"]),
  makeMeta("doc-reading-progress-chip", "Reading Progress Meter", "workspace-ops", "Docs, Notes & Knowledge", "Article completion bar estimating remaining reading time.", "click", ["docs", "progress", "article"]),
  makeMeta("doc-callout-variant-card", "Callout Variant Card", "workspace-ops", "Docs, Notes & Knowledge", "Semantic documentation notice cycling Note, Tip, Warning, and Caution.", "click", ["docs", "callout", "admonition"]),
  makeMeta("doc-backlinks-list", "Backlinks Panel Card", "workspace-ops", "Docs, Notes & Knowledge", "Collapsible knowledge-graph panel showing referencing notes.", "click", ["docs", "backlinks", "notes"]),
  makeMeta("doc-snippet-copy-tabs", "Package Manager Tabs", "workspace-ops", "Docs, Notes & Knowledge", "Multi-runner npm, pnpm, and bun install bar with copy button.", "click", ["docs", "install", "cli"]),
  makeMeta("doc-doc-feedback-bar", "Helpful Feedback Bar", "workspace-ops", "Docs, Notes & Knowledge", "Compact thumbs-up/down rating widget with inline thank-you state.", "click", ["docs", "feedback", "rating"]),
  makeMeta("doc-version-selector-pill", "Docs Version Switcher", "workspace-ops", "Docs, Notes & Knowledge", "Release version pill cycling Latest, Stable, and Legacy status tags.", "click", ["docs", "version", "release"]),
  makeMeta("doc-glossary-term-chip", "Glossary Term Reveal", "workspace-ops", "Docs, Notes & Knowledge", "Underlined technical term revealing a compact inline definition.", "click", ["docs", "glossary", "tooltip"]),
];
