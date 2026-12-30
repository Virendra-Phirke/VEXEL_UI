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

export const PACKS_CRAFT_META: readonly LibraryComponentMeta[] = [
  // Chat & Messaging (10)
  makeMeta("msg-typing-indicator", "Typing Indicator Pill", "chat-messaging", "Chat & Messaging", "Compact live typing bubble with pause and resume toggle.", "click", ["chat", "typing", "presence"]),
  makeMeta("msg-voice-note-player", "Voice Note Player", "chat-messaging", "Chat & Messaging", "Inline audio message bar with waveform bars and speed switcher.", "click", ["chat", "audio", "voice"]),
  makeMeta("msg-reply-quote-card", "Quoted Reply Card", "chat-messaging", "Chat & Messaging", "Dismissable reply reference strip anchored inside message composers.", "click", ["chat", "reply", "quote"]),
  makeMeta("msg-read-receipt-row", "Read Receipt Row", "chat-messaging", "Chat & Messaging", "Message line cycling Sent, Delivered, and Seen check indicators.", "click", ["chat", "receipt", "status"]),
  makeMeta("msg-reaction-picker", "Quick Reaction Bar", "chat-messaging", "Chat & Messaging", "Interactive pill reaction bar incrementing live selection counts.", "click", ["chat", "reaction", "social"]),
  makeMeta("msg-thread-summary-chip", "Thread Summary Chip", "chat-messaging", "Chat & Messaging", "Expandable reply thread counter previewing recent responses.", "click", ["chat", "thread", "replies"]),
  makeMeta("msg-message-composer", "Inline Composer Bar", "chat-messaging", "Chat & Messaging", "Minimal chat input pill with instant send confirmation icon.", "input", ["chat", "composer", "input"]),
  makeMeta("msg-pin-banner", "Pinned Notice Strip", "chat-messaging", "Chat & Messaging", "Channel pinned announcement cycler keeping key notes visible.", "click", ["chat", "pin", "notice"]),
  makeMeta("msg-channel-unread-row", "Channel Unread Row", "chat-messaging", "Chat & Messaging", "Compact channel item toggling unread badge count and read state.", "click", ["chat", "channel", "unread"]),
  makeMeta("msg-schedule-send-pill", "Scheduled Send Pill", "chat-messaging", "Chat & Messaging", "Delivery time pill cycling immediate and deferred send presets.", "click", ["chat", "schedule", "send"]),

  // Calendar & Time Tools (10)
  makeMeta("cal-mini-week-strip", "Mini Week Strip", "calendar-time", "Calendar & Time Tools", "Five-day compact selector strip showing event dots per weekday.", "click", ["calendar", "week", "date"]),
  makeMeta("cal-slot-picker-grid", "Time Slot Grid", "calendar-time", "Calendar & Time Tools", "Selectable booking hour pills styled for clean scheduling flows.", "click", ["calendar", "slots", "booking"]),
  makeMeta("cal-pomodoro-pill", "Focus Timer Pill", "calendar-time", "Calendar & Time Tools", "Compact Focus/Break mode switcher with start and pause control.", "click", ["calendar", "timer", "focus"]),
  makeMeta("cal-rsvp-response-bar", "Event RSVP Bar", "calendar-time", "Calendar & Time Tools", "Three-option Yes, Maybe, and No attendance selector card.", "click", ["calendar", "rsvp", "event"]),
  makeMeta("cal-recurring-rule-chip", "Repeat Rule Pill", "calendar-time", "Calendar & Time Tools", "Recurrence pattern cycler for weekday, weekly, and monthly events.", "click", ["calendar", "repeat", "cron"]),
  makeMeta("cal-duration-presets", "Duration Presets", "calendar-time", "Calendar & Time Tools", "Meeting length pills selecting 15m, 30m, 45m, or 60m slots.", "click", ["calendar", "duration", "meeting"]),
  makeMeta("cal-countdown-unit-row", "Countdown Unit Tiles", "calendar-time", "Calendar & Time Tools", "Tabular days, hours, minutes, and seconds launch timer preview.", "click", ["calendar", "countdown", "timer"]),
  makeMeta("cal-world-clock-card", "World Clock Strip", "calendar-time", "Calendar & Time Tools", "Dual-city timezone comparison row with offset shift toggle.", "click", ["calendar", "clock", "timezone"]),
  makeMeta("cal-availability-bar", "Availability Blocks", "calendar-time", "Calendar & Time Tools", "Six-slot hourly availability toggle updating open count live.", "click", ["calendar", "availability", "grid"]),
  makeMeta("cal-agenda-item-row", "Agenda Reminder Row", "calendar-time", "Calendar & Time Tools", "Compact upcoming meeting row with mute and unmute bell toggle.", "click", ["calendar", "agenda", "reminder"]),

  // Storefront & Product UI (10)
  makeMeta("shp-size-matrix-picker", "Size Matrix Picker", "ecommerce-store", "Storefront & Product UI", "Apparel size selector showing active choice and sold-out state.", "click", ["shop", "size", "variant"]),
  makeMeta("shp-variant-swatch-row", "Finish Swatch Row", "ecommerce-store", "Storefront & Product UI", "Material finish color picker updating active option label.", "click", ["shop", "swatch", "variant"]),
  makeMeta("shp-quantity-stepper", "Cart Quantity Control", "ecommerce-store", "Storefront & Product UI", "Quantity stepper computing live line-item subtotal in real time.", "click", ["shop", "cart", "stepper"]),
  makeMeta("shp-promo-code-chip", "Promo Code Toggle", "ecommerce-store", "Storefront & Product UI", "Discount badge card toggling applied coupon and savings readout.", "click", ["shop", "promo", "checkout"]),
  makeMeta("shp-stock-level-bar", "Inventory Status Bar", "ecommerce-store", "Storefront & Product UI", "Stock meter driven by scaleX transitioning to low-inventory tone.", "click", ["shop", "stock", "meter"]),
  makeMeta("shp-shipping-eta-card", "Shipping Speed Card", "ecommerce-store", "Storefront & Product UI", "Standard vs Express delivery toggle comparing ETA and price.", "click", ["shop", "shipping", "eta"]),
  makeMeta("shp-wishlist-heart-row", "Wishlist Save Row", "ecommerce-store", "Storefront & Product UI", "Interactive save-for-later strip incrementing wishlist counter.", "click", ["shop", "wishlist", "favorite"]),
  makeMeta("shp-rating-breakdown", "Review Stars Filter", "ecommerce-store", "Storefront & Product UI", "Clickable star distribution bars filtering product reviews.", "click", ["shop", "reviews", "rating"]),
  makeMeta("shp-bundle-save-toggle", "Bundle Add-On Row", "ecommerce-store", "Storefront & Product UI", "Checkbox accessory add-on highlighting live bundle discount.", "click", ["shop", "bundle", "upsell"]),
  makeMeta("shp-order-track-steps", "Order Tracking Rail", "ecommerce-store", "Storefront & Product UI", "Four-stage fulfillment stepper from Placed through Delivered.", "click", ["shop", "tracking", "order"]),

  // Analytics & Reporting (10)
  makeMeta("anl-period-compare-card", "Period Compare KPI", "analytics-kpis", "Analytics & Reporting", "Timeframe switcher updating active users metric and delta percentage.", "click", ["analytics", "kpi", "period"]),
  makeMeta("anl-funnel-step-bars", "Conversion Funnel", "analytics-kpis", "Analytics & Reporting", "Horizontal scaleX funnel comparing Visits, Trial, and Paid rates.", "click", ["analytics", "funnel", "bars"]),
  makeMeta("anl-cohort-retention-row", "Cohort Retention Grid", "analytics-kpis", "Analytics & Reporting", "Selectable W1–W4 retention intensity tiles with live percentage.", "click", ["analytics", "cohort", "retention"]),
  makeMeta("anl-sparkline-hover-tile", "Interactive Bar Spark", "analytics-kpis", "Analytics & Reporting", "Seven-day clickable bar sparkline showing exact event count.", "click", ["analytics", "sparkline", "chart"]),
  makeMeta("anl-goal-milestone-card", "Quarterly Goal Meter", "analytics-kpis", "Analytics & Reporting", "Target progress bar driven by scaleX with live increment action.", "click", ["analytics", "goal", "progress"]),
  makeMeta("anl-segment-split-bar", "Traffic Source Split", "analytics-kpis", "Analytics & Reporting", "Dual-segment Organic vs Direct bar switching Desktop and Mobile.", "click", ["analytics", "traffic", "segment"]),
  makeMeta("anl-anomaly-flag-chip", "Metric Anomaly Pill", "analytics-kpis", "Analytics & Reporting", "Alert chip flagging a traffic spike with acknowledge reset toggle.", "click", ["analytics", "anomaly", "alert"]),
  makeMeta("anl-report-export-row", "Scheduled Report Row", "analytics-kpis", "Analytics & Reporting", "Digest export row switching CSV and PDF output formats.", "click", ["analytics", "report", "export"]),
  makeMeta("anl-metric-pin-toggle", "Pinned Metric Toggle", "analytics-kpis", "Analytics & Reporting", "Compact KPI strip pinning or unpinning favorite dashboard metrics.", "click", ["analytics", "pin", "metric"]),
  makeMeta("anl-attribution-toggle", "Attribution Model Pill", "analytics-kpis", "Analytics & Reporting", "One-tap attribution switcher cycling First-touch, Last-touch, Linear.", "click", ["analytics", "attribution", "model"]),

  // System Status & Modals (10)
  makeMeta("sys-offline-sync-banner", "Offline Sync Banner", "system-states", "System Status & Modals", "Connectivity indicator toggling synced live and queued offline states.", "click", ["system", "offline", "sync"]),
  makeMeta("sys-cookie-consent-mini", "Mini Consent Strip", "system-states", "System Status & Modals", "Compact cookie preference card with Essential and Accept controls.", "click", ["system", "consent", "privacy"]),
  makeMeta("sys-update-toast-card", "App Update Toast", "system-states", "System Status & Modals", "Version availability toast with interactive Reload and Reset actions.", "click", ["system", "update", "toast"]),
  makeMeta("sys-keyboard-combo-chip", "Keybinding Capture Chip", "system-states", "System Status & Modals", "Inline keybinding strip toggling idle shortcut and listening state.", "click", ["system", "shortcut", "keyboard"]),
  makeMeta("sys-storage-quota-card", "Storage Quota Meter", "system-states", "System Status & Modals", "Disk usage progress bar with instant cache cleanup simulation.", "click", ["system", "storage", "quota"]),
  makeMeta("sys-maintenance-pill", "Maintenance Status Pill", "system-states", "System Status & Modals", "Status badge cycling Scheduled, Active, and Complete maintenance.", "click", ["system", "maintenance", "status"]),
  makeMeta("sys-rate-app-prompt", "Star Rating Prompt", "system-states", "System Status & Modals", "Compact five-star feedback control updating numerical score live.", "click", ["system", "rating", "feedback"]),
  makeMeta("sys-undo-action-toast", "Undo Action Toast", "system-states", "System Status & Modals", "Reversible archive notification toast with live Undo restoration.", "click", ["system", "undo", "toast"]),
  makeMeta("sys-clipboard-status-bar", "Copy Status Pill", "system-states", "System Status & Modals", "Compact token bar switching Ready and Copied confirmation feedback.", "click", ["system", "clipboard", "copy"]),
  makeMeta("sys-confirm-inline-row", "Inline Danger Confirm", "system-states", "System Status & Modals", "Two-step inline delete confirmation preventing accidental clicks.", "click", ["system", "confirm", "danger"]),
];
