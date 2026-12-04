"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/** Deja Lenis en window.lenis para que scrollToY (lib/utils) lo use */
function ExposeLenis() {
  const lenis = useLenis();
  useEffect(() => {
    (window as unknown as { lenis?: unknown }).lenis = lenis ?? undefined;
    return () => { (window as unknown as { lenis?: unknown }).lenis = undefined; };
  }, [lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1 }}>
      <ExposeLenis />
      {children}
    </ReactLenis>
  );
}
