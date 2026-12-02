import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import { DIAGNOSIS_URL } from "../WhatsAppFloat";

const BADGE_TEXT = "Diagnóstico sin cargo · Diagnóstico sin cargo · ";

// Sello circular con texto que gira lento alrededor de una flecha.
function SpinningBadge() {
  return (
    <a
      href={DIAGNOSIS_URL}
      target="_blank"
      rel="noreferrer"
      className="group relative grid h-36 w-36 shrink-0 place-items-center sm:h-40 sm:w-40"
      aria-label="Pedí un diagnóstico sin cargo por WhatsApp"
    >
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="cta-badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        {/* textLength = circunferencia (2π·78 ≈ 490): el texto da la vuelta justa, sin pisarse. */}
        <text className="fill-zinc-300 text-[13px] font-medium uppercase">
          <textPath href="#cta-badge-circle" textLength="486" lengthAdjust="spacing">
            {BADGE_TEXT}
          </textPath>
        </text>
      </svg>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-500 text-xl text-white shadow-[0_0_40px_rgba(59,130,246,0.6)] transition group-hover:scale-110">
        &rarr;
      </span>
    </a>
  );
}

// Franja de llamado a la acción a mitad de página, después de los testimonios.
function CtaBand() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16" aria-label="Diagnóstico sin cargo">
      <div className="reveal dot-grid relative overflow-hidden rounded-3xl border border-blue-500/25 bg-[#060a16] px-6 py-10 sm:px-12 sm:py-14">
        <div className="blue-glow -top-24 -left-24 h-80 w-80" />
        <div className="blue-glow -right-20 -bottom-32 h-96 w-96 opacity-70" />

        <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Primer paso</p>
            <h2 className="mt-5 text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.04em] text-white sm:text-[2.6rem]">
              ¿Tu negocio sigue en Excel y WhatsApp
              <span className="text-blue-500">?</span>
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-zinc-400">
              Vemos cómo trabajás hoy y te decimos si hace falta un sistema. El diagnóstico no tiene cargo.
            </p>
            <a href={DIAGNOSIS_URL} target="_blank" rel="noreferrer" className="btn-primary mt-8">
              Pedí un diagnóstico
            </a>
          </div>

          <SpinningBadge />
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
