import { useRef } from "react";
import { featuredProjects, flagshipProject } from "../../data/projects";
import { projectScreens } from "../../data/screens";
import { useReveal } from "../../hooks/useReveal";
import AppScreen from "./AppScreen";
import ScaledFrame from "./ScaledFrame";

// Casos al estilo de fueled.com: tarjetas grandes, la captura real ocupa toda
// la tarjeta y el texto va encima, abajo a la izquierda. En mobile el texto va
// debajo de la imagen para que se lea bien sobre capturas claras.
// Portada de cada caso: primero una foto del negocio real (`photo` en
// src/data/projects.js, estilo Fueled); si no hay, la primera captura del sistema.
function coverOf(project) {
  return project.photo || project.gallery?.[0]?.src || null;
}

function CaseText({ eyebrow, name, tagline, large = false }) {
  return (
    <div className="relative">
      <p className="text-[11px] font-medium tracking-[0.18em] text-zinc-400 uppercase">{eyebrow}</p>
      <h3
        className={`mt-2 font-semibold tracking-[-0.04em] text-white ${
          large ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {name}
      </h3>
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

function FlagshipCard({ onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(flagshipProject)}
      className="reveal group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0b] text-left transition-colors hover:border-blue-500/40"
    >
      <div className="relative overflow-hidden sm:aspect-[16/9]">
        <div className="origin-top transition duration-700 group-hover:scale-[1.02]">
          <ScaledFrame width={1280} height={800}>
            <AppScreen screen={projectScreens.hotelus} />
          </ScaledFrame>
        </div>
        <div className="absolute inset-0 hidden bg-gradient-to-t from-black via-black/40 to-transparent sm:block" />
      </div>
      <div className="p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10">
        <CaseText
          large
          eyebrow={`${flagshipProject.badge} · ${flagshipProject.category}`}
          name={flagshipProject.name}
          tagline={flagshipProject.tagline}
        />
      </div>
    </button>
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
        <div className="absolute inset-0 hidden bg-gradient-to-t from-black via-black/50 to-transparent sm:block" />
      </div>
      <div className="p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-8">
        <CaseText eyebrow={project.category} name={project.name} tagline={project.tagline} large={wide} />
      </div>
    </button>
  );
}

function LogoCard({ project, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="reveal group flex items-center gap-6 rounded-3xl border border-white/10 bg-[#0a0a0b] p-6 text-left transition hover:border-blue-500/40 sm:p-8"
    >
      <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white/[0.04] p-3">
        <img src={project.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">{project.category}</span>
        <span className="mt-1 block text-xl font-semibold tracking-[-0.03em] text-white">{project.name}</span>
        <span className="mt-2 line-clamp-2 block text-[14px] leading-6 text-zinc-400">{project.tagline}</span>
      </span>
    </button>
  );
}

function Showcase({ onOpenProject }) {
  const rootRef = useRef(null);
  useReveal(rootRef);

  const leadIds = ["neumacon", "vida-plena"];
  const leadProjects = leadIds
    .map((id) => featuredProjects.find((project) => project.id === id))
    .filter(Boolean);
  const rest = featuredProjects.filter((project) => !leadIds.includes(project.id));
  const restWithImage = rest.filter(coverOf);
  const restWithoutImage = rest.filter((project) => !coverOf(project));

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
        <p className="max-w-xs text-[14px] leading-6 text-zinc-500 sm:pb-1">Abrí cualquiera para ver el detalle.</p>
      </div>

      <div className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2">
        {leadProjects.map((project) => (
          <ImageCard key={project.id} project={project} onOpen={onOpenProject} wide />
        ))}
        {restWithImage.map((project) => (
          <ImageCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
        {restWithoutImage.map((project) => (
          <LogoCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
        <div className="md:col-span-2">
          <FlagshipCard onOpen={onOpenProject} />
        </div>
      </div>
    </section>
  );
}

export default Showcase;
