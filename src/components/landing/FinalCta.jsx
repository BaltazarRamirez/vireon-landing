import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import { WHATSAPP_URL } from "../WhatsAppFloat";

const LINES = [
  { label: "WhatsApp", value: "Escribir ahora", href: WHATSAPP_URL, external: true },
  { label: "Teléfono", value: "+54 3865 45-4534", href: "tel:+543865454534" },
  { label: "Email", value: "contacto@vireondev.com", href: "mailto:contacto@vireondev.com" },
];

function FinalCta() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section
      ref={rootRef}
      id="contacto"
      className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:pt-28 sm:pb-32"
    >
      <span data-section-anchor className="block h-0" />

      <div className="border-t border-white/10 pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="reveal text-[4.2rem] leading-[0.92] font-semibold tracking-[-0.065em] text-white sm:text-[7rem] lg:text-[7.5rem] xl:text-[8.5rem]">
              Escribinos
              <span className="text-blue-500">.</span>
            </h2>
            <p className="reveal mt-7 max-w-lg text-[15px] leading-7 text-zinc-400 sm:text-base sm:leading-8">
              Contanos cómo trabaja el local hoy: pedidos, caja, stock, turnos.
              Respondemos por WhatsApp. Si hace falta un sistema, coordinamos
              una llamada. Si no hace falta, también te lo decimos.
            </p>
          </div>

          <div className="relative">
            <div className="cta-globe mx-auto mb-8 h-32 w-32 sm:mb-10 sm:h-40 sm:w-40" aria-hidden="true">
              <div className="cta-globe-swirl" />
              <div className="cta-globe-rim" />
            </div>
            <ul className="flex flex-col">
              {LINES.map((line) => (
                <li key={line.label} className="reveal border-t border-white/10 last:border-b">
                  <a
                    href={line.href}
                    target={line.external ? "_blank" : undefined}
                    rel={line.external ? "noreferrer" : undefined}
                    className="group -mx-3 flex items-baseline justify-between gap-6 rounded-xl px-3 py-4 transition hover:bg-white/[0.04]"
                  >
                    <span className="text-[13px] text-zinc-500">{line.label}</span>
                    <span className="truncate text-[15px] text-white transition group-hover:text-blue-300">
                      {line.value}
                      <span className="ml-2 inline-block text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-blue-400">
                        &rarr;
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCta;
