import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";

// Testimonios al estilo de metalab.com: tipografía grande y liviana, mucho aire,
// una cita por fila con el cliente a la izquierda.
const VOICES = [
  {
    quote:
      "Lo que más nos complicaba eran las autorizaciones. Se vencían y nos enterábamos tarde. Ahora administración y los profesionales ven lo mismo, y eso ya no se escapa.",
    name: "Vida Plena",
    detail: "Instituto de Rehabilitación Integral",
  },
  {
    quote:
      "Con tres sucursales, para saber cómo había cerrado cada una había que pedir el Excel. Ahora miro ventas, stock y el turno junto, el mismo día.",
    name: "Llorens Group",
    detail: "Simoca · Villa Quinteros · Concepción",
  },
  {
    quote:
      "Son como 120 pedidos por día. Antes se armaba todo a mano y se mezclaba el mostrador con el reparto. Ahora cada uno ve su parte y no se pisan.",
    name: "Campos de Trigo",
    detail: "Panadería",
  },
];

function Voices({ limit }) {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} id="voces" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <p className="reveal eyebrow">Clientes</p>
      <h2 className="reveal mt-5 max-w-2xl text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.6rem]">
        Lo que nos dicen
        <span className="text-zinc-500"> cuando ya está andando</span><span className="text-blue-500">.</span>
      </h2>

      <ul className="mt-16">
        {(limit ? VOICES.slice(0, limit) : VOICES).map((voice) => (
          <li
            key={voice.name}
            className="reveal grid gap-6 border-t border-white/10 py-10 sm:py-14 lg:grid-cols-[16rem_1fr] lg:gap-16"
          >
            <div>
              <span className="mb-4 block h-0.5 w-8 rounded-full bg-blue-500" aria-hidden="true" />
              <p className="font-semibold text-white">{voice.name}</p>
              <p className="mt-1 text-[13px] text-zinc-500">{voice.detail}</p>
            </div>
            <blockquote className="max-w-4xl text-[1.45rem] leading-[1.35] font-light tracking-[-0.02em] text-zinc-200 sm:text-[2rem]">
              “{voice.quote}”
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Voices;
