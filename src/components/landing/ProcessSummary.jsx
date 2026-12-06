import { useRef } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../hooks/useReveal";

// Proceso resumido para la principal; el detalle completo está en /como-trabajamos.
const STEPS = [
  { number: "01", title: "Diagnóstico", text: "Relevamos cómo opera hoy tu negocio y qué ordenar primero." },
  { number: "02", title: "Prototipo", text: "Validamos pantallas y flujos con tu equipo antes de desarrollar." },
  { number: "03", title: "Desarrollo", text: "Construimos por etapas cortas, con avances que podés probar." },
  { number: "04", title: "Entrega", text: "Lo ponemos en marcha, capacitamos y seguimos mejorando." },
];

function ProcessSummary() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} id="proceso" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <span data-section-anchor className="block h-0" />
      <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Cómo trabajamos</p>
          <h2 className="mt-5 max-w-2xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            Cuatro pasos,
            <span className="text-zinc-500"> sin sorpresas</span>
            <span className="text-blue-500">.</span>
          </h2>
        </div>
        <Link to="/como-trabajamos" className="btn-ghost group self-start sm:self-auto">
          Ver el proceso completo
          <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
        </Link>
      </div>

      <ol className="reveal mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.number} className="bg-black p-6 sm:p-7">
            <span className="text-[13px] font-medium text-blue-400 tabular-nums">{step.number}</span>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
            <p className="mt-2 text-[14px] leading-6 text-zinc-400">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default ProcessSummary;
