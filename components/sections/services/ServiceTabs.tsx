"use client";

import type { CSSProperties, Ref } from "react";
import { services } from "@/content/services";
import { serviceIcons } from "@/components/ui/icons/ServiceIcons";
import { cn } from "@/lib/utils";

type Props = { tabsRef: Ref<HTMLDivElement>; active: number; out: boolean; onSelect: (i: number) => void };

export function ServiceTabs({ tabsRef, active, out, onSelect }: Props) {
  return (
    <div
      ref={tabsRef}
      data-services-nav=""
      data-out={out ? "true" : "false"}
      className="pointer-events-none sticky top-3 z-[60] mt-14 flex justify-center"
    >
      <nav
        aria-label="Servicios"
        className={cn(
          "pointer-events-auto flex flex-wrap justify-center gap-x-7 gap-y-2.5 px-7 py-2.5 transition duration-300",
          out && "pointer-events-none -translate-y-4 opacity-0",
        )}
      >
        {services.map((s, i) => {
          const Icon = serviceIcons[s.id];
          const on = active === i;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={on ? "true" : undefined}
              style={{ "--c": s.color, "--rgb": s.rgb } as CSSProperties}
              className="flex min-w-14 cursor-pointer flex-col items-center gap-2"
            >
              <span
                className={cn(
                  "flex size-[54px] items-center justify-center rounded-2xl border transition duration-150",
                  on
                    ? "border-[rgb(var(--rgb)/.8)] bg-[linear-gradient(180deg,rgb(var(--rgb)/.4),rgb(var(--rgb)/.12))] text-[var(--c)] shadow-[0_0_32px_rgb(var(--rgb)/.85),0_0_8px_rgb(var(--rgb)/.6)]"
                    : "border-white/15 bg-[linear-gradient(180deg,#1B1C20,#0C0D0F)] text-[#C9CDD3]",
                )}
              >
                <Icon className="size-[22px]" />
              </span>
              <span className={cn("text-xs font-medium transition-colors duration-150", on ? "text-[var(--c)]" : "text-muted")}>
                {s.name}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
