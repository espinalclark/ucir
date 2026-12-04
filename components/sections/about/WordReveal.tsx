"use client";

import { useScrollProgress } from "@/lib/hooks/useScrollProgress";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type Props = { text: string; highlight?: string[]; id?: string };

export function WordReveal({ text, highlight = [], id }: Props) {
  const { ref, progress } = useScrollProgress<HTMLHeadingElement>();
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const p = reduced ? 1 : progress;

  return (
    <h2
      ref={ref}
      id={id}
      aria-label={text}
      className="max-w-[22ch] font-display text-[clamp(36px,4.4vw,68px)] font-medium leading-[1.06] tracking-[-0.035em]"
    >
      {words.map((w, i) => {
        const lit = (i + 0.5) / words.length <= p * 1.05;
        const hot = highlight.includes(w.replace(/[.,]/g, ""));
        return (
          <span
            key={i}
            aria-hidden="true"
            className="transition-colors duration-[350ms]"
            style={{ color: lit ? (hot ? "#FF5A1F" : "#F2F3F5") : "#2C2F35" }}
          >
            {w}{" "}
          </span>
        );
      })}
    </h2>
  );
}
