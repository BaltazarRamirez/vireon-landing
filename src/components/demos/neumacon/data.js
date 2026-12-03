// Datos de ejemplo para la demo de Neumacon. Todo es ficticio: productos,
// precios, clientes y movimientos. No sale de la base real del cliente.

export const PRODUCTS = [
  { id: "p1", code: "NEU-17565-14", name: "Pirelli Cinturato P1 175/65 R14", category: "Auto", cash: 148900, card: 163800, stock: 18, min: 6, cost: 98400, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p2", code: "NEU-18565-15", name: "Pirelli Cinturato P1 185/65 R15", category: "Auto", cash: 167500, card: 184200, stock: 4, min: 6, cost: 110600, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p3", code: "NEU-19555-16", name: "Pirelli Cinturato P7 195/55 R16", category: "Auto", cash: 214300, card: 235700, stock: 9, min: 4, cost: 141200, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p4", code: "NEU-20555-16", name: "Pirelli P7 205/55 R16", category: "Auto", cash: 236800, card: 260500, stock: 0, min: 4, cost: 156300, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p5", code: "NEU-22565-17", name: "Pirelli Scorpion Verde 225/65 R17", category: "SUV", cash: 318400, card: 350200, stock: 7, min: 4, cost: 210100, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p6", code: "NEU-24575-16", name: "Pirelli Scorpion ATR 245/75 R16", category: "Camioneta", cash: 356900, card: 392600, stock: 2, min: 4, cost: 235500, supplier: "Del Sur Distribuciones" },
  { id: "p7", code: "NEU-26570-16", name: "Pirelli Scorpion ATR 265/70 R16", category: "Camioneta", cash: 389200, card: 428100, stock: 11, min: 4, cost: 256900, supplier: "Del Sur Distribuciones" },
  { id: "p8", code: "NEU-21575-17", name: "Pirelli Chrono 215/75 R17.5", category: "Utilitario", cash: 298700, card: 328500, stock: 6, min: 2, cost: 197100, supplier: "Pirelli Neumáticos SAIC" },
  { id: "p9", code: "BAT-12X75", name: "Batería 12x75 libre mantenimiento", category: "Baterías", cash: 132600, card: 145800, stock: 3, min: 3, cost: 87500, supplier: "Baterías del Norte" },
  { id: "p10", code: "SER-ALIN", name: "Alineación y balanceo", category: "Servicios", cash: 28000, card: 30800, stock: 99, min: 0, cost: 0, supplier: "—" },
];

export const RECENT_SALES = [
  { code: "V-001248", time: "Hoy, 11:42", customer: "Consumidor final", methods: "Efectivo", total: 401600 },
  { code: "V-001247", time: "Hoy, 10:15", customer: "Martín Gómez", methods: "Transferencia · CC", total: 177175 },
  { code: "V-001246", time: "Hoy, 09:05", customer: "Consumidor final", methods: "Tarjeta", total: 41200 },
  { code: "V-001245", time: "Ayer, 18:40", customer: "Transportes del Sur SRL", methods: "Transferencia", total: 712800 },
];

export const DEBTORS = [
  { name: "Transportes del Sur SRL", balance: 2384000, limit: 3000000 },
  { name: "Martín Gómez", balance: 177175, limit: 500000 },
  { name: "Agro Los Pinos", balance: 964200, limit: null },
];

export const MOVEMENTS = [
  { product: "Pirelli Cinturato P1 175/65 R14", time: "Hoy, 11:42", reason: "Venta", tone: "slate", qty: -2 },
  { product: "Pirelli Scorpion ATR 265/70 R16", time: "Hoy, 08:30", reason: "Recepción", tone: "green", qty: 8 },
  { product: "Batería 12x75 libre mantenimiento", time: "Ayer, 17:10", reason: "Venta", tone: "slate", qty: -1 },
  { product: "Pirelli P7 205/55 R16", time: "Ayer, 12:02", reason: "Ajuste", tone: "amber", qty: -1 },
];

export const CUSTOMERS = ["Consumidor final", "Martín Gómez", "Transportes del Sur SRL", "Agro Los Pinos"];

export const PAYMENT_METHODS = ["Efectivo", "Transferencia", "Tarjeta"];

const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", minimumFractionDigits: 2 });

export function formatMoney(value) {
  return money.format(value);
}

export function stockState(product) {
  if (product.category === "Servicios") return { label: "Servicio", tone: "slate" };
  if (product.stock <= 0) return { label: "Sin stock", tone: "red" };
  if (product.stock <= product.min) return { label: "Reponer", tone: "amber" };
  return { label: "OK", tone: "green" };
}
