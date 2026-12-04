"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type Line = { text: string; color: string };
type Props = { title: string; lines: Line[] };

const PAUSE = 18;   // ticks de pausa al terminar cada línea
const RESTART = 70; // ticks antes de volver a empezar
const TICK = 40;    // ms por letra

export function Terminal({ title, lines }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const total = lines.reduce((n, l) => n + l.text.length + PAUSE, 0);

  // Solo escribe cuando la consola está en pantalla
  useEffect(() => {
    if (reduced || !box.current) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setTick((t) => t + 1), TICK);
    });
    io.observe(box.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [reduced]);

  const pos = reduced ? Infinity : tick % (total + RESTART);
  const shown: { text: string; color: string; cursor: boolean }[] = [];
  let acc = 0;
  for (let k = 0; k < lines.length; k++) {
    const l = lines[k];
    if (pos - acc <= 0) break;
    const typing = pos - acc < l.text.length + PAUSE;
    shown.push({
      text: l.text.slice(0, Math.max(0, Math.min(l.text.length, pos - acc))),
      color: l.color,
      cursor: !reduced && (typing || k === lines.length - 1),
    });
    acc += l.text.length + PAUSE;
    if (typing) break;
  }

  return (
    <div
      ref={box}
      className="min-w-0 flex-[1_1_420px] overflow-hidden rounded-[14px] border border-white/10 bg-[linear-gradient(180deg,#0E0F13,#08090B)] shadow-[0_30px_80px_rgba(0,0,0,.5)]"
    >
      <div className="flex items-center gap-2 border-b border-white/[.07] px-4 py-3">
        <span className="size-[9px] rounded-full bg-[#2A2D33]" />
        <span className="size-[9px] rounded-full bg-[#2A2D33]" />
        <span className="size-[9px] rounded-full bg-[#2A2D33]" />
        <span className="ml-2.5 font-mono text-[11px] tracking-[0.08em] text-subtle">{title}</span>
      </div>

      {/* Texto completo para lectores de pantalla; la animación es solo visual */}
      <ul className="sr-only">
        {lines.map((l) => <li key={l.text}>{l.text}</li>)}
      </ul>

      <div aria-hidden="true" className="min-h-[230px] px-[22px] pb-6 pt-5 font-mono text-[13.5px] leading-[1.9]">
        {shown.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap" style={{ color: l.color }}>
            {l.text}
            {l.cursor && <span className="caret text-accent">▍</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
