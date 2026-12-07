import { featuredProjects } from "../../data/projects";
import PageHero from "./PageHero";

const STATS = [
  { value: featuredProjects.length + 1, label: "Sistemas en producción" },
  { value: 5, label: "Rubros distintos" },
  { value: 1, label: "Producto propio" },
];

// Encabezado de /proyectos con el estilo de la portada (planeta) y los números
// abajo. El id se mantiene para los links a #proyectos.
function ProjectsHero() {
  return (
    <div id="proyectos">
      <span data-section-anchor className="block h-0" />
      <PageHero
        eyebrow="Proyectos"
        title="Sistemas que ya están"
        muted={<>operando todos los días<span className="text-blue-500">.</span></>}
        lede="Casos reales: plataformas a medida para clínicas, estaciones, panaderías y hoteles, más Hotelus, nuestro producto propio."
      >
        <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
          {STATS.map((stat) => (
            <li key={stat.label} className="bg-black/70 px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-2xl font-semibold tracking-[-0.04em] text-white tabular-nums sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[12px] text-zinc-400 sm:text-[13px]">{stat.label}</p>
            </li>
          ))}
        </ul>
      </PageHero>
    </div>
  );
}

export default ProjectsHero;
