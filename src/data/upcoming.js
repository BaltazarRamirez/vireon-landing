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
    page: {
      title: "Llega la mercadería.",
      muted: "El stock se actualiza solo",
      steps: [
        { title: "Llega la mercadería", text: "El camión descarga y las cajas entran al depósito con su etiqueta RFID." },
        { title: "Se lee todo junto", text: "Con el lector pasás frente a los estantes y se leen todas las etiquetas a la vez." },
        { title: "El stock se actualiza solo", text: "La recepción queda cargada en tu sistema VIREON, sin contar caja por caja." },
      ],
    },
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
    detailPath: "/proximamente/camaras",
    page: {
      title: "Tu negocio cerró.",
      muted: "Las cámaras siguen atentas",
      steps: [
        { title: "Detectan movimiento", text: "Si alguien entra fuera de horario, la cámara lo marca en el momento." },
        { title: "Te llega el aviso", text: "Recibís la notificación en el celular con el video en vivo de esa cámara." },
        { title: "Decidís desde donde estés", text: "Avisás al encargado o lo descartás, sin tener que ir al local." },
      ],
    },
  },
];

export const notifyUrl = (name) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola VIREON, quiero que me avisen cuando salga ${name}.`)}`;
