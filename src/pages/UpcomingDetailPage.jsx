import { lazy, Suspense } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import FinalCta from "../components/landing/FinalCta";
import SiteFooter from "../components/SiteFooter";
import { notifyUrl, upcomingProducts } from "../data/upcoming";
import { usePageScrollRefresh } from "../hooks/usePageScrollRefresh";

// Escenas animadas de cada producto (se descargan solo al abrir su página).
const SCENES = {
  rfid: lazy(() => import("../components/upcoming/RfidScene")),
  camaras: lazy(() => import("../components/upcoming/CameraScene")),
};

// /proximamente/:productId — página de un producto en desarrollo con su
// escena animada, los pasos y el "Avisame cuando salga".
function UpcomingDetailPage({ onSectionNav }) {
  usePageScrollRefresh();
  const { productId } = useParams();
  const product = upcomingProducts.find((p) => p.id === productId && p.page);
  if (!product) return <Navigate to="/proximamente" replace />;
  const Scene = SCENES[product.id];

  return (
    <>
      <section className="ph-root relative overflow-hidden pt-28 pb-10 sm:pt-32">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Link to="/proximamente" className="text-[13px] text-zinc-500 transition hover:text-white">
            &larr; Próximamente
          </Link>
          <p className="mt-6 text-[15px] font-medium text-blue-400">{product.name} · En desarrollo</p>
          <h1 className="mt-4 max-w-4xl text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            {product.page.title}
            <span className="block text-zinc-400">
              {product.page.muted}
              <span className="text-blue-500">.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">{product.tagline}</p>
        </div>

        <div className="relative z-10 mx-auto mt-12 max-w-7xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#070709] p-3 shadow-[0_60px_160px_-60px_rgba(59,130,246,0.35)] sm:p-6">
            <Suspense fallback={<div className="aspect-[1200/460] w-full" />}>{Scene && <Scene />}</Suspense>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {product.page.steps.map((step, index) => (
            <li key={step.title} className="bg-black p-7">
              <span className="text-[13px] font-medium text-blue-400 tabular-nums">0{index + 1}</span>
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

export default UpcomingDetailPage;
