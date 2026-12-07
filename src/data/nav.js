// Menú principal. "section" salta a una sección de la principal; "route" abre
// una página propia (lo que se mudó para acortar el scroll principal).
export const navItems = [
  { label: "Clientes", type: "section", id: "clientes" },
  { label: "Proyectos", type: "route", to: "/proyectos" },
  { label: "Servicios", type: "section", id: "servicios" },
  { label: "Cómo trabajamos", type: "route", to: "/como-trabajamos" },
  { label: "Nosotros", type: "route", to: "/nosotros" },
  { label: "Próximamente", type: "route", to: "/proximamente" },
];
