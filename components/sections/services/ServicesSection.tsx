"use client";

import { services } from "@/content/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStackedCards } from "@/lib/hooks/useStackedCards";
import { ServiceTabs } from "./ServiceTabs";
import { StackedCard } from "./StackedCard";

const ids = services.map((s) => s.id);

export function ServicesSection() {
  const { tabsRef, markers, cards, shades, top, active, out, goTo } = useStackedCards(ids);

  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="relative z-10 bg-bg">
      <div className="mx-auto max-w-[1640px] px-4 pb-16 pt-40 md:px-8">
        <Eyebrow className="text-center">Servicios</Eyebrow>
        <h2
          id="servicios-titulo"
          className="mx-auto mt-5 max-w-[18ch] text-center font-display text-[clamp(34px,3.6vw,54px)] font-medium leading-[1.06] tracking-[-0.028em]"
        >
          Cinco operaciones. Un mismo estándar de evidencia.
        </h2>

        <ServiceTabs tabsRef={tabsRef} active={active} out={out} onSelect={goTo} />

        <div className="mt-2 flex flex-col pb-[120px]">
          {services.map((s, i) => (
            <div key={s.id} className="contents">
              <div id={`servicio-${s.id}`} ref={(el) => { markers.current[i] = el; }} aria-hidden="true" className="h-0" />
              <StackedCard
                service={s}
                active={active === i}
                top={top}
                cardRef={(el) => { cards.current[i] = el; }}
                shadeRef={(el) => { shades.current[i] = el; }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
