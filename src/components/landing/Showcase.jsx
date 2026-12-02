import { useRef } from "react";
import { featuredProjects, flagshipProject } from "../../data/projects";
import { projectScreens } from "../../data/screens";
import { useGsap } from "../../hooks/useGsap";
import AppScreen from "./AppScreen";
import SectionHeading from "./SectionHeading";

function coverOf(project) {
  return project.gallery?.[0]?.src || null;
}

function FlagshipCard({ onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(flagshipProject)}
      className="sc-card group relative col-span-full overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0b] text-left transition hover:border-white/20"
    >
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[240px] overflow-hidden bg-[#111113] sm:min-h-[300px] lg:min-h-[360px]">
          <div className="absolute inset-0 scale-[0.92] origin-center transition duration-700 group-hover:scale-[0.96]">
            <AppScreen screen={projectScreens.hotelus} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/80" />
        </div>
        <div className="relative flex flex-col justify-end p-6 sm:p-8 lg:p-10">
          <p className="text-[12px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
            {flagshipProject.badge} · {flagshipProject.category}
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            {flagshipProject.name}
          </h3>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-zinc-400">{flagshipProject.tagline}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {flagshipProject.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-zinc-400"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="mt-8 inline-flex items-center text-[14px] font-medium text-white">
            Ver el caso
            <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
          </span>
        </div>
      </div>
    </button>
  );
}

function ProjectCard({ project, onOpen }) {
  const cover = coverOf(project);

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="sc-card group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0b] text-left transition hover:border-white/20"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#111113]">
        {cover ? (
          <img
            src={cover}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8">
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="max-h-24 max-w-[70%] object-contain opacity-90"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
          {project.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">{project.name}</h3>
        <p className="mt-3 line-clamp-2 text-[14px] leading-6 text-zinc-400">{project.tagline}</p>
        <span className="mt-auto pt-5 text-[13px] font-medium text-zinc-300 transition group-hover:text-white">
          Ver el caso &rarr;
        </span>
      </div>
    </button>
  );
}

function Showcase({ onOpenProject }) {
  const rootRef = useRef(null);

  useGsap(rootRef, ({ gsap }) => {
    gsap.from(".sc-card", {
      opacity: 0,
      y: 36,
      duration: 1,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: ".sc-grid", start: "top 82%", once: true },
    });
  });

  return (
    <section ref={rootRef} id="clientes" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <span data-section-anchor className="block h-0" />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Casos reales"
          title={["Sistemas que ya están", { text: "operando todos los días.", className: "text-gradient-muted" }]}
        />
        <p className="max-w-xs text-[14px] leading-6 text-zinc-500 sm:pb-1">
          {featuredProjects.length + 1} sistemas en producción. Abrí cualquiera para ver el detalle.
        </p>
      </div>

      <div className="sc-grid mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <FlagshipCard onOpen={onOpenProject} />
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
}

export default Showcase;
