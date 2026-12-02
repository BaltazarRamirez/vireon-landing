import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";

// Servicios al estilo de linear.app: una declaración grande en dos tonos y tres
// tarjetas con una ilustración mínima arriba. Ilustraciones quietas, sin animar.
const MODULES = ["Ventas", "Stock", "Turnos", "Clientes", "Caja", "Reportes", "Roles", "Sucursales"];

const FLOW = [
  { title: "Pedido nuevo", meta: "Web · 12:48" },
  { title: "Asignar repartidor", meta: "Automático" },
  { title: "Aviso por WhatsApp", meta: "Enviado al cliente" },
];

const BARS = [42, 58, 49, 71, 64, 88, 79];

const INTEGRATIONS = ["WhatsApp", "Mercado Pago", "Planillas", "Facturación", "APIs"];

function ModulesVisual() {
  return (
    <div className="grid grid-cols-4 gap-2" aria-hidden="true">
      {MODULES.map((module, index) => (
        <div
          key={module}
          className={`flex h-16 flex-col justify-between rounded-lg border px-2.5 py-2 ${
            index === 0 ? "border-white/25 bg-white/[0.08]" : "border-white/[0.07] bg-white/[0.02]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-[2px] border border-white/40" />
          <span className="truncate text-[11px] font-medium text-zinc-400">{module}</span>
        </div>
      ))}
    </div>
  );
}

function FlowVisual() {
  return (
    <div className="relative flex flex-col gap-2.5" aria-hidden="true">
      <span className="absolute top-4 bottom-4 left-[13px] w-px bg-gradient-to-b from-white/40 to-white/5" />
      {FLOW.map((step, index) => (
        <div key={step.title} className="relative flex items-center gap-3">
          <span className="relative z-10 grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-white/15 bg-[#0b0b0c] text-[10px] text-zinc-400">
            {index + 1}
          </span>
          <div className="flex-1 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2">
            <p className="text-[12px] font-medium text-zinc-200">{step.title}</p>
            <p className="text-[11px] text-zinc-500">{step.meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ChartVisual() {
  return (
    <div aria-hidden="true">
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] text-zinc-500">Ventas · últimos 7 días</span>
        <span className="text-[13px] font-semibold text-white">+18,2%</span>
      </div>
      <div className="mt-4 flex h-28 items-end gap-1.5">
        {BARS.map((value, index) => (
          <span
            key={index}
            className={`flex-1 rounded-t-[4px] ${index === 5 ? "bg-blue-500" : "bg-white/15"}`}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
    </div>
  );
}

const CARDS = [
  {
    fig: "01",
    title: "Hecho a medida",
    text: "Una plataforma pensada para cómo trabaja tu negocio: ventas, stock, turnos y caja, con roles para cada persona del equipo.",
    Visual: ModulesVisual,
  },
  {
    fig: "02",
    title: "Procesos que se hacen solos",
    text: "Automatizamos las tareas repetitivas para que el equipo gane tiempo y cometa menos errores.",
    Visual: FlowVisual,
  },
  {
    fig: "03",
    title: "Datos para decidir",
    text: "Paneles claros con lo que pasa hoy en tu operación. Decidís con datos, no con intuición.",
    Visual: ChartVisual,
  },
];

function Services() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} id="servicios" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <span data-section-anchor className="block h-0" />
      <p className="reveal eyebrow">Servicios</p>
      <p className="reveal mt-6 max-w-4xl text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.035em] text-white sm:text-[2.6rem]">
        Todo lo que tu operación necesita, en un solo sistema<span className="text-blue-500">.</span>{" "}
        <span className="text-zinc-500">
          Construimos herramientas a medida que bajan a tierra tu operación y la vuelven simple de
          gestionar.
        </span>
      </p>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {CARDS.map(({ fig, title, text, Visual }) => (
          <article
            key={fig}
            className="reveal group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0b0b0c] p-6 transition-colors hover:border-blue-500/30 sm:p-7"
          >
            <div className="flex min-h-[11rem] items-center">
              <div className="w-full transition duration-500 group-hover:-translate-y-1">
                <Visual />
              </div>
            </div>
            <p className="mt-8 text-[11px] tracking-[0.18em] text-blue-400/80 uppercase tabular-nums">Fig. {fig}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">{title}</h3>
            <p className="mt-3 text-[15px] leading-6 text-zinc-400">{text}</p>
          </article>
        ))}
      </div>

      <div className="reveal mt-4 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0b0c] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-blue-400/80 uppercase">Fig. 04 · Integraciones</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">Todo lo que ya usás, conectado.</h3>
        </div>
        <ul className="flex flex-wrap gap-2">
          {INTEGRATIONS.map((item) => (
            <li key={item} className="rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] text-zinc-300">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
