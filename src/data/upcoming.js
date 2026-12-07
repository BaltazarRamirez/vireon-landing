import { WHATSAPP_NUMBER } from "../components/WhatsAppFloat";

// Productos VIREON en desarrollo (pestaña "Próximamente").
// Las descripciones son lo que cada producto busca resolver, no funciones
// terminadas: se ajustan cuando cada uno salga. Para sumar uno, agregalo acá.
export const upcomingProducts = [
  {
    id: "rfid",
    name: "Escáner RFID",
    kind: "Hardware + software",
    tagline: "Contar el depósito en minutos, sin pasar artículo por artículo.",
    points: [
      "Lectura de varias etiquetas RFID a la vez",
      "Entradas y salidas registradas al pasar",
      "Conectado al stock de tu sistema VIREON",
    ],
    visual: "rfid",
    detailPath: "/proximamente/rfid",
  },
  {
    id: "camaras",
    name: "Cámaras inteligentes",
    kind: "Hardware + software",
    tagline: "Ver tu negocio desde el celular y enterarte de lo que importa.",
    points: [
      "El local y el depósito en vivo desde el celular",
      "Avisos cuando hay movimiento fuera de horario",
      "Pensadas para sumarse a tu sistema VIREON",
    ],
    visual: "camaras",
  },
];

export const notifyUrl = (name) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola VIREON, quiero que me avisen cuando salga ${name}.`)}`;
