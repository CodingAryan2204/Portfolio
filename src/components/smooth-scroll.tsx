"use client";

import { ReactLenis } from "lenis/react";

/** Buttery smooth scrolling (Lenis) — also smooths in-page #anchor links. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -80 } }}>
      {children}
    </ReactLenis>
  );
}
