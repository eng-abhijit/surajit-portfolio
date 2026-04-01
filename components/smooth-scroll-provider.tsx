"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    let frameId = 0;
    let destroyed = false;

    const setupLenis = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const { default: Lenis } = await import("lenis");
      if (destroyed) return;

      const lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        touchMultiplier: 1,
        anchors: true
      });

      const raf = (time: number) => {
        lenis.raf(time);
        frameId = window.requestAnimationFrame(raf);
      };

      frameId = window.requestAnimationFrame(raf);

      return () => {
        window.cancelAnimationFrame(frameId);
        lenis.destroy();
      };
    };

    let cleanup: (() => void) | undefined;
    setupLenis()
      .then((teardown) => {
        cleanup = teardown;
      })
      .catch(() => {
        cleanup = undefined;
      });

    return () => {
      destroyed = true;
      if (cleanup) cleanup();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return <>{children}</>;
}
