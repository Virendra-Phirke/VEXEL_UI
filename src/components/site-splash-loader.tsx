"use client";

import { useEffect, useState } from "react";
import { VexelLoader } from "@/components/vexel-loader";

const SPLASH_DURATION_MS = 1050;

/**
 * Lightweight initial page reveal curtain running purely on GPU CSS keyframes.
 * Never replays during client-side route navigation, clears automatically after ~1s,
 * and skips immediately when reduced motion is enabled.
 */
export function SiteSplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "reduced";

    const delay = reduced ? 0 : SPLASH_DURATION_MS;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="vx-splash-curtain fixed inset-0 z-[90] flex items-center justify-center bg-background"
    >
      {/* Subtle darkroom dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative">
        <VexelLoader label="Calibrating workspace" />
      </div>
    </div>
  );
}
