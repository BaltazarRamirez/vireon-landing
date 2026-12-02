import { lazy, Suspense, useRef, useState } from "react";
import camposPedidos from "../../assets/projects/campos-pedidos.jpg";
import llorensResumen from "../../assets/projects/llorens-resumen.jpg";
import neumaconDashboard from "../../assets/projects/neumacon-dashboard.jpg";
import sazonDashboard from "../../assets/projects/sazon-dashboard.jpg";
import vidaplenaDashboard from "../../assets/projects/vidaplena-dashboard.jpg";
import { useReveal } from "../../hooks/useReveal";
import ScaledFrame from "./ScaledFrame";

// Demos interactivas en código (se cargan solo cuando se muestran).
const NeumaconDemo = lazy(() => import("../demos/neumacon/NeumaconDemo"));
const LaSazonDemo = lazy(() => import("../demos/lasazon/LaSazonDemo"));
const VidaPlenaDemo = lazy(() => import("../demos/vidaplena/VidaPlenaDemo"));
const CamposDemo = lazy(() => import("../demos/campos/CamposDemo"));
const LlorensDemo = lazy(() => import("../demos/llorens/LlorensDemo"));

// Vitrina del producto, al estilo de linear.app: una ventana grande con el
// sistema y pestañas para cambiar de rubro. Los rubros con `Demo` muestran la
// interfaz real armada en código y navegable (datos de ejemplo); el resto,
// capturas reales hasta que tengan su demo.
const SYSTEMS = [
  { id: "comercio", tab: "Comercio", client: "Neumacon", detail: "Ventas, stock y cuentas corrientes", image: neumaconDashboard, url: "neumacon", Demo: NeumaconDemo },
  { id: "salud", tab: "Salud", client: "Vida Plena", detail: "Pacientes, turnos y obras sociales", image: vidaplenaDashboard, url: "vidaplena", Demo: VidaPlenaDemo },
  { id: "gastronomia", tab: "Gastronomía", client: "La Sazón", detail: "Caja, stock por receta y compras", image: sazonDashboard, url: "lasazon", Demo: LaSazonDemo },
  { id: "distribucion", tab: "Distribución", client: "Campos de Trigo", detail: "Pedidos, producción y entregas", image: camposPedidos, url: "camposdetrigo", Demo: CamposDemo },
  { id: "energia", tab: "Energía", client: "Llorens Group", detail: "Facturación y stock por estación", image: llorensResumen, url: "llorens", Demo: LlorensDemo },
];

function ProductShowcase() {
  const rootRef = useRef(null);
  const [activeId, setActiveId] = useState(SYSTEMS[0].id);
  const active = SYSTEMS.find((system) => system.id === activeId);

  useReveal(rootRef);

  return (
    <section ref={rootRef} className="relative mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-8 sm:pb-32" aria-label="El sistema por dentro">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-2xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-5xl">
          Un sistema para cada rubro.
          <span className="text-zinc-500"> Mirá cómo se ve por dentro</span><span className="text-blue-500">.</span>
        </h2>

        <div role="tablist" aria-label="Rubro" className="flex flex-wrap gap-1.5">
          {SYSTEMS.map((system) => {
            const selected = system.id === activeId;
            return (
              <button
                key={system.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="product-showcase-panel"
                onClick={() => setActiveId(system.id)}
                className={`rounded-full px-4 py-2 text-[13px] transition ${
                  selected
                    ? "bg-white text-black"
                    : "border border-white/10 text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {system.tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="reveal relative mt-10 sm:mt-12">
        <div
          id="product-showcase-panel"
          role="tabpanel"
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0d] shadow-[0_60px_160px_-60px_rgba(59,130,246,0.25)]"
        >
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="mx-auto truncate rounded-md bg-white/[0.05] px-3 py-1 text-[11px] text-zinc-500">
              {active.url}.vireondev.com
            </span>
          </div>

          {active.Demo ? (
            <Suspense
              fallback={
                <img src={active.image} alt={`Sistema de ${active.client}`} className="aspect-[16/10] w-full object-cover object-top" />
              }
            >
              <ScaledFrame width={1280} height={800}>
                <active.Demo />
              </ScaledFrame>
            </Suspense>
          ) : (
            <div className="relative grid aspect-[16/10]">
              {SYSTEMS.filter((system) => !system.Demo).map((system) => (
                <img
                  key={system.id}
                  src={system.image}
                  alt={`Sistema de ${system.client}: ${system.detail}`}
                  aria-hidden={system.id !== activeId}
                  loading="lazy"
                  decoding="async"
                  className={`col-start-1 row-start-1 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    system.id === activeId ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {!active.Demo && (
          <div className="pointer-events-none absolute inset-x-0 bottom-10 h-1/3 rounded-b-2xl bg-gradient-to-t from-black to-transparent" />
        )}

        <p className="relative mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
          <span className="text-zinc-300">{active.client}</span>
          <span>{active.detail}</span>
          {active.Demo ? (
            <span className="text-blue-400">
              · Demo interactiva con datos de ejemplo: probá el menú del sistema
              <span className="text-zinc-600 sm:hidden"> (se usa mejor en la compu)</span>
            </span>
          ) : (
            <span className="text-zinc-700">· Captura real</span>
          )}
        </p>
      </div>
    </section>
  );
}

export default ProductShowcase;
