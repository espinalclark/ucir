"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { scrollToY, SERVICE_EVENT } from "@/lib/utils";

const STEP_Y = 11;      // cuánto sube cada tarjeta de atrás (px)
const STEP_SCALE = 0.022; // cuánto se encoge
const MAX_DEPTH = 3;    // bordes visibles detrás
const GAP_BELOW_TABS = 64;

export function useStackedCards(ids: string[]) {
  const count = ids.length;
  const tabsRef = useRef<HTMLDivElement>(null);
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const topRef = useRef(150);

  const [top, setTop] = useState(150);
  const [active, setActive] = useState(-1);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const tabs = tabsRef.current;
      if (!tabs) return;

      const T = Math.round(12 + tabs.offsetHeight + GAP_BELOW_TABS);
      if (T !== topRef.current) { topRef.current = T; setTop(T); }

      const raw = markers.current.map((m) => (m ? m.getBoundingClientRect().top : Infinity));
      let a = -1;

      for (let i = 0; i < count; i++) {
        const card = cards.current[i];
        const H = card?.offsetHeight || 300;
        let d = 0;
        for (let j = i + 1; j < count; j++) d += Math.max(0, Math.min(1, (T + H - raw[j]) / H));
        const dd = Math.min(d, MAX_DEPTH);
        if (card) card.style.transform = `translateY(${(-STEP_Y * dd).toFixed(2)}px) scale(${(1 - STEP_SCALE * dd).toFixed(4)})`;
        const shade = shades.current[i];
        if (shade) shade.style.opacity = Math.min(0.9, 0.6 * d).toFixed(3);
        if (raw[i] <= T + Math.min(160, H * 0.4)) a = i;
      }

      const last = cards.current[count - 1];
      setActive(a);
      setOut(last ? last.getBoundingClientRect().top < T - 6 : false);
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
  }, [count]);

  const goTo = useCallback((i: number) => {
    const m = markers.current[i];
    if (!m) return;
    scrollToY(m.getBoundingClientRect().top + window.scrollY - topRef.current);
  }, []);

  // El menú principal pide ir a un servicio
  useEffect(() => {
    const onService = (e: Event) => {
      const i = ids.indexOf((e as CustomEvent<string>).detail);
      if (i >= 0) goTo(i);
    };
    window.addEventListener(SERVICE_EVENT, onService);
    return () => window.removeEventListener(SERVICE_EVENT, onService);
  }, [ids, goTo]);

  return { tabsRef, markers, cards, shades, top, active, out, goTo };
}
