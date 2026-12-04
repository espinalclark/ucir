import { why, reasons } from "@/content/reasons";
import { Globe } from "./DotGlobe";
import { ReasonCard } from "./ReasonCard";

export function WhySection() {
  return (
    <section id="porque" aria-labelledby="porque-titulo" className="relative z-10 overflow-hidden bg-bg px-6 pb-30 pt-24 text-center">
      {/* Brillos de fondo (en la fase 10 pasan al fondo global) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[22%] top-0 h-[70%] w-[22%] bg-[radial-gradient(closest-side,rgba(60,50,90,.22),transparent)] blur-[60px]" />
        <div className="absolute right-[18%] top-[10%] h-[80%] w-[26%] bg-[radial-gradient(closest-side,rgba(70,55,110,.22),transparent)] blur-[70px]" />
      </div>

      <div className="relative mx-auto max-w-[1720px]">
        <p className="mb-6 text-[15px] uppercase tracking-[0.2em] text-[#E4E6EA]">{why.eyebrow}</p>
        <h2
          id="porque-titulo"
          className="mx-auto max-w-[21ch] font-display text-[clamp(26px,2.1vw,32px)] font-medium leading-[1.16] tracking-[-0.03em] text-fg"
        >
          {why.title}
        </h2>

        <Globe src={why.video} poster={why.poster} label="Globo terrestre girando que representa la superficie de ataque" />

        <p className="mx-auto mt-12 max-w-[78ch] text-base leading-normal text-muted">
          {why.intro.before}
          <span className="text-fg">{why.intro.highlight}</span>
          {why.intro.after}
        </p>

        <div className="mt-11 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {reasons.map((r) => (
            <ReasonCard key={r.title} title={r.title} text={r.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
