import { z } from "zod";
import { Resend } from "resend";
import { rateLimit, clientIp } from "@/lib/security/rateLimit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { services } from "@/content/services";

const serviceIds: [string, ...string[]] = ["otro", ...services.map((s) => s.id)];

const schema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre.").max(80),
  email: z.email("Escribe un correo válido.").max(160),
  company: z.string().trim().max(120).optional().default(""),
  service: z.enum(serviceIds, { message: "Elige un servicio." }),
  message: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres).").max(2000),
  consent: z.literal("on", { message: "Debes aceptar el aviso de privacidad." }),
});

const json = (body: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(req: Request) {
  // 1. Solo desde nuestro propio sitio (CSRF)
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    return json({ ok: false, error: "Origen no permitido." }, 403);
  }

  // 2. Tamaño máximo
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > 16_000) return json({ ok: false, error: "Mensaje demasiado grande." }, 413);

  // 3. Límite por IP
  const ip = clientIp(req.headers);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json({ ok: false, error: "Demasiados intentos. Prueba en unos minutos." }, 429, {
      "Retry-After": String(limit.retryAfter),
    });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: "Formato no válido." }, 400);
  }

  // 4. Campo trampa: si un bot lo llena, fingimos éxito y no hacemos nada
  if (String(form.get("website") ?? "") !== "") return json({ ok: true });

  // 5. Anti-bots
  const human = await verifyTurnstile(form.get("cf-turnstile-response")?.toString() ?? null, ip);
  if (!human) return json({ ok: false, error: "No pudimos verificar que eres humano. Recarga e intenta de nuevo." }, 400);

  // 6. Validación
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0]);
      if (!fields[k]) fields[k] = issue.message;
    }
    return json({ ok: false, error: "Revisa los campos marcados.", fields }, 422);
  }

  const d = parsed.data;
  const serviceName = services.find((s) => s.id === d.service)?.title ?? "Otro / no estoy seguro";
  const text = [
    `Nombre: ${d.name}`,
    `Correo: ${d.email}`,
    `Empresa: ${d.company || "—"}`,
    `Servicio: ${serviceName}`,
    "",
    d.message,
  ].join("\n");

  // 7. Envío (texto plano: nada se interpreta como HTML)
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contacto] (sin RESEND_API_KEY, no se envía)\n" + text);
      return json({ ok: true });
    }
    return json({ ok: false, error: "El formulario no está disponible ahora. Escríbenos por correo." }, 503);
  }

  const { error } = await new Resend(key).emails.send({
    from: process.env.CONTACT_FROM ?? "UCIR Web <onboarding@resend.dev>",
    to: process.env.CONTACT_TO ?? "",
    replyTo: d.email,
    subject: `Nuevo contacto: ${serviceName} · ${d.name}`.slice(0, 150),
    text,
  });

  if (error) {
    console.error("[contacto] Resend:", error.name);
    return json({ ok: false, error: "No pudimos enviar tu mensaje. Intenta de nuevo." }, 502);
  }
  return json({ ok: true });
}
