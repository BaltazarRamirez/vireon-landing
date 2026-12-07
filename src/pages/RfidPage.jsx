import { Link } from "react-router-dom";
import FinalCta from "../components/landing/FinalCta";
import SiteFooter from "../components/SiteFooter";
import RfidScene from "../components/upcoming/RfidScene";
import { notifyUrl, upcomingProducts } from "../data/upcoming";
import { usePageScrollRefresh } from "../hooks/usePageScrollRefresh";

const product = upcomingProducts.find((p) => p.id === "rfid");

const STEPS = [
  { n: "01", title: "Llega la mercadería", text: "El camión descarga y las cajas entran al depósito con su etiqueta RFID." },
  { n: "02", title: "Se lee todo junto", text: "Con el lector pasás frente a los estantes y se leen todas las etiquetas a la vez." },
  { n: "03", title: "El stock se actualiza solo", text: "La recepción queda cargada en tu sistema VIREON, sin contar caja por caja." },
];

// /proximamente/rfid: la página del Escáner RFID con la escena animada.
function RfidPage({ onSectionNav }) {
  usePageScrollRefresh();

  return (
    <>
      <section className="ph-root relative overflow-hidden pt-28 pb-10 sm:pt-32">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Link to="/proximamente" className="text-[13px] text-zinc-500 transition hover:text-white">
            &larr; Próximamente
          </Link>
          <p className="mt-6 text-[15px] font-medium text-blue-400">Escáner RFID · En desarrollo</p>
          <h1 className="mt-4 max-w-4xl text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            Llega la mercadería.
            <span className="block text-zinc-400">
              El stock se actualiza solo<span className="text-blue-500">.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">{product.tagline}</p>
        </div>

        <div className="relative z-10 mx-auto mt-12 max-w-7xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#070709] p-3 shadow-[0_60px_160px_-60px_rgba(59,130,246,0.35)] sm:p-6">
            <RfidScene />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="bg-black p-7">
              <span className="text-[13px] font-medium text-blue-400 tabular-nums">{step.n}</span>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-white">{step.title}</h2>
              <p className="mt-2 text-[14px] leading-6 text-zinc-400">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="space-y-2.5">
            {product.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] text-zinc-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <a href={notifyUrl(product.name)} target="_blank" rel="noreferrer" className="btn-primary self-start sm:self-auto">
            Avisame cuando salga
          </a>
        </div>
      </section>

      <FinalCta />
      <SiteFooter onSectionNav={onSectionNav} />
    </>
  );
}

export default RfidPage;
