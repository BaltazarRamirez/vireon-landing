import llorensLogo from "../assets/client-llorens.webp";
import camposDeTrigoLogo from "../assets/campos-de-trigo.webp";
import molinosLogo from "../assets/client-molinos.webp";
import totemLogo from "../assets/client-totem.webp";
import vidaPlenaLogo from "../assets/client-vidaplena.png";
import neumaconLogo from "../assets/client-neumacon.svg";
import laSazonLogo from "../assets/client-la-sazon.png";
import pirelliLogo from "../assets/pirelli-logo.svg";

export const clients = [
  {
    id: "llorens-group",
    projectId: "llorens-group",
    name: "Llorens Group",
    logo: llorensLogo,
    scale: 0.88,
  },
  {
    id: "campos-de-trigo",
    projectId: "campos-de-trigo",
    name: "Campos de Trigo",
    logo: camposDeTrigoLogo,
    scale: 1.18,
  },
  {
    id: "molinos-combustibles",
    projectId: "molinos-combustibles",
    name: "Molinos Combustibles",
    logo: molinosLogo,
    scale: 0.9,
  },
  {
    id: "hotel-totem",
    projectId: "hotel-totem-boutique",
    name: "Hotel Tótem Boutique",
    logo: totemLogo,
    scale: 1,
  },
  {
    id: "vida-plena",
    projectId: "vida-plena",
    name: "Vida Plena",
    logo: vidaPlenaLogo,
    scale: 1.08,
  },
  {
    id: "neumacon",
    projectId: "neumacon",
    name: "Neumacon",
    logo: neumaconLogo,
    // Distribuidor oficial Pirelli (figura en el buscador de distribuidores de pirelli.com).
    partner: { name: "Pirelli", logo: pirelliLogo, label: "Distribuidor oficial Pirelli" },
    scale: 1.05,
  },
  {
    id: "la-sazon",
    projectId: "la-sazon",
    name: "La Sazón",
    logo: laSazonLogo,
    lockup: true,
  },
];
