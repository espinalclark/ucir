"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ChevronAbajoIcon, EscudoIcon, CerrarIcon } from "@/components/ui/icons/UiIcons";
import { MegaMenu } from "./MegaMenu";
import { cn } from "@/lib/utils";

type Open = null | "services" | "mobile";

const linkCls =
  "flex min-h-11 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:text-accent";

const links = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Equipo", href: "#equipo" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState<Open>(null);
  const [hidden, setHidden] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  // Se oculta cuando la fila de íconos de Servicios queda fija arriba (fase 4)
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const tabs = document.querySelector<HTMLElement>("[data-services-nav]");
      const section = document.getElementById("servicios");
      if (!tabs || !section) return setHidden(false);
      const t = tabs.getBoundingClientRect();
      const s = section.getBoundingClientRect();
      setHidden(t.top <= 14 && s.bottom > 260 && tabs.dataset.out !== "true");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { if (hidden) setOpen(null); }, [hidden]);

  // Cerrar con Esc o clic afuera
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const onDown = (e: PointerEvent) => {
      if (shell.current && !shell.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);

  const toggle = (v: Exclude<Open, null>) => setOpen((o) => (o === v ? null : v));
  const close = () => setOpen(null);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <div
        ref={shell}
        className={cn(
          "pointer-events-auto w-full max-w-[860px] overflow-hidden rounded-[32px] border border-white/12 shadow-[0_10px_40px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl transition duration-[400ms] ease-out-expo",
          open ? "bg-[rgba(8,8,10,.92)]" : "bg-[rgba(8,8,10,.72)]",
          hidden && "pointer-events-none -translate-y-6 opacity-0",
        )}
      >
        <nav aria-label="Principal" className="flex items-center justify-between gap-4 py-2.5 pl-5 pr-3 md:pl-6">
          <Link href="#top" aria-label="UCIR, inicio" className="flex min-h-11 items-center" onClick={close}>
            <Logo variant="mark" className="size-8" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <button
              type="button"
              aria-expanded={open === "services"}
              aria-controls="menu-servicios"
              onClick={() => toggle("services")}
              className={cn(linkCls, "cursor-pointer")}
            >
              Servicios
              <ChevronAbajoIcon className={cn("size-3 transition-transform duration-300", open === "services" && "rotate-180")} />
            </button>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls} onClick={close}>{l.label}</Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Link href="#contacto" className={cn(linkCls, "rounded-full px-4")} onClick={close}>
              <EscudoIcon className="size-4" />
              Contacto
            </Link>
            <button
              type="button"
              aria-label={open === "mobile" ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open === "mobile"}
              onClick={() => toggle("mobile")}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-fg md:hidden"
            >
              {open === "mobile" ? (
                <CerrarIcon className="size-5" />
              ) : (
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h10" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {open === "services" && <MegaMenu onNavigate={close} />}

        {open === "mobile" && (
          <div className="animate-[menu-in_.35s_var(--ease-out-expo)] border-t border-white/10 md:hidden">
            <MegaMenu onNavigate={close} />
            <div className="flex flex-col border-t border-white/10 px-6 py-3">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={linkCls} onClick={close}>{l.label}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
