import { useEffect, useRef, useState } from "react";

// true desde que el elemento entra en pantalla (una sola vez). Sirve para
// arrancar animaciones recién cuando la persona las va a ver.
export function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || on) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [on, threshold]);
  return [ref, on];
}
