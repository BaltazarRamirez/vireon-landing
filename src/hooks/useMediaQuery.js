import { useSyncExternalStore } from "react";

/**
 * true mientras el media query se cumpla; se actualiza si cambia el tamaño.
 * Sirve para no montar (ni descargar) componentes que no van en cierto ancho.
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
