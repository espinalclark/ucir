"use client";

import { useEffect, useRef } from "react";
import { SmokeEngine } from "@/lib/fluid/simulation";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const INTERACTIVE = "a,button,input,textarea,select,label,summary,[role=button]";

export function SmokeBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !canvas.current) return;
    const engine = new SmokeEngine(canvas.current);

    const onMove = (e: PointerEvent) => engine.pointer(e.clientX, e.clientY);
    const onOut = (e: PointerEvent) => { if (!e.relatedTarget) engine.leave(); };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(INTERACTIVE)) return; // no cambia nivel en botones/enlaces
      engine.click(e.clientX, e.clientY);
    };
    const onVisibility = () => (document.hidden ? engine.stop() : engine.start());

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    window.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibility);
    engine.start();

    return () => {
      engine.stop();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-bg">
      <div className="absolute left-[20%] top-[5%] h-[70%] w-[30%] bg-[radial-gradient(closest-side,rgba(60,50,95,.22),transparent)] blur-[70px]" />
      <div className="absolute right-[12%] top-[20%] h-[75%] w-[30%] bg-[radial-gradient(closest-side,rgba(70,55,115,.2),transparent)] blur-[80px]" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full mix-blend-screen blur-[14px] saturate-[1.25] contrast-[1.1]" />
    </div>
  );
}
