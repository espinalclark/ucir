"use client";

import Script from "next/script";
import { useState } from "react";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "ok" | "error";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const field =
  "w-full rounded-xl border border-white/12 bg-[#08090B] px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none aria-[invalid=true]:border-blood";
const label = "mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    setFields({});
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data = (await res.json()) as { ok: boolean; error?: string; fields?: Record<string, string> };
      if (data.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
        setError(data.error ?? "Algo salió mal.");
        setFields(data.fields ?? {});
      }
    } catch {
      setStatus("error");
      setError("Sin conexión. Intenta de nuevo.");
    } finally {
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="rounded-2xl border border-white/12 bg-[#08090B] p-8">
        <p className="font-display text-2xl font-medium text-fg">Mensaje recibido.</p>
        <p className="mt-2 text-muted">Te responderemos pronto para coordinar el alcance.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-accent">
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const err = (k: string) => fields[k];

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />}

      <div>
        <label htmlFor="cf-name" className={label}>Nombre</label>
        <input id="cf-name" name="name" autoComplete="name" required maxLength={80} className={field}
          aria-invalid={!!err("name")} aria-describedby={err("name") ? "cf-name-err" : undefined} />
        {err("name") && <p id="cf-name-err" className="mt-1.5 text-xs text-blood">{err("name")}</p>}
      </div>

      <div>
        <label htmlFor="cf-email" className={label}>Correo</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={160} className={field}
          aria-invalid={!!err("email")} aria-describedby={err("email") ? "cf-email-err" : undefined} />
        {err("email") && <p id="cf-email-err" className="mt-1.5 text-xs text-blood">{err("email")}</p>}
      </div>

      <div>
        <label htmlFor="cf-company" className={label}>Empresa <span className="normal-case tracking-normal text-subtle">(opcional)</span></label>
        <input id="cf-company" name="company" autoComplete="organization" maxLength={120} className={field} />
      </div>

      <div>
        <label htmlFor="cf-service" className={label}>Servicio</label>
        <select id="cf-service" name="service" required defaultValue="" className={cn(field, "cursor-pointer")}
          aria-invalid={!!err("service")} aria-describedby={err("service") ? "cf-service-err" : undefined}>
          <option value="" disabled>Elige una opción</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          <option value="otro">Otro / no estoy seguro</option>
        </select>
        {err("service") && <p id="cf-service-err" className="mt-1.5 text-xs text-blood">{err("service")}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>¿Qué necesitas evaluar?</label>
        <textarea id="cf-message" name="message" required rows={4} maxLength={2000} className={cn(field, "resize-y")}
          placeholder="Dominios, APIs, cuentas AWS, plazos…"
          aria-invalid={!!err("message")} aria-describedby={err("message") ? "cf-message-err" : undefined} />
        {err("message") && <p id="cf-message-err" className="mt-1.5 text-xs text-blood">{err("message")}</p>}
      </div>

      {/* Campo trampa para bots: invisible para personas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">No llenar</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-[#FF5A1F]" aria-invalid={!!err("consent")} />
          <span>Acepto el <a href="/privacidad" className="text-fg underline underline-offset-4 hover:text-accent">aviso de privacidad</a>.</span>
        </label>
        {err("consent") && <p className="mt-1.5 text-xs text-blood">{err("consent")}</p>}
      </div>

      {SITE_KEY && <div className="cf-turnstile sm:col-span-2" data-sitekey={SITE_KEY} data-theme="dark" />}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-fg px-7 font-mono text-[13px] font-medium uppercase tracking-[0.1em] text-bg transition hover:-translate-y-px hover:bg-white disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
        </button>
        <p role="alert" aria-live="polite" className="text-sm text-blood">{status === "error" ? error : ""}</p>
      </div>
    </form>
  );
}
