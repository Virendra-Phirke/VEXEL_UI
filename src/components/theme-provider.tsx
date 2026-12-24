"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/theme-store";
import { ThemeCustomizer } from "@/components/theme-customizer";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useThemeStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <>
      {children}
      <ThemeCustomizer />
    </>
  );
}
