import Link from "next/link";
import type { Service } from "@/content/services";
import { NodeGraph } from "./illustrations/NodeGraph";
import { IsoGrid } from "./illustrations/IsoGrid";
import { BarChart } from "./illustrations/BarChart";

const illustrations = [NodeGraph, IsoGrid, BarChart];

type Props = {
  service: Service;
  active: boolean;
  top: number;
  cardRef: (el: HTMLElement | null) => void;
  shadeRef: (el: HTMLDivElement | null) => void;
};

export function StackedCard({ service: s, active, top, cardRef, shadeRef }: Props) {
  return (
    <article
      ref={cardRef}
      aria-labelledby={`titulo-${s.id}`}
      style={{
        top,
        borderColor: active ? `rgb(${s.rgb} / .85)` : "rgba(255,255,255,.09)",
        background: active
          ? `linear-gradient(180deg, rgb(${s.rgb} / .42) 0%, rgb(${s.rgb} / .16) 55%, rgb(${s.rgb} / .06) 100%), #0B0C0E`
          : "linear-gradient(180deg,#18191C 0%,#0E0F11 100%), #0E0F11",
      }}
      className="sticky mb-7 flex min-h-[270px] origin-top flex-wrap overflow-hidden rounded-[14px] border transition-[background,border-color] duration-150 [isolation:isolate] will-change-transform"
    >
      <div ref={shadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-[#060608] opacity-0" />

      <div className="flex min-w-0 flex-[1.15_1_300px] flex-col gap-3 px-7 py-6">
        <span className="text-xs font-medium uppercase tracking-[0.22em]" style={{ color: s.color }}>
          {s.code} {s.name}
        </span>
        <h3 id={`titulo-${s.id}`} className="mt-1.5 font-display text-[25px] font-medium leading-tight tracking-[-0.035em] text-fg">
          {s.title}
        </h3>
        <p className="max-w-[38ch] text-sm text-muted">{s.lead}</p>
        <Link
          href="#contacto"
          className="mt-auto inline-flex min-h-11 items-center gap-3 pt-4 text-xs font-medium uppercase tracking-[0.16em] text-fg transition-colors hover:text-[var(--c)]"
          style={{ "--c": s.color } as React.CSSProperties}
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-fg text-[11px] text-bg">→</span>
          Cotizar este servicio
        </Link>
      </div>

      {s.focus.map((text, j) => {
        const Illustration = illustrations[j];
        return (
          <div key={j} className="flex min-w-0 flex-[1_1_220px] flex-col justify-between gap-6 border-l border-white/[.06] px-5 pb-6 pt-5">
            <div className="flex h-[120px] items-center justify-center">
              <Illustration color={s.color} rgb={s.rgb} />
            </div>
            <p className="text-sm leading-relaxed text-muted">{text}</p>
          </div>
        );
      })}
    </article>
  );
}
