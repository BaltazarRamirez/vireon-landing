import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import { WHATSAPP_URL } from "../WhatsAppFloat";

// Respuestas confirmadas por VIREON (dic 2026). Antes de cambiar una respuesta,
// confirmarla con el equipo: esta sección es lo que el cliente toma como promesa.
const FAQS = [
  {
    q: "¿Cuánto tarda en estar listo un sistema?",
    a: "Entre 1 y 5 meses, según el tamaño del sistema. Como trabajamos por etapas, ves módulos funcionando antes de la entrega final.",
  },
  {
    q: "¿Cómo se cobra?",
    a: "Por etapas. Cada etapa tiene un alcance claro, así sabés qué se entrega y cuándo.",
  },
  {
    q: "¿Qué pasa después de la entrega?",
    a: "Seguimos con soporte y mantenimiento: acompañamos al equipo y mantenemos el sistema funcionando.",
  },
  {
    q: "¿De quién es el sistema?",
    a: "El código y el sistema son de VIREON. Los datos que carga tu negocio son tuyos.",
  },
  {
    q: "¿Trabajan con empresas fuera de Tucumán?",
    a: "Sí, trabajamos con empresas de cualquier lugar.",
  },
  {
    q: "¿Se puede cambiar algo una vez que está andando?",
    a: "Sí. El sistema se sigue ajustando a medida que cambia tu operación.",
  },
];

// Datos estructurados para que Google pueda mostrar las preguntas en el buscador.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

function Faq() {
  const rootRef = useRef(null);

  useReveal(rootRef);

  return (
    <section
      ref={rootRef}
      id="preguntas"
      className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <script type="application/ld+json">{JSON.stringify(FAQ_SCHEMA)}</script>

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="reveal fq-reveal eyebrow">
            Preguntas frecuentes
          </p>
          <h2 className="reveal fq-reveal mt-6 text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            Lo que todos
            <span className="text-zinc-500"> preguntan antes de arrancar</span><span className="text-blue-500">.</span>
          </h2>
          <p className="reveal fq-reveal mt-6 max-w-sm text-[15px] leading-7 text-zinc-400">
            ¿Tenés otra duda? Escribinos y te respondemos.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="reveal fq-reveal btn-ghost group mt-7"
          >
            Escribinos por WhatsApp
            <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
          </a>
        </div>

        <div className="border-t border-white/10">
          {FAQS.map((item) => (
            <details key={item.q} className="reveal fq-reveal group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-[17px] font-medium text-white sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-zinc-400 transition duration-300 group-open:rotate-45 group-open:border-blue-500 group-open:bg-blue-500 group-open:text-white"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-xl pb-7 text-[15px] leading-7 text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
