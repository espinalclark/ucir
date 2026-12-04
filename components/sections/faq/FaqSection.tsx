import { faqs } from "@/content/faq";
import { FaqItem } from "./FaqItem";

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-titulo" className="relative z-10 scroll-mt-24 overflow-hidden bg-bg">
      {/* Brillo violeta de fondo (en la fase 10 pasa al fondo global) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[35%] top-[15%] h-[75%] w-[45%] bg-[radial-gradient(closest-side,rgba(90,60,140,.22),transparent)] blur-[70px]" />
        <div className="absolute -right-[5%] top-0 h-[60%] w-[30%] bg-[radial-gradient(closest-side,rgba(70,60,130,.18),transparent)] blur-[70px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-6 pb-30 pt-24 md:px-8">
        <h2
          id="faq-titulo"
          className="mb-12 text-center font-display text-[clamp(22px,1.6vw,26px)] font-medium tracking-[-0.015em] text-fg"
        >
          Preguntas frecuentes
        </h2>

        <div className="flex flex-col gap-3.5">
          {faqs.map((f) => (
            <FaqItem key={f.q} item={f} />
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
