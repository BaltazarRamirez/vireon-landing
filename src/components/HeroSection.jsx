import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGsap } from "../hooks/useGsap";
import SiteLogo from "./SiteLogo";
import { DIAGNOSIS_URL } from "./WhatsAppFloat";

const TAGS = ["Sistemas a medida", "SaaS", "Automatización"];

// Rubros que atendemos: los de nuestros clientes más los verticales que suelen
// listar las consultoras de software (salud, retail, logística, industria, agro...).
const INDUSTRIES = [
  "Clínicas",
  "Gastronomía",
  "Retail",
  "Hotelería",
  "Distribución",
  "Rehabilitación",
  "Logística",
  "Industria",
  "Agro",
  "Energía",
  "Construcción",
  "Automotriz",
  "Educación",
  "Servicios profesionales",
];

// Portada: el único momento con movimiento de la landing (entrada + planeta
// girando lento). El resto de las secciones solo usan useReveal.
// Tags, titular corto, bajada y CTAs centrados; un "planeta" hecho
// con CSS (ver .hp-* en index.css) asoma desde abajo y una cinta muestra
// los rubros en los que trabajamos. Los logos de clientes van en LogoStrip.
function HeroSection() {
  const rootRef = useRef(null);
  // 4 copias: con texto chico, 2 no alcanzan a cubrir pantallas muy anchas.
  const loop = [...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES];

  useGsap(rootRef, ({ gsap }) => {
    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .from(".hp-planet", { yPercent: 18, opacity: 0, duration: 2.4 }, 0)
      .from(".hero-logo", { opacity: 0, y: -12, duration: 1 }, 0.05)
      .from(".hp-reveal", { y: 24, opacity: 0, duration: 1.2, stagger: 0.1 }, 0.25)
      .from(".hp-logos", { opacity: 0, duration: 1.4 }, 1.1);
  });

  return (
    <section
      ref={rootRef}
      id="inicio"
      className="hp-root relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="hp-planet" aria-hidden="true">
        <div className="hp-swirl" />
        <div className="hp-rim" />
      </div>
      <div className="hp-fade" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10">
        <SiteLogo className="hero-logo" />
      </div>

      <div className="relative z-10 mx-auto mt-[9vh] max-w-5xl px-5 text-center sm:mt-[11vh]">
        <p className="hp-reveal flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[15px] font-medium text-blue-400 sm:text-lg">
          {TAGS.map((tag, index) => (
            <span key={tag} className="flex items-center gap-3">
              {index > 0 && <span className="h-1 w-1 rounded-full bg-zinc-600" aria-hidden="true" />}
              {tag}
            </span>
          ))}
        </p>

        <h1 className="hp-reveal mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.2rem]">
          Tu negocio, en un sistema<span className="text-blue-500">.</span>
        </h1>

        <p className="hp-reveal mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
          Procesos claros. Software a medida. Control real del día a día.
        </p>

        <div className="hp-reveal mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={DIAGNOSIS_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Pedí un diagnóstico
          </a>
          <Link to="/proyectos" className="btn-ghost group">
            Ver proyectos
            <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
          </Link>
        </div>
      </div>

      <div className="hp-logos relative z-10 mt-auto overflow-hidden pt-16 pb-10">
        <p className="sr-only">Rubros en los que trabajamos: {INDUSTRIES.join(", ")}.</p>
        <ul className="hp-track flex w-max items-center" aria-hidden="true">
          {loop.map((industry, index) => (
            <li
              key={`${industry}-${index}`}
              className="flex shrink-0 items-center text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap text-zinc-400 sm:text-base"
            >
              {industry}
              <span className="mx-5 h-1 w-1 rounded-full bg-blue-500/70 sm:mx-6" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default HeroSection;
