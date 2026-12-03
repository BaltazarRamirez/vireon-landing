import { useState } from "react";
import { CapaFila } from "./capas";
import logo from "./logo.png";

/**
 * Demo interactiva de La Sazón (solución gastronómica de VIREON). Replica la
 * interfaz real (~/Desktop/Trabajos/sistema-la-sazon): tema oscuro cálido,
 * crema como dorado y verde de marca para acciones. Productos y precios salen
 * de la carta pública; pedidos, clientes e insumos son de ejemplo. Las
 * hamburguesas y pizzitas del Menú se dibujan capa por capa en SVG (./capas).
 * Diseño fijo de 1280×800: se muestra dentro de ScaledFrame.
 */

// Paleta del sistema real (app/globals.css).
const C = {
  void: "#0f0e0c",
  char: "#151311",
  surface: "#211e1a",
  surface2: "#2a2621",
  line: "#3a342e",
  lineSoft: "rgba(247,236,216,0.09)",
  ink: "#f5eee3",
  inkSoft: "#a89f90",
  inkMute: "#71685c",
  gold: "#fce4b4",
  goldDim: "#d4bc8a",
  ember: "#1f6b3a",
  ok: "#5f9e58",
  warn: "#d4a84a",
  danger: "#c45c45",
  info: "#6a8f9e",
};

const SIZES = { hamburguesa: ["Simple", "Doble", "Triple"], pizzita: ["4 porc.", "8 porc."], bebida: ["Única"] };

const MENU = [
  { id: "m1", cat: "hamburguesa", name: "La Sazón", desc: "Cheddar, panceta ahumada, salsa La Sazón", prices: [12000, 14500, 16000] },
  { id: "m2", cat: "hamburguesa", name: "Americana", desc: "Cheddar, panceta, huevo a la chapa, salsita triple", prices: [12000, 14500, 16000] },
  { id: "m3", cat: "hamburguesa", name: "BBQ Onion", desc: "Cheddar, panceta, barbacoa, aros de cebolla", prices: [12000, 14500, 16000] },
  { id: "m4", cat: "hamburguesa", name: "La Culposa", desc: "Salsa de panceta, crispy, doble cheddar", prices: [12000, 14500, 16000] },
  { id: "m5", cat: "pizzita", name: "Margarita", desc: "Salsa de tomate, muzza, albahaca, oliva", prices: [13000, 15000] },
  { id: "m6", cat: "pizzita", name: "Fugazza", desc: "Salsa de tomate, muzza, cebollita en pluma", prices: [13000, 15000] },
  { id: "m7", cat: "pizzita", name: "3 Quesos", desc: "Muzza, parmesano, queso azul, oliva", prices: [13000, 16000] },
  { id: "m8", cat: "bebida", name: "Gaseosa 500 ml", desc: "Línea Coca-Cola", prices: [2500] },
];

const CATS = [
  { id: "hamburguesa", label: "Hamburguesitas" },
  { id: "pizzita", label: "Pizzitas" },
  { id: "bebida", label: "Bebidas" },
];

const INITIAL_ORDERS = [
  { n: 214, name: "Sofía R.", mode: "Delivery", channel: "WhatsApp", payment: "Transferencia", time: "21:08", ago: "hace 4 min", total: 29000, state: "En cocina", tone: "warn" },
  { n: 213, name: "Consumidor final", mode: "Take away", channel: "Mostrador", payment: "Efectivo", time: "21:03", ago: "hace 9 min", total: 14500, state: "Pendiente", tone: "info" },
  { n: 212, name: "Lucas M.", mode: "Delivery", channel: "App de delivery", payment: "Mercado Pago", time: "20:57", ago: "hace 15 min", total: 31500, state: "En camino", tone: "gold" },
  { n: 211, name: "Mesa 4", mode: "Salón", channel: "Mostrador", payment: "Débito", time: "20:49", ago: "hace 23 min", total: 41000, state: "En cocina", tone: "warn" },
];

// Ventas ya cerradas de hoy, para la vista Lista.
const CLOSED_SALES = [
  { n: 210, name: "Martina G.", mode: "Delivery", channel: "WhatsApp", payment: "Transferencia", time: "20:41", total: 26500, state: "Entregado", tone: "ok" },
  { n: 209, name: "Consumidor final", mode: "Take away", channel: "Mostrador", payment: "Efectivo", time: "20:33", total: 12000, state: "Entregado", tone: "ok" },
  { n: 208, name: "Mesa 2", mode: "Salón", channel: "Mostrador", payment: "Crédito", time: "20:20", total: 52500, state: "Entregado", tone: "ok" },
  { n: 207, name: "Julián P.", mode: "Delivery", channel: "Teléfono", payment: "Efectivo", time: "20:12", total: 18500, state: "Cancelado", tone: "danger" },
  { n: 206, name: "Consumidor final", mode: "Take away", channel: "Mostrador", payment: "Mercado Pago", time: "20:05", total: 16000, state: "Entregado", tone: "ok" },
];

const TABLES = [
  { n: 1 }, { n: 2, total: 52500, open: 0, since: "20:20" }, { n: 3 }, { n: 4, total: 41000, open: 1, since: "20:49" },
  { n: 5, total: 23500, open: 1, since: "21:01" }, { n: 6 }, { n: 7 }, { n: 8, total: 61000, open: 2, since: "20:38" },
  { n: 9 }, { n: 10 }, { n: 11, total: 14500, open: 1, since: "21:06" }, { n: 12 },
];

const CHANNELS = [
  { label: "Mostrador", share: 41 },
  { label: "WhatsApp", share: 33 },
  { label: "App de delivery", share: 18 },
  { label: "Teléfono", share: 8 },
];

const PAY_SHARE = [
  { label: "Efectivo", share: 36 },
  { label: "Transferencia", share: 29 },
  { label: "Mercado Pago", share: 22 },
  { label: "Débito / crédito", share: 13 },
];

const BY_CATEGORY = [
  { label: "Hamburguesitas", share: 58, color: "#fce4b4" },
  { label: "Pizzitas", share: 27, color: "#1f6b3a" },
  { label: "Bebidas", share: 10, color: "#6a8f9e" },
  { label: "Acompañamientos", share: 5, color: "#d4a84a" },
];

const BURGER_SIZES = [
  { label: "Simple", share: 46 },
  { label: "Doble", share: 38 },
  { label: "Triple", share: 16 },
];

const SUPPLIES = [
  { id: "s1", name: "Pan de papa", unit: "u.", stock: 18, min: 40, days: 0.6 },
  { id: "s2", name: "Medallón de carne 90 g", unit: "u.", stock: 64, min: 60, days: 2.1 },
  { id: "s3", name: "Cheddar en fetas", unit: "u.", stock: 120, min: 80, days: 3.4 },
  { id: "s4", name: "Panceta ahumada", unit: "kg", stock: 1.2, min: 2, days: 1.1 },
  { id: "s5", name: "Muzzarella", unit: "kg", stock: 6.5, min: 4, days: 4.2 },
  { id: "s6", name: "Prepizza individual", unit: "u.", stock: 35, min: 20, days: 5 },
  { id: "s7", name: "Aros de cebolla", unit: "kg", stock: 0, min: 1.5, days: 0 },
  { id: "s8", name: "Salsa La Sazón", unit: "l", stock: 3, min: 2, days: 3.8 },
];

const WEEK = [
  { label: "Jue", value: 38 },
  { label: "Vie", value: 61 },
  { label: "Sáb", value: 74 },
  { label: "Dom", value: 52 },
  { label: "Lun", value: 21 },
  { label: "Mar", value: 29 },
  { label: "Hoy", value: 33 },
];

const TOP = [
  { name: "La Sazón", units: 41 },
  { name: "Americana", units: 33 },
  { name: "Margarita", units: 27 },
  { name: "BBQ Onion", units: 22 },
];

const PAYMENTS = ["Efectivo", "Transferencia", "Mercado Pago"];

const pesos = (value) => `$ ${Math.round(value).toLocaleString("es-AR")}`;

const TONES = {
  ok: { color: C.ok, bg: "rgba(95,158,88,0.14)" },
  warn: { color: C.warn, bg: "rgba(212,168,74,0.14)" },
  danger: { color: C.danger, bg: "rgba(196,92,69,0.14)" },
  info: { color: C.info, bg: "rgba(106,143,158,0.14)" },
  gold: { color: C.gold, bg: "rgba(252,228,180,0.12)" },
};

function Chip({ tone = "gold", children }) {
  const t = TONES[tone];
  return (
    <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap" style={{ color: t.color, background: t.bg }}>
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-[0.85rem] ${className}`} style={{ background: C.surface, border: `1px solid ${C.lineSoft}` }}>
      {children}
    </div>
  );
}

function CardHead({ title, right }) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: `1px solid ${C.lineSoft}` }}>
      <h2 className="text-[15px] font-bold tracking-tight" style={{ color: C.ink }}>
        {title}
      </h2>
      {right && <span className="text-xs" style={{ color: C.inkSoft }}>{right}</span>}
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.1em] uppercase" style={{ color: C.goldDim }}>
      {children}
    </p>
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "ventas", label: "Ventas" },
  { label: "Stock" },
  { label: "Compras" },
  { label: "Proveedores" },
  { id: "menu", label: "Menú y recetas" },
  { label: "Clientes" },
  { label: "Fidelización" },
];

function Sidebar({ screen, onNavigate, orders }) {
  return (
    <aside className="flex w-60 shrink-0 flex-col" style={{ background: C.void, borderRight: `1px solid ${C.lineSoft}` }}>
      <div className="flex items-center gap-3 px-5 pt-6 pb-5" style={{ borderBottom: `1px solid ${C.lineSoft}` }}>
        <img src={logo} alt="" className="size-12 rounded-xl" />
        <div>
          <p className="text-[1.25rem] leading-none font-extrabold tracking-tight" style={{ color: C.ink }}>
            La <span style={{ color: C.gold }}>Sazón</span>
          </p>
          <p className="mt-1 text-[11px]" style={{ color: C.inkMute }}>
            Panel de gestión
          </p>
        </div>
      </div>

      <div className="px-3 pt-4">
        <button
          type="button"
          onClick={() => onNavigate("venta")}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[14px] font-semibold"
          style={{ background: screen === "venta" ? "#15522c" : C.ember, color: C.ink }}
        >
          <span className="text-lg leading-none">+</span> Nueva venta
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4" aria-label="Menú de la demo">
        {NAV.map((item) => {
          const active = item.id === screen;
          const enabled = Boolean(item.id);
          const count = item.id === "ventas" ? orders : 0;
          return (
            <button
              key={item.label}
              type="button"
              disabled={!enabled}
              onClick={() => enabled && onNavigate(item.id)}
              title={enabled ? undefined : "Disponible en el sistema completo"}
              className="flex w-full items-center gap-3 rounded-xl border-l-2 px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors"
              style={{
                background: active ? "rgba(252,228,180,0.1)" : "transparent",
                borderColor: active ? C.gold : "transparent",
                color: active ? C.ink : enabled ? C.inkSoft : C.inkMute,
                cursor: enabled ? "pointer" : "default",
                opacity: enabled ? 1 : 0.55,
              }}
            >
              <span className="size-1.5 rounded-full" style={{ background: active ? C.gold : enabled ? C.goldDim : C.line }} />
              <span className="flex-1">{item.label}</span>
              {count > 0 && (
                <span
                  className="flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold"
                  style={{ background: item.id === "stock" ? C.danger : "rgba(255,255,255,0.1)", color: "#fff" }}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-6 py-5 text-center text-[11px]" style={{ borderTop: `1px solid ${C.lineSoft}`, color: C.inkMute }}>
        Desarrollado por <span className="font-semibold" style={{ color: C.inkSoft }}>VIREON</span>
      </div>
    </aside>
  );
}

/* -------------------------------- Dashboard ------------------------------- */

function Donut({ data }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const starts = data.map((_, index) => data.slice(0, index).reduce((sum, item) => sum + (item.share / 100) * circumference, 0));
  return (
    <svg viewBox="0 0 140 140" className="size-36 -rotate-90" aria-hidden="true">
      <circle cx="70" cy="70" r={radius} fill="none" stroke={C.surface2} strokeWidth="18" />
      {data.map((item, index) => {
        const length = (item.share / 100) * circumference;
        return <circle key={item.label} cx="70" cy="70" r={radius} fill="none" stroke={item.color} strokeWidth="18" strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-starts[index]} />;
      })}
    </svg>
  );
}

function ShareBars({ rows, color }) {
  return (
    <ul className="space-y-2.5">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="flex justify-between text-xs">
            <span style={{ color: C.ink }}>{row.label}</span>
            <span className="tabular-nums" style={{ color: C.inkSoft }}>
              {row.share}%
            </span>
          </div>
          <div className="mt-1 h-1.5 rounded-full" style={{ background: C.surface2 }}>
            <div className="h-1.5 rounded-full" style={{ width: `${row.share}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

const PERIODS = [
  { id: "hoy", label: "Hoy", title: "Cómo viene el día", scale: 1 },
  { id: "semana", label: "Semana", title: "Cómo viene la semana", scale: 6.4 },
  { id: "mes", label: "Mes", title: "Cómo viene el mes", scale: 27.5 },
];

function DashboardScreen({ orders, sales, onNavigate }) {
  const [periodId, setPeriodId] = useState("hoy");
  const period = PERIODS.find((p) => p.id === periodId);
  const max = Math.max(...WEEK.map((d) => d.value));
  const critical = SUPPLIES.filter((s) => s.stock <= s.min);
  const count = Math.round(sales.count * period.scale);
  const total = sales.total * period.scale;
  const kpis = [
    { label: `Ventas · ${period.label.toLowerCase()}`, value: String(count), accent: C.ember, hint: periodId === "hoy" ? "1 cancelada" : `${Math.round(period.scale * 1.4)} canceladas` },
    { label: `Ingresos · ${period.label.toLowerCase()}`, value: pesos(total), accent: C.gold },
    { label: "Ticket promedio", value: pesos(total / count), accent: C.ink, hint: `${Math.round(count * 0.42)} clientes identificados` },
    { label: "Margen bruto", value: "64%", accent: C.ok, hint: "según costo de recetas" },
    { label: "Insumos bajos", value: String(critical.length), accent: C.danger, hint: critical.slice(0, 2).map((c) => c.name).join(", ") },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Martes 2 de diciembre</Eyebrow>
          <h1 className="mt-2 text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
            {period.title}
          </h1>
        </div>
        <div className="flex gap-1 rounded-xl p-1" style={{ background: C.void, border: `1px solid ${C.lineSoft}` }}>
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriodId(p.id)}
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold"
              style={periodId === p.id ? { background: C.gold, color: C.void } : { color: C.inkSoft }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Eyebrow>Necesita atención</Eyebrow>
        <div className="mt-2 grid grid-cols-3 gap-3">
          {[
            { count: critical.length, label: "Insumos bajo el mínimo", detail: critical.map((c) => c.name).slice(0, 3).join(", "), tone: "danger" },
            { count: orders.length, label: "Pedidos en curso", detail: "Pendientes, en cocina o en camino", tone: "warn", go: "ventas" },
            { count: 2, label: "Cupones por vencer", detail: "En los próximos 7 días", tone: "info" },
          ].map((alert) => (
            <button
              key={alert.label}
              type="button"
              onClick={() => alert.go && onNavigate(alert.go)}
              className="flex items-center gap-4 rounded-[0.85rem] px-4 py-3 text-left"
              style={{ background: TONES[alert.tone].bg, border: `1px solid ${TONES[alert.tone].color}40`, cursor: alert.go ? "pointer" : "default" }}
            >
              <span className="text-[1.8rem] leading-none font-bold tabular-nums" style={{ color: TONES[alert.tone].color }}>
                {alert.count}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold" style={{ color: C.ink }}>
                  {alert.label}
                </span>
                <span className="block truncate text-xs" style={{ color: C.inkSoft }}>
                  {alert.detail}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="relative overflow-hidden p-5">
            <span className="absolute -top-8 -right-8 size-20 rounded-full opacity-10" style={{ background: kpi.accent }} />
            <Eyebrow>{kpi.label}</Eyebrow>
            <p className="mt-2 text-[1.55rem] leading-tight font-bold tracking-tight tabular-nums" style={{ color: C.ink }}>
              {kpi.value}
            </p>
            {kpi.hint && (
              <p className="mt-1 truncate text-[11px]" style={{ color: C.inkMute }}>
                {kpi.hint}
              </p>
            )}
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2">
          <CardHead title="Ventas por día" right="Últimos 7 días" />
          <div className="flex h-52 items-end gap-3 px-6 pt-6 pb-4">
            {WEEK.map((day) => (
              <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[11px] tabular-nums" style={{ color: C.inkSoft }}>
                  {day.value}
                </span>
                <div className="w-full rounded-t-md" style={{ height: `${(day.value / max) * 130}px`, background: day.label === "Hoy" ? C.gold : "rgba(31,107,58,0.75)" }} />
                <span className="text-[11px]" style={{ color: C.inkMute }}>
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHead title="Por categoría" />
          <div className="flex items-center gap-4 px-5 py-4">
            <Donut data={BY_CATEGORY} />
            <ul className="space-y-2 text-xs">
              {BY_CATEGORY.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="size-2.5 rounded-sm" style={{ background: item.color }} />
                  <span style={{ color: C.ink }}>{item.label}</span>
                  <span style={{ color: C.inkSoft }}>{item.share}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="px-5 pb-4">
            <Eyebrow>Hamburguesas por tamaño</Eyebrow>
            <div className="mt-2 flex h-2 overflow-hidden rounded-full">
              {BURGER_SIZES.map((size, index) => (
                <span key={size.label} style={{ width: `${size.share}%`, background: [C.gold, C.goldDim, C.ember][index] }} />
              ))}
            </div>
            <p className="mt-1.5 text-[11px]" style={{ color: C.inkSoft }}>
              {BURGER_SIZES.map((size) => `${size.label} ${size.share}%`).join(" · ")}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <Card>
          <CardHead title="En curso" right={<button type="button" onClick={() => onNavigate("ventas")} style={{ color: C.gold }}>Ir a la cola →</button>} />
          <ul>
            {orders.slice(0, 4).map((order) => (
              <li key={order.n} className="flex items-center justify-between px-5 py-2.5" style={{ borderTop: `1px solid ${C.lineSoft}` }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: C.ink }}>
                    #{order.n} · {order.name}
                  </p>
                  <p className="text-xs" style={{ color: C.inkSoft }}>
                    {order.mode} · {order.ago}
                  </p>
                </div>
                <Chip tone={order.tone}>{order.state}</Chip>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHead title="Lo que más se vendió" right={<button type="button" onClick={() => onNavigate("menu")} style={{ color: C.gold }}>Ver menú →</button>} />
          <ul className="space-y-3 px-5 py-4">
            {TOP.map((item, index) => (
              <li key={item.name} className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full text-xs font-bold" style={{ background: index === 0 ? C.gold : C.surface2, color: index === 0 ? C.void : C.ink }}>
                  {index + 1}
                </span>
                <span className="flex-1 text-sm" style={{ color: C.ink }}>
                  {item.name}
                </span>
                <span className="text-sm tabular-nums" style={{ color: C.inkSoft }}>
                  {Math.round(item.units * period.scale)} u.
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHead title="Canal y pago" />
          <div className="grid grid-cols-2 gap-5 px-5 py-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: C.goldDim }}>
                Por dónde compran
              </p>
              <ShareBars rows={CHANNELS} color={C.ember} />
            </div>
            <div>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: C.goldDim }}>
                Cómo pagan
              </p>
              <ShareBars rows={PAY_SHARE} color={C.gold} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------- Nueva venta ------------------------------ */

function SaleScreen({ nextNumber, onConfirm }) {
  const [cat, setCat] = useState("hamburguesa");
  const [ticket, setTicket] = useState([{ key: "m1-0", name: "La Sazón", size: "Simple", price: 12000, qty: 2 }]);
  const [mode, setMode] = useState("Take away");
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [done, setDone] = useState(null);

  const add = (product, sizeIndex) => {
    const key = `${product.id}-${sizeIndex}`;
    const size = SIZES[product.cat][sizeIndex];
    setTicket((prev) =>
      prev.some((line) => line.key === key)
        ? prev.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line))
        : [...prev, { key, name: product.name, size, price: product.prices[sizeIndex], qty: 1 }],
    );
  };
  const change = (key, delta) =>
    setTicket((prev) => prev.map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line)).filter((line) => line.qty > 0));
  const total = ticket.reduce((sum, line) => sum + line.price * line.qty, 0);
  const inCart = (key) => ticket.find((line) => line.key === key)?.qty ?? 0;

  if (done) {
    return (
      <Card className="mx-auto mt-16 max-w-lg p-10 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full text-2xl" style={{ background: "rgba(95,158,88,0.15)", color: C.ok }}>
          ✓
        </div>
        <h2 className="mt-5 text-2xl font-bold" style={{ color: C.ink }}>
          Venta #{done.n} registrada
        </h2>
        <p className="mt-2 text-sm" style={{ color: C.inkSoft }}>
          {done.mode} · {done.payment} · {pesos(done.total)}
        </p>
        <p className="mt-1 text-xs" style={{ color: C.goldDim }}>
          Ya aparece en “En curso” del Dashboard y en Ventas.
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(null);
            setTicket([]);
          }}
          className="mt-7 rounded-lg px-5 py-2.5 text-sm font-semibold"
          style={{ background: C.ember, color: C.ink }}
        >
          + Otra venta
        </button>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-5">
      <div className="space-y-3">
        <div className="flex gap-2">
          {CATS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCat(item.id)}
              className="rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors"
              style={
                cat === item.id
                  ? { background: "rgba(252,228,180,0.15)", color: C.gold, borderColor: "rgba(252,228,180,0.5)" }
                  : { background: C.surface, color: C.inkSoft, borderColor: C.line }
              }
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {MENU.filter((item) => item.cat === cat).map((product) => (
            <Card key={product.id} className="p-3.5">
              <p className="text-[15px] leading-tight font-semibold" style={{ color: C.ink }}>
                {product.name}
              </p>
              <p className="mt-0.5 truncate text-xs" style={{ color: C.inkSoft }}>
                {product.desc}
              </p>
              <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${product.prices.length}, minmax(0, 1fr))` }}>
                {product.prices.map((price, index) => {
                  const count = inCart(`${product.id}-${index}`);
                  return (
                    <button
                      key={price + SIZES[product.cat][index]}
                      type="button"
                      onClick={() => add(product, index)}
                      className="relative rounded-lg border px-2 py-2.5 text-center transition-colors"
                      style={{ background: count ? "rgba(31,107,58,0.12)" : C.char, borderColor: count ? C.ember : C.line }}
                    >
                      <span className="block text-[13px] font-semibold" style={{ color: C.ink }}>
                        {SIZES[product.cat][index]}
                      </span>
                      <span className="block text-xs tabular-nums" style={{ color: C.inkSoft }}>
                        {pesos(price)}
                      </span>
                      {count > 0 && (
                        <span className="absolute -top-2 -right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold text-white" style={{ background: C.ember }}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHead title="Ticket" right={ticket.length ? `${ticket.length} ítems` : ""} />
        <div className="space-y-4 px-5 py-4">
          {ticket.length === 0 ? (
            <p className="py-3 text-center text-sm" style={{ color: C.inkSoft }}>
              Tocá un tamaño para cargar productos.
            </p>
          ) : (
            <ul className="space-y-2">
              {ticket.map((line) => (
                <li key={line.key} className="flex items-center gap-2">
                  <div className="flex items-center rounded-md" style={{ border: `1px solid ${C.line}` }}>
                    <button type="button" onClick={() => change(line.key, -1)} className="size-7" style={{ color: C.inkSoft }} aria-label="Uno menos">
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-semibold tabular-nums" style={{ color: C.ink }}>
                      {line.qty}
                    </span>
                    <button type="button" onClick={() => change(line.key, 1)} className="size-7" style={{ color: C.inkSoft }} aria-label="Uno más">
                      +
                    </button>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm" style={{ color: C.ink }}>
                      {line.name}
                    </p>
                    <p className="text-[11px]" style={{ color: C.inkSoft }}>
                      {line.size}
                    </p>
                  </div>
                  <span className="text-sm tabular-nums" style={{ color: C.ink }}>
                    {pesos(line.price * line.qty)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="space-y-3 pt-4" style={{ borderTop: `1px solid ${C.line}` }}>
            <div>
              <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.06em] uppercase" style={{ color: C.inkSoft }}>
                Modalidad
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {["Take away", "Delivery", "Salón"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMode(option)}
                    className="rounded-lg py-1.5 text-xs font-medium"
                    style={mode === option ? { background: C.gold, color: C.void } : { background: C.char, color: C.inkSoft, border: `1px solid ${C.line}` }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.06em] uppercase" style={{ color: C.inkSoft }}>
                Pago
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {PAYMENTS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPayment(option)}
                    className="rounded-lg py-1.5 text-[11px] font-medium"
                    style={payment === option ? { background: C.gold, color: C.void } : { background: C.char, color: C.inkSoft, border: `1px solid ${C.line}` }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-sm" style={{ color: C.inkSoft }}>
                Total
              </span>
              <span className="text-2xl font-bold tabular-nums" style={{ color: C.ink }}>
                {pesos(total)}
              </span>
            </div>
            <button
              type="button"
              disabled={!ticket.length}
              onClick={() => {
                const sale = { n: nextNumber, mode, payment, total };
                onConfirm(sale);
                setDone(sale);
              }}
              className="w-full rounded-lg py-3 text-sm font-semibold disabled:opacity-40"
              style={{ background: C.ember, color: C.ink }}
            >
              Registrar venta
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* --------------------------------- Ventas --------------------------------- */

const NEXT_STATE = {
  Pendiente: { state: "En cocina", tone: "warn" },
  "En cocina": { state: "En camino", tone: "gold" },
  "En camino": { state: "Entregado", tone: "ok" },
};

function Summary({ label, value, detail }) {
  return (
    <Card className="px-5 py-4">
      <Eyebrow>{label}</Eyebrow>
      <p className="mt-1.5 text-[1.4rem] font-bold tabular-nums" style={{ color: C.ink }}>
        {value}
      </p>
      {detail && (
        <p className="text-[11px]" style={{ color: C.inkMute }}>
          {detail}
        </p>
      )}
    </Card>
  );
}

function OrdersScreen({ orders, onAdvance, onNew }) {
  const [view, setView] = useState("cola");
  const open = orders.filter((o) => o.state !== "Entregado");
  const all = [...orders, ...CLOSED_SALES];
  const valid = all.filter((o) => o.state !== "Cancelado");
  const income = valid.reduce((sum, o) => sum + o.total, 0);
  const busy = TABLES.filter((t) => t.total);

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
            Ventas
          </h1>
          <p className="mt-1 text-sm" style={{ color: C.inkSoft }}>
            {view === "cola" ? "Cola del momento" : view === "mesas" ? "Pedidos por mesa · total a cobrar" : "Hoy"}
          </p>
        </div>
        <button type="button" onClick={onNew} className="rounded-lg px-4 py-2 text-sm font-semibold" style={{ background: C.ember, color: C.ink }}>
          + Nueva venta
        </button>
      </div>

      <div className="flex w-fit gap-1 rounded-xl p-1" style={{ background: C.surface, border: `1px solid ${C.lineSoft}` }}>
        {[
          { id: "cola", label: `Cola (${open.length})` },
          { id: "mesas", label: "Mesas" },
          { id: "lista", label: "Lista" },
        ].map((tab) => (
          <button key={tab.id} type="button" onClick={() => setView(tab.id)} className="rounded-lg px-3.5 py-1.5 text-xs font-medium" style={view === tab.id ? { background: C.ink, color: C.void } : { color: C.inkSoft }}>
            {tab.label}
          </button>
        ))}
      </div>

      {view === "cola" && (
        <div className="grid grid-cols-4 gap-4">
          {["Pendiente", "En cocina", "En camino", "Entregado"].map((column) => {
            const items = orders.filter((o) => o.state === column);
            return (
              <div key={column}>
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: C.goldDim }}>
                    {column}
                  </span>
                  <span className="text-xs tabular-nums" style={{ color: C.inkMute }}>
                    {items.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {items.map((order) => {
                    const next = NEXT_STATE[order.state];
                    return (
                      <Card key={order.n} className="p-4">
                        <div className="flex items-start justify-between">
                          <p className="text-xl font-bold" style={{ color: C.ink }}>
                            #{order.n}
                          </p>
                          <span className="text-sm font-semibold tabular-nums" style={{ color: C.gold }}>
                            {pesos(order.total)}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium" style={{ color: C.ink }}>
                          {order.name}
                        </p>
                        <p className="text-xs" style={{ color: C.inkSoft }}>
                          {order.mode} · {order.channel} · {order.ago}
                        </p>
                        {next && (
                          <button type="button" onClick={() => onAdvance(order.n, next)} className="mt-3 w-full rounded-lg py-1.5 text-xs font-semibold" style={{ background: C.surface2, color: C.ink, border: `1px solid ${C.line}` }}>
                            Pasar a “{next.state}”
                          </button>
                        )}
                      </Card>
                    );
                  })}
                  {items.length === 0 && (
                    <div className="rounded-[0.85rem] py-6 text-center text-xs" style={{ border: `1px dashed ${C.line}`, color: C.inkMute }}>
                      Sin pedidos
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === "mesas" && (
        <>
          <div className="grid grid-cols-4 gap-3">
            <Summary label="Mesas del salón" value="12" />
            <Summary label="Con pedidos" value={String(busy.length)} detail={`${12 - busy.length} libres`} />
            <Summary label="Total a cobrar" value={pesos(busy.reduce((a, t) => a + t.total, 0))} />
            <Summary label="Pedidos abiertos" value={String(busy.reduce((a, t) => a + t.open, 0))} />
          </div>
          <div className="grid grid-cols-6 gap-3">
            {TABLES.map((table) => (
              <Card key={table.n} className="flex aspect-square flex-col justify-between p-3.5" >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold" style={{ color: table.total ? C.ink : C.inkMute }}>
                    Mesa {table.n}
                  </span>
                  <span className="size-2 rounded-full" style={{ background: table.total ? (table.open ? C.warn : C.ok) : C.line }} />
                </div>
                {table.total ? (
                  <div>
                    <p className="text-base font-bold tabular-nums" style={{ color: C.gold }}>
                      {pesos(table.total)}
                    </p>
                    <p className="text-[11px]" style={{ color: C.inkSoft }}>
                      desde {table.since} · {table.open ? `${table.open} en cocina` : "para cobrar"}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs" style={{ color: C.inkMute }}>
                    Libre
                  </p>
                )}
              </Card>
            ))}
          </div>
        </>
      )}

      {view === "lista" && (
        <>
          <div className="grid grid-cols-4 gap-3">
            <Summary label="Ventas" value={String(valid.length)} detail={`${all.length - valid.length} cancelada`} />
            <Summary label="Ingresos" value={pesos(income)} />
            <Summary label="Ticket promedio" value={pesos(income / valid.length)} />
            <Summary label="Regalado con cupones" value={pesos(3500)} />
          </div>
          <Card className="overflow-hidden">
            <table className="w-full text-sm">
              <thead style={{ background: "rgba(0,0,0,0.18)" }}>
                <tr>
                  {["#", "Hora", "Cliente", "Modalidad", "Canal", "Pago", "Total", "Estado"].map((head) => (
                    <th key={head} className={`px-4 py-3 text-[0.68rem] font-semibold tracking-[0.06em] uppercase ${head === "Total" ? "text-right" : "text-left"}`} style={{ color: C.inkMute }}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {all.map((sale) => (
                  <tr key={sale.n} style={{ borderTop: `1px solid ${C.lineSoft}`, opacity: sale.state === "Cancelado" ? 0.55 : 1 }}>
                    <td className="px-4 py-2.5 font-semibold" style={{ color: C.ink }}>
                      #{sale.n}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums" style={{ color: C.inkSoft }}>
                      {sale.time}
                    </td>
                    <td className="px-4 py-2.5" style={{ color: C.ink }}>
                      {sale.name}
                    </td>
                    <td className="px-4 py-2.5" style={{ color: C.inkSoft }}>
                      {sale.mode}
                    </td>
                    <td className="px-4 py-2.5" style={{ color: C.inkSoft }}>
                      {sale.channel}
                    </td>
                    <td className="px-4 py-2.5" style={{ color: C.inkSoft }}>
                      {sale.payment}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold tabular-nums" style={{ color: C.ink }}>
                      {pesos(sale.total)}
                    </td>
                    <td className="px-4 py-2.5">
                      <Chip tone={sale.tone}>{sale.state}</Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </div>
  );
}

/* ------------------------------ Menú y recetas ----------------------------- */

// Recetas por capas (de arriba hacia abajo). En doble y triple se repite
// cheddar + carne, igual que en el editor real.
const RECIPES = [
  { id: "r1", cat: "hamburguesa", name: "La Sazón", desc: "Cheddar, panceta ahumada, salsa La Sazón", top: ["panceta"], sauce: ["salsa_sazon"], cheese: 1, prices: [12000, 14500, 16000], costs: [3400, 5100, 6600], sold: 58 },
  { id: "r2", cat: "hamburguesa", name: "Americana", desc: "Cheddar, panceta ahumada, huevo a la chapa, salsita triple", top: ["huevo", "panceta"], sauce: ["salsa_triple"], cheese: 1, prices: [12000, 14500, 16000], costs: [3400, 5100, 6600], sold: 36 },
  { id: "r3", cat: "hamburguesa", name: "Clásica", desc: "Cheddar, huevo a punto, lechuga, tomate, cebolla morada, salsa triple", top: ["lechuga", "tomate", "cebolla_morada", "huevo"], sauce: ["salsa_triple"], cheese: 1, prices: [12000, 14500, 16000], costs: [3200, 4800, 6200], sold: 64 },
  { id: "r4", cat: "hamburguesa", name: "BBQ Onion", desc: "Cheddar, panceta ahumada, barbacoa, aros de cebolla", top: ["aros", "panceta"], sauce: ["bbq"], cheese: 1, prices: [12000, 14500, 16000], costs: [3500, 5200, 6800], sold: 28 },
  { id: "r5", cat: "hamburguesa", name: "La Culposa", desc: "Salsa de panceta, crispy crocante, panceta, doble cheddar", top: ["crispy", "panceta"], sauce: ["salsa_panceta"], cheese: 2, prices: [12000, 14500, 16000], costs: [3800, 5600, 7200], sold: 45 },
  { id: "r6", cat: "hamburguesa", name: "Caramelizada", desc: "Cheddar, panceta, cebolla caramelizada a la chapa, salsita triple", top: ["cebolla_caramelizada", "panceta"], sauce: ["salsa_triple"], cheese: 1, prices: [12000, 14500, 16000], costs: [3300, 5000, 6500], sold: 31 },
  { id: "r7", cat: "hamburguesa", name: "Onion Pickles Lover", desc: "Cebolla, pepinos encurtidos, cheddar, panceta, mostaza y ketchup", top: ["cebolla", "pepinos", "panceta"], sauce: ["mostaza"], cheese: 1, prices: [12000, 14500, 16000], costs: [3300, 5000, 6500], sold: 27 },
  { id: "p1", cat: "pizzita", name: "Margarita", desc: "Salsa de tomate, muzza, albahaca, oliva", layers: ["oliva", "albahaca", "muzza", "salsa_tomate", "masa"], prices: [13000, 15000], costs: [3100, 5800], sold: 30 },
  { id: "p2", cat: "pizzita", name: "Pepperoni", desc: "Salsa de tomate, muzza, pepperonis", layers: ["pepperoni", "muzza", "salsa_tomate", "masa"], prices: [13000, 15000], costs: [3500, 6600], sold: 38 },
  { id: "p3", cat: "pizzita", name: "Jamón y Morrones", desc: "Salsa de tomate, muzza, jamón, morrones asados, oliva", layers: ["oliva", "morrones", "jamon", "muzza", "salsa_tomate", "masa"], prices: [14000, 16000], costs: [3900, 7400], sold: 26 },
  { id: "p4", cat: "pizzita", name: "Cherrys y Albahaca", desc: "Salsa de tomate, muzza, cherrys, albahaca, oliva", layers: ["oliva", "albahaca", "cherry", "muzza", "salsa_tomate", "masa"], prices: [14000, 16000], costs: [3600, 6800], sold: 19 },
  { id: "p5", cat: "pizzita", name: "3 Quesos", desc: "Muzza, parmesano, queso azul, oliva", layers: ["oliva", "azul", "parmesano", "muzza", "masa"], prices: [13000, 16000], costs: [3800, 7200], sold: 24 },
  { id: "p6", cat: "pizzita", name: "Fugazza", desc: "Salsa de tomate, muzza, cebollita en pluma", layers: ["cebolla_pluma", "muzza", "salsa_tomate", "masa"], prices: [13000, 15000], costs: [3200, 6000], sold: 21 },
];

function layersFor(recipe, sizeIndex) {
  if (recipe.cat === "pizzita") return recipe.layers;
  const stack = ["pan_arriba", ...recipe.top, ...recipe.sauce];
  for (let i = 0; i <= sizeIndex; i += 1) {
    for (let c = 0; c < recipe.cheese; c += 1) stack.push("cheddar");
    stack.push("carne");
  }
  return [...stack, "pan_abajo"];
}

const marginOf = (price, cost) => Math.round(((price - cost) / price) * 100);
const marginTone = (margin) => (margin >= 70 ? "ok" : margin >= 60 ? "gold" : "warn");

function MenuScreen() {
  const [cat, setCat] = useState("hamburguesa");
  const [selectedId, setSelectedId] = useState("r1");
  const [sizeIndex, setSizeIndex] = useState(0);
  const list = RECIPES.filter((r) => r.cat === cat);
  const recipe = RECIPES.find((r) => r.id === selectedId) ?? list[0];
  const size = Math.min(sizeIndex, recipe.prices.length - 1);
  const layers = layersFor(recipe, size);
  const margin = marginOf(recipe.prices[size], recipe.costs[size]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
          Menú y recetas
        </h1>
        <p className="mt-1 text-sm" style={{ color: C.inkSoft }}>
          Precios, costo de cada producto según su receta y margen por tamaño.
        </p>
      </div>

      <div className="flex w-fit gap-1.5 rounded-xl p-1" style={{ background: C.void, border: `1px solid ${C.lineSoft}` }}>
        {[
          { id: "hamburguesa", label: "Hamburguesitas" },
          { id: "pizzita", label: "Pizzitas" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setCat(tab.id);
              setSelectedId(RECIPES.find((r) => r.cat === tab.id).id);
              setSizeIndex(0);
            }}
            className="rounded-lg px-3.5 py-1.5 text-xs font-semibold"
            style={cat === tab.id ? { background: C.gold, color: C.void } : { color: C.inkSoft }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1.35fr_1fr] gap-5">
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(0,0,0,0.18)" }}>
              <tr>
                {["Producto", ...SIZES[cat], "Margen"].map((head, index) => (
                  <th key={head} className={`px-3 py-3 text-[0.68rem] font-semibold tracking-[0.06em] uppercase ${index ? "text-right" : "text-left"}`} style={{ color: C.inkMute }}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((item) => {
                const active = item.id === recipe.id;
                const m = marginOf(item.prices[0], item.costs[0]);
                return (
                  <tr key={item.id} onClick={() => setSelectedId(item.id)} className="cursor-pointer" style={{ borderTop: `1px solid ${C.lineSoft}`, background: active ? "rgba(252,228,180,0.07)" : "transparent" }}>
                    <td className="px-3 py-2.5">
                      <p className="font-semibold" style={{ color: active ? C.gold : C.ink }}>
                        {item.name}
                      </p>
                      <p className="max-w-[13rem] truncate text-[11px]" style={{ color: C.inkMute }}>
                        {item.sold} vendidas en 30 días
                      </p>
                    </td>
                    {item.prices.map((price, index) => (
                      <td key={index} className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums" style={{ color: C.ink }}>
                        {pesos(price)}
                      </td>
                    ))}
                    <td className="px-3 py-2.5 text-right">
                      <Chip tone={marginTone(m)}>{m}%</Chip>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Eyebrow>{cat === "hamburguesa" ? "Hamburguesa armada" : "Pizzita armada"}</Eyebrow>
              <h2 className="mt-1 text-xl font-bold" style={{ color: C.ink }}>
                {recipe.name}
              </h2>
            </div>
            <div className="flex gap-1 rounded-lg p-1" style={{ background: C.void }}>
              {SIZES[cat].map((label, index) => (
                <button key={label} type="button" onClick={() => setSizeIndex(index)} className="rounded-md px-2.5 py-1 text-[11px] font-semibold" style={size === index ? { background: C.gold, color: C.void } : { color: C.inkSoft }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div key={`${recipe.id}-${size}`} className="mt-4 rounded-xl px-3 py-4" style={{ background: C.char }}>
            {layers.map((capa, index) => (
              <CapaFila key={`${capa}-${index}`} capa={capa} first={index === 0} overlap={cat === "pizzita" ? -6 : -10} />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg py-2" style={{ background: C.surface2 }}>
              <p className="text-[11px]" style={{ color: C.inkMute }}>
                Precio
              </p>
              <p className="font-bold tabular-nums" style={{ color: C.ink }}>
                {pesos(recipe.prices[size])}
              </p>
            </div>
            <div className="rounded-lg py-2" style={{ background: C.surface2 }}>
              <p className="text-[11px]" style={{ color: C.inkMute }}>
                Costo receta
              </p>
              <p className="font-bold tabular-nums" style={{ color: C.ink }}>
                {pesos(recipe.costs[size])}
              </p>
            </div>
            <div className="rounded-lg py-2" style={{ background: C.surface2 }}>
              <p className="text-[11px]" style={{ color: C.inkMute }}>
                Margen
              </p>
              <p className="font-bold tabular-nums" style={{ color: TONES[marginTone(margin)].color }}>
                {margin}%
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function LaSazonDemo() {
  // Arranca en el Menú: las hamburguesas armadas son lo más visual.
  const [screen, setScreen] = useState("menu");
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [sales, setSales] = useState({ count: 33, total: 486500 });
  const nextNumber = Math.max(...orders.map((order) => order.n)) + 1;

  const confirm = (sale) => {
    const time = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
    setOrders((prev) => [{ n: sale.n, name: "Consumidor final", mode: sale.mode, channel: "Mostrador", payment: sale.payment, time, total: sale.total, ago: "recién", state: "Pendiente", tone: "info" }, ...prev]);
    setSales((prev) => ({ count: prev.count + 1, total: prev.total + sale.total }));
  };
  const advance = (n, next) => setOrders((prev) => prev.map((order) => (order.n === n ? { ...order, ...next } : order)));
  const open = orders.filter((order) => order.state !== "Entregado").length;

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden text-left antialiased" style={{ background: C.char, color: C.ink }}>
      <Sidebar screen={screen} onNavigate={setScreen} orders={open} />
      <main className="flex-1 overflow-y-auto px-9 py-8">
        {screen === "dashboard" && <DashboardScreen orders={orders.filter((o) => o.state !== "Entregado")} sales={sales} onNavigate={setScreen} />}
        {screen === "venta" && <SaleScreen nextNumber={nextNumber} onConfirm={confirm} />}
        {screen === "ventas" && <OrdersScreen orders={orders} onAdvance={advance} onNew={() => setScreen("venta")} />}
        {screen === "menu" && <MenuScreen />}
      </main>
    </div>
  );
}

export default LaSazonDemo;
