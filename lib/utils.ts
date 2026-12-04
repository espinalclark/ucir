export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type ScrollTarget = { scrollTo: (y: number, opts?: { duration?: number }) => void };

/** Baja suavemente a una posición. En la fase 10 usará Lenis si está activo. */
export function scrollToY(y: number) {
  const lenis = (window as unknown as { lenis?: ScrollTarget }).lenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

export const SERVICE_EVENT = "ucir:service";
