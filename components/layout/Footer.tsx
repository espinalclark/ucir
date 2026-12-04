import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/ui/Logo";
import { LinkedinIcon, GithubIcon } from "@/components/ui/icons/SocialIcons";
import { CorreoIcon } from "@/components/ui/icons/UiIcons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

const WINE = "#C7304F";
const head = "mb-1.5 font-mono text-xs uppercase tracking-[0.12em] text-subtle";
const link = "w-fit text-[15px] text-[#C9CDD3] transition-colors duration-200 hover:text-[var(--c)] focus-visible:text-[var(--c)]";
const social =
  "flex size-10 items-center justify-center rounded-lg border border-white/15 text-fg transition duration-200 hover:border-[var(--c)] hover:text-[var(--c)] hover:shadow-[0_0_14px_rgba(199,48,79,.4)]";

const c = (color: string) => ({ "--c": color }) as CSSProperties;

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: site.socials.github, label: "GitHub", Icon: GithubIcon },
  ].filter((s) => s.href && s.href !== "#");

  return (
    <footer id="contacto" className="relative z-10 scroll-mt-24 overflow-hidden bg-bg px-4 pb-12 pt-24 md:px-6">
      {/* Haz de luz azul */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-44 left-1/2 h-[900px] w-[720px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(45,120,255,.55),rgba(30,80,200,.18)_55%,transparent)] blur-[50px]" />

      <div className="relative mx-auto max-w-[1240px] rounded-[18px] border border-white/12 bg-[rgba(5,5,8,.6)] backdrop-blur-[2px]">
        {/* Marca + formulario */}
        <div className="grid gap-12 px-6 py-12 md:px-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-6">
            <Link href="#top" aria-label="UCIR, inicio" className="w-fit">
              <Logo className="h-12 w-auto" />
            </Link>
            <p className="font-mono text-xs tracking-[0.08em] text-subtle">{site.tagline.toUpperCase()}</p>
            <h2 className="mt-4 font-display text-[clamp(26px,2.4vw,34px)] font-medium leading-[1.15] tracking-[-0.025em]">
              Define el alcance. Nosotros definimos la ruta.
            </h2>
            <p className="text-muted">Cuéntanos qué quieres evaluar y te respondemos para coordinar el scoping.</p>
            <a href={`mailto:${site.email}`} className="w-fit font-mono text-sm text-fg underline underline-offset-4 hover:text-accent">
              {site.email}
            </a>
          </div>
          <ContactForm />
        </div>

        {/* Enlaces */}
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-8 border-t border-white/10 px-6 py-10 sm:grid-cols-3 md:px-10">
          <div className="flex flex-col gap-3">
            <p className={head}>Servicios</p>
            {services.map((s) => (
              <Link key={s.id} href={`#servicio-${s.id}`} className={link} style={c(s.color)}>{s.title}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className={head}>Empresa</p>
            <Link href="#nosotros" className={link} style={c(WINE)}>Nosotros</Link>
            <Link href="#equipo" className={link} style={c(WINE)}>Equipo</Link>
            <Link href="#faq" className={link} style={c(WINE)}>Preguntas frecuentes</Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className={head}>Legal</p>
            <Link href="/privacidad" className={link} style={c(WINE)}>Aviso de privacidad</Link>
            <Link href="/terminos" className={link} style={c(WINE)}>Términos y condiciones</Link>
          </div>
        </nav>

        {/* Redes + copyright */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 px-6 py-7 md:px-10">
          <div className="flex gap-2.5">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={social} style={c(WINE)}>
                <Icon className="size-[18px]" />
              </a>
            ))}
            <a href={`mailto:${site.email}`} aria-label="Correo" className={social} style={c(WINE)}>
              <CorreoIcon className="size-[18px]" />
            </a>
          </div>
          <p className="font-mono text-xs tracking-[0.04em] text-muted">
            © {year} UCIR. Pruebas realizadas solo con autorización escrita.
          </p>
        </div>
      </div>
    </footer>
  );
}
