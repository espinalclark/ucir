"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** false en el servidor, true en el navegador. Sin parpadeos ni errores de hidratación. */
export function useIsClient() {
  return useSyncExternalStore(noop, () => true, () => false);
}
