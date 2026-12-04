import Image from "next/image";
import type { Member } from "@/content/team";
import { PersonaIcon } from "@/components/ui/icons/UiIcons";
import { LinkedinIcon } from "@/components/ui/icons/SocialIcons";
import { cn } from "@/lib/utils";

type Props = { m: Member; index: number; active: boolean; onSelect: () => void };

export function TeamPanel({ m, index, active, onSelect }: Props) {
  const n = String(index + 1).padStart(2, "0");

  return (
    <article
      onMouseEnter={onSelect}
      className={cn(
        "group relative min-h-[480px] min-w-0 overflow-hidden rounded-[18px] border bg-surface transition-[flex,border-color,box-shadow] duration-700 ease-out-expo md:min-h-0",
        active ? "md:flex-[3_1_0]" : "md:flex-[1_1_0]",
      )}
      style={{
        borderColor: active ? `rgb(${m.rgb} / .7)` : "rgba(255,255,255,.08)",
        boxShadow: active ? `0 0 40px rgb(${m.rgb} / .18)` : "none",
      }}
    >
      {/* Foto */}
      <div
        className={cn(
          "absolute inset-0 transition duration-1000 ease-out-expo",
          active ? "scale-[1.04] grayscale-0 brightness-100" : "grayscale brightness-[.55]",
        )}
      >
        {m.photo ? (
          <Image
            src={m.photo}
            alt={`${m.name}, ${m.role}`}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-[50%_25%]"
            priority={index === 0}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(160deg,#20232A,#0D0E11_70%)]">
            <PersonaIcon className="size-36 text-white/15" />
          </div>
        )}
      </div>

      {/* Oscurecido inferior y brillo del color del socio */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,6,0)_35%,rgba(5,5,6,.6)_62%,rgba(5,5,6,.96)_100%)]" />
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 transition-opacity duration-700", active ? "opacity-100" : "opacity-0")}
        style={{ background: `radial-gradient(70% 55% at 30% 100%, rgb(${m.rgb} / .32), transparent 70%)` }}
      />

      {/* Botón que cubre el panel: teclado, clic y táctil */}
      <button
        type="button"
        onClick={onSelect}
        onFocus={onSelect}
        aria-expanded={active}
        aria-label={`Ver perfil de ${m.name}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[18px]"
      />

      <span
        className="absolute left-5 top-4 z-20 font-mono text-xs tracking-[0.1em] transition-colors"
        style={{ color: active ? m.color : "#9BA0A8" }}
      >
        {n}
      </span>

      {/* Contenido abierto: siempre en celular, solo el activo en escritorio */}
      <div
        key={active ? "on" : "off"}
        className={cn(
          "absolute inset-x-7 bottom-7 z-20 flex flex-col gap-2.5",
          active ? "animate-[rise_.6s_var(--ease-out-expo)_both]" : "md:hidden",
        )}
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: m.color }}>{m.role}</span>
        <h3 className="font-display text-[clamp(28px,2.6vw,40px)] font-medium leading-[1.05] tracking-[-0.03em] text-fg">{m.name}</h3>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-[#C9CDD3]">{m.bio}</p>

        <ul aria-label="Certificaciones" className="mt-2 flex flex-wrap gap-2">
          {m.certs.map((c) => {
            const chip = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#E4E6EA]";
            const style = { borderColor: `rgb(${m.rgb} / .55)` };
            return (
              <li key={c.name}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className={cn(chip, "relative z-30 hover:text-white")} style={style} title={`${c.name} · ${c.issuer}`}>
                    {c.name} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className={chip} style={style} title={`${c.name} · ${c.issuer}`}>{c.name}</span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{m.skills.join(" · ")}</p>

        {m.linkedin && (
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-30 mt-1 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fg hover:text-[var(--c)]"
            style={{ "--c": m.color } as React.CSSProperties}
          >
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
        )}
      </div>

      {/* Nombre vertical cuando está cerrado (solo escritorio) */}
      {!active && (
        <div className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 rotate-180 items-center gap-3.5 whitespace-nowrap [writing-mode:vertical-rl] md:flex">
          <span className="font-display text-[22px] font-medium tracking-[-0.01em] text-[#D6D9DE]">{m.name}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: m.color }}>{m.role}</span>
        </div>
      )}
    </article>
  );
}
