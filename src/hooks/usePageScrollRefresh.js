import { useEffect } from "react";
import { refreshScrollTriggers } from "../lib/gsap";

// Recalcula los ScrollTrigger cuando la página termina de cargar o cambia de alto
// (imágenes, demos que se montan tarde). Lo usan las páginas internas.
export function usePageScrollRefresh() {
  useEffect(() => {
    refreshScrollTriggers();
    const onLoad = () => refreshScrollTriggers();
    window.addEventListener("load", onLoad);

    let lastHeight = document.body.scrollHeight;
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const height = document.body.scrollHeight;
        if (Math.abs(height - lastHeight) < 2) return;
        refreshScrollTriggers();
        lastHeight = document.body.scrollHeight;
      }, 200);
    });
    observer.observe(document.body);

    return () => {
      window.removeEventListener("load", onLoad);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
}
