"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 0 cuando el elemento asoma por abajo, 1 cuando ya subió buena parte.
 * start/span son fracciones de la altura de la pantalla.
 */
export function useScrollProgress<T extends HTMLElement>(start = 0.9, span = 0.55, steps = 50) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, (vh * start - el.getBoundingClientRect().top) / (vh * span)));
      setProgress(Math.round(p * steps) / steps);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [start, span, steps]);

  return { ref, progress };
}
