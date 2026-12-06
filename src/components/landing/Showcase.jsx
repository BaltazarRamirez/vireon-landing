import { useRef } from "react";
import { Link } from "react-router-dom";
import { clients } from "../../data/clients";
import { featuredProjects } from "../../data/projects";
import { useReveal } from "../../hooks/useReveal";

// Casos al estilo de fueled.com: tarjetas grandes, la captura real ocupa toda
// la tarjeta y el texto va encima, abajo a la izquierda. En mobile el texto va
// debajo de la imagen para que se lea bien sobre capturas claras.
// Portada de cada caso: primero una foto del negocio real (`photo` en
// src/data/projects.js, estilo Fueled); si no hay, la primera captura del sistema.
function coverOf(project) {
  return project.photo || project.gallery?.[0]?.src || null;
}

// Logo del cliente: el de src/data/clients.js (el mismo de la franja de logos,
// ej. Neumacon solo la palabra + Pirelli); si no está, el `image` del proyecto.
function logoOf(project) {
  const client = clients.find((item) => item.projectId === project.id);
  return client ?? { logo: project.image, name: project.name };
}

// Logo (PNG transparente, sin placa), a la par del nombre del caso.
function CaseLogo({ client, large = false }) {
  if (!client?.logo) return null;
  return (
    <span
      className={`flex shrink-0 flex-col items-end justify-center gap-1 ${large ? "h-14 sm:h-[4.5rem]" : "h-14 sm:h-16"}`}
    >
      <img
        src={client.logo}
        alt={`Logo de ${client.name}`}
        loading="lazy"
        decoding="async"
        className={`w-auto object-contain ${client.partner ? "h-3.5 max-w-[7rem] sm:h-4" : large ? "h-12 max-w-[9rem] sm:h-16 sm:max-w-[10rem]" : "h-12 max-w-[8.5rem] sm:h-14"}`}
      />
      {client.partner && (
        <img
          src={client.partner.logo}
          alt={client.partner.label}
          title={client.partner.label}
          loading="lazy"
          decoding="async"
          className="h-2.5 w-auto"
        />
      )}
    </span>
  );
}

function CaseText({ eyebrow, name, tagline, logo, large = false }) {
  return (
    <div className="relative">
      <p className="text-[11px] font-medium tracking-[0.18em] text-zinc-400 uppercase">{eyebrow}</p>
      <div className="mt-3 flex items-center gap-4">
        <CaseLogo client={logo} large={large} />
        <h3
          className={`min-w-0 font-semibold tracking-[-0.04em] text-white ${
            large ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {name}
        </h3>
      </div>
      <p className={`mt-3 max-w-lg leading-6 text-zinc-300 ${large ? "text-[15px] sm:text-base" : "text-[14px]"}`}>
        {tagline}
      </p>
      <span className="mt-5 inline-flex items-center text-[14px] font-medium text-white">
        Ver el caso
        <span className="ml-2 text-blue-400 transition group-hover:translate-x-1">&rarr;</span>
      </span>
    </div>
  );
}

function ImageCard({ project, onOpen, wide = false }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className={`reveal group relative block overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0b] text-left transition-colors hover:border-blue-500/40 ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className={`relative aspect-[16/10] overflow-hidden ${wide ? "sm:aspect-[21/9]" : "sm:aspect-[4/3]"}`}>
        <img
          src={coverOf(project)}
          alt={project.photo ? `${project.name}` : `${project.name}: captura del sistema`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] ${project.photo ? "object-center" : "object-top"}`}
        />
        {/* Degradado negro detrás del texto, más alto para que se lea sobre cualquier foto. */}
        <div className="absolute inset-0 hidden bg-gradient-to-t from-black from-20% via-black/75 via-50% to-transparent sm:block" />
      </div>
      <div className="p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-8">
        <CaseText eyebrow={project.category} name={project.name} tagline={project.tagline} logo={logoOf(project)} large={wide} />
      </div>
    </button>
  );
}

// En la principal van solo tres casos (el más visual primero, a lo ancho);
// el resto está en /proyectos.
const HOME_CASES = ["la-sazon", "neumacon", "vida-plena"];

function Showcase({ onOpenProject }) {
  const rootRef = useRef(null);
  useReveal(rootRef);

  const [lead, ...rest] = HOME_CASES.map((id) => featuredProjects.find((project) => project.id === id)).filter(Boolean);

  return (
    <section ref={rootRef} id="clientes" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <span data-section-anchor className="block h-0" />
      <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Casos reales</p>
          <h2 className="mt-5 max-w-2xl text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.6rem]">
            Sistemas reales,
            <span className="text-zinc-500"> para negocios reales</span><span className="text-blue-500">.</span>
          </h2>
        </div>
        <Link to="/proyectos" className="btn-ghost group self-start sm:self-auto">
          Ver todos los proyectos
          <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
        </Link>
      </div>

      <div className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2">
        {lead && <ImageCard project={lead} onOpen={onOpenProject} wide />}
        {rest.map((project) => (
          <ImageCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
}

export default Showcase;
