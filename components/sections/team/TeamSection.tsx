"use client";

import { useState } from "react";
import { team } from "@/content/team";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TeamPanel } from "./TeamPanel";

export function TeamSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="equipo" aria-labelledby="equipo-titulo" className="relative z-10 scroll-mt-24 bg-bg">
      <div className="mx-auto max-w-[1320px] px-6 pb-32 pt-24 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Equipo</Eyebrow>
            <h2
              id="equipo-titulo"
              className="mt-5 max-w-[18ch] font-display text-[clamp(34px,3.6vw,54px)] font-medium leading-[1.06] tracking-[-0.028em]"
            >
              Los socios detrás de UCIR.
            </h2>
          </div>
          <p className="hidden font-mono text-xs tracking-[0.08em] text-subtle md:block">
            ← Pasa el cursor para conocer a cada uno →
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-3 md:h-[560px] md:flex-row">
          {team.map((m, i) => (
            <TeamPanel key={m.id} m={m} index={i} active={active === i} onSelect={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
