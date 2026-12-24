"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ObserverCallback = (entry: IntersectionObserverEntry) => void;

const callbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (sharedObserver) return sharedObserver;

  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const cb = callbacks.get(entry.target);
        if (cb) cb(entry);
      }
    },
    { rootMargin: "220px 0px" },
  );
  return sharedObserver;
}

interface ViewportStageProps {
  children: ReactNode;
  className?: string;
  /** Once mounted near the viewport, stays mounted to preserve local interactive state. */
  mountOnce?: boolean;
  /** Fallback shown before the card first scrolls near the viewport. */
  fallback?: ReactNode;
}

/**
 * Shares a single IntersectionObserver across all 108 catalog cards.
 * - Defers mounting interactive preview trees until scrolled within 220px.
 * - Toggles `data-fx-paused="true"` whenever off-screen so infinite CSS
 *   keyframes pause automatically at the compositor level.
 */
export function ViewportStage({
  children,
  className,
  mountOnce = true,
  fallback,
}: ViewportStageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getSharedObserver();
    if (!observer) {
      queueMicrotask(() => {
        setMounted(true);
        setVisible(true);
      });
      return;
    }

    callbacks.set(el, (entry) => {
      const inView = entry.isIntersecting;
      setVisible(inView);
      if (inView) {
        setMounted(true);
      } else if (!mountOnce) {
        setMounted(false);
      }
    });

    observer.observe(el);
    return () => {
      observer.unobserve(el);
      callbacks.delete(el);
    };
  }, [mountOnce]);

  return (
    <div
      ref={ref}
      data-fx-paused={visible ? "false" : "true"}
      className={className}
    >
      {mounted ? children : (fallback ?? null)}
    </div>
  );
}
