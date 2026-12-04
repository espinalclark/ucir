import { about } from "@/content/about";
import { Container } from "@/components/ui/Container";
import { WordReveal } from "./WordReveal";
import { Terminal } from "./Terminal";
import { Principles } from "./Principles";

export function AboutSection() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="relative z-10 scroll-mt-24 bg-bg">
      <Container className="pb-10 pt-36">
        <div className="mb-8 flex items-center gap-3.5">
          <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_#FF5A1F]" />
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{about.eyebrow}</p>
        </div>

        <WordReveal id="nosotros-titulo" text={about.statement} highlight={about.highlight} />

        <div className="mt-20 flex flex-wrap items-stretch gap-10">
          <p className="min-w-0 max-w-[50ch] flex-[1_1_420px] text-[19px] leading-relaxed text-muted">
            {about.paragraph}
          </p>
          <Terminal title={about.terminal.title} lines={about.terminal.lines} />
        </div>

        <Principles items={about.principles} />
      </Container>
    </section>
  );
}
