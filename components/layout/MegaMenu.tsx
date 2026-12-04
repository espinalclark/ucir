"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { services } from "@/content/services";
import { serviceIcons } from "@/components/ui/icons/ServiceIcons";
import { SERVICE_EVENT } from "@/lib/utils";

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div
      id="menu-servicios"
      className="grid animate-[menu-in_.35s_var(--ease-out-expo)] grid-cols-2 gap-x-3 gap-y-5 border-t border-white/10 px-5 pb-6 pt-5 sm:grid-cols-3"
    >
      {services.map((s) => {
        const Icon = serviceIcons[s.id];
        return (
          <Link
            key={s.id}
            href={`#servicio-${s.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate();
              window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: s.id }));
            }}
            style={{ "--c": s.color, "--cg": `rgb(${s.rgb} / .55)` } as CSSProperties}
            className="group flex flex-col items-center gap-2 p-2.5 text-center outline-none"
          >
            <span className="mb-1.5 flex size-8 items-center justify-center rounded-[9px] border border-white/20 bg-gradient-to-b from-[#22252B] to-[#121418] text-[#D9DCE1] transition duration-300 group-hover:border-[var(--c)] group-hover:text-[var(--c)] group-hover:shadow-[0_0_14px_var(--cg)] group-focus-visible:border-[var(--c)] group-focus-visible:text-[var(--c)]">
              <Icon className="size-4" />
            </span>
            <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-fg transition-colors duration-300 group-hover:text-[var(--c)] group-focus-visible:text-[var(--c)]">
              {s.name}
            </span>
            <span className="text-[13px] leading-snug text-muted transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
              {s.sub}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
