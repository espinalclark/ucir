"use client";

import { useId, useState } from "react";
import type { Faq } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqItem({ item }: { item: Faq }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div
      className={cn(
        "rounded-xl border bg-[rgba(10,10,14,.55)] transition-colors duration-300",
        open ? "border-white/25" : "border-white/[.14] hover:border-white/25",
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-6 px-5 py-[18px] text-left text-base font-medium text-fg"
        >
          <span>{item.q}</span>
          <svg
            viewBox="0 0 10 10"
            aria-hidden="true"
            className={cn("size-3 flex-none transition-transform duration-300 ease-out-expo", !open && "rotate-180")}
          >
            <path d="M2 6.5 5 3.5 8 6.5" fill="none" stroke="#ECEDEF" strokeWidth={1.4} />
          </svg>
        </button>
      </h3>

      {/* grid-rows 0fr → 1fr anima la altura sin medir nada */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out-expo",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="-mt-1 max-w-[110ch] px-5 pb-5 text-sm leading-relaxed text-[#8E939B]">{item.a}</p>
        </div>
      </div>
    </div>
  );
}
