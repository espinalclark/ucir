"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { EscudoIcon } from "@/components/ui/icons/UiIcons";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { site } from "@/content/site";
import { useIsClient } from "@/lib/hooks/useIsClient";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const isClient = useIsClient();


  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = root.current;
      if (!el) return;
      const h = el.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));

      el.style.opacity = String(1 - p);
      el.style.transform = `scale(${1 - 0.04 * p})`;
      el.style.visibility = p >= 1 ? "hidden" : "visible";

      if (content.current) {
        content.current.style.opacity = String(Math.max(0, 1 - p * 1.6));
        content.current.style.transform = `translateY(${-48 * p}px)`;
      }

      const v = video.current;
      if (v) {
        if (reduced || p >= 1) {
          if (!v.paused) v.pause();
        } else if (v.paused) {
          v.play().catch(() => {});
        }
      }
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
  }, [reduced]);

  return (
    <section
      id="top"
      ref={root}
      className="sticky top-0 z-0 flex h-dvh min-h-[720px] flex-col items-center justify-end overflow-hidden px-6 pb-[15vh] text-center will-change-[opacity,transform]"
    >
      {/* Fondo: imagen fija en el servidor, video solo en el navegador */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-bg bg-cover bg-center"
        style={{ backgroundImage: `url(${site.heroPoster})` }}
      >
        {isClient && (
          <video
            ref={video}
            src={site.heroVideo}
            poster={site.heroPoster}
            muted
            loop
            playsInline
            autoPlay={!reduced}
            preload="auto"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,4,7,.75)_0%,rgba(4,4,7,.15)_30%,rgba(4,4,7,.35)_62%,rgba(4,4,7,.92)_88%,#040407_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_45%,transparent_40%,rgba(4,4,7,.7)_100%)]" />
      </div>

      {/* Contenido */}
      <div ref={content} className="relative flex flex-col items-center gap-8 will-change-[opacity,transform]">
        <h1 className="max-w-[20ch] font-display text-[clamp(34px,3.4vw,52px)] font-medium leading-[1.12] tracking-[-0.03em] text-fg [text-shadow:0_2px_24px_rgba(0,0,0,.5)]">
          {site.headline}
        </h1>
        <Button href="#contacto" icon={<EscudoIcon className="size-[18px]" />}>
          Solicitar evaluación
        </Button>
      </div>

      {/* Indicador de scroll */}
      <div aria-hidden="true" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Desliza</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_1.8s_var(--ease-out-expo)_infinite] bg-fg" />
        </span>
      </div>
    </section>
  );
}
