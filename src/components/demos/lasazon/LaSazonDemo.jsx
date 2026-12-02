import { useState } from "react";
import logo from "./logo.png";

/**
 * Demo interactiva de La Sazón (solución gastronómica de VIREON). Replica la
 * interfaz real (~/Desktop/Trabajos/sistema-la-sazon): tema oscuro cálido,
 * crema como dorado y verde de marca para acciones. Productos y precios salen
 * de la carta pública; pedidos, clientes e insumos son de ejemplo.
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
  { n: 214, name: "Sofía R.", mode: "Delivery", ago: "hace 4 min", state: "En preparación", tone: "warn" },
  { n: 213, name: "Consumidor final", mode: "Take away", ago: "hace 9 min", state: "Pendiente", tone: "info" },
  { n: 212, name: "Lucas M.", mode: "Delivery", ago: "hace 15 min", state: "En camino", tone: "gold" },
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
  { id: "stock", label: "Stock" },
  { label: "Compras" },
  { label: "Proveedores" },
  { label: "Menú y recetas" },
  { label: "Clientes" },
  { label: "Fidelización" },
];

function Sidebar({ screen, onNavigate, orders, lowStock }) {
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
          const count = item.id === "ventas" ? orders : item.id === "stock" ? lowStock : 0;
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

function DashboardScreen({ orders, sales, onNavigate }) {
  const max = Math.max(...WEEK.map((d) => d.value));
  const critical = SUPPLIES.filter((s) => s.stock <= s.min);
  const kpis = [
    { label: "Ventas · hoy", value: String(sales.count), accent: C.ember },
    { label: "Ingresos · hoy", value: pesos(sales.total), accent: C.gold },
    { label: "Ticket promedio", value: pesos(sales.total / sales.count), accent: C.ink },
    { label: "Margen bruto", value: "64%", accent: C.ok },
    { label: "Insumos bajos", value: String(critical.length), accent: C.danger },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Eyebrow>Martes · demo con datos de ejemplo</Eyebrow>
        <h1 className="mt-2 text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
          Cómo viene el día
        </h1>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="relative overflow-hidden p-5">
            <span className="absolute -top-8 -right-8 size-20 rounded-full opacity-10" style={{ background: kpi.accent }} />
            <Eyebrow>{kpi.label}</Eyebrow>
            <p className="mt-2 text-[1.7rem] leading-tight font-bold tracking-tight tabular-nums" style={{ color: C.ink }}>
              {kpi.value}
            </p>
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
                <div
                  className="w-full rounded-t-md"
                  style={{ height: `${(day.value / max) * 130}px`, background: day.label === "Hoy" ? C.gold : "rgba(31,107,58,0.75)" }}
                />
                <span className="text-[11px]" style={{ color: C.inkMute }}>
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHead title="Lo que más se vendió" right="hoy" />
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
                  {item.units} u.
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Card>
          <CardHead title="En curso" right={`${orders.length} pedidos`} />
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
          <CardHead title="Stock crítico" right={<button type="button" onClick={() => onNavigate("stock")} style={{ color: C.gold }}>Ver stock →</button>} />
          <ul>
            {critical.slice(0, 4).map((item) => (
              <li key={item.id} className="flex items-center justify-between px-5 py-2.5" style={{ borderTop: `1px solid ${C.lineSoft}` }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: C.ink }}>
                    {item.name}
                  </p>
                  <p className="text-xs" style={{ color: C.inkSoft }}>
                    quedan {item.stock} {item.unit} · mín. {item.min} {item.unit}
                  </p>
                </div>
                <Chip tone={item.days < 1.5 ? "danger" : "warn"}>{item.days < 1 ? "Menos de 1 día" : `${Math.floor(item.days)} día${Math.floor(item.days) === 1 ? "" : "s"}`}</Chip>
              </li>
            ))}
          </ul>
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
  Pendiente: { state: "En preparación", tone: "warn" },
  "En preparación": { state: "En camino", tone: "gold" },
  "En camino": { state: "Entregado", tone: "ok" },
};

function OrdersScreen({ orders, onAdvance }) {
  return (
    <div className="space-y-5">
      <div>
        <Eyebrow>Cola de pedidos</Eyebrow>
        <h1 className="mt-2 text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
          Ventas en curso
        </h1>
        <p className="mt-1 text-sm" style={{ color: C.inkSoft }}>
          Avanzá cada pedido: pendiente → en preparación → en camino → entregado.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {orders.map((order) => {
          const next = NEXT_STATE[order.state];
          return (
            <Card key={order.n} className="flex flex-col p-5">
              <div className="flex items-start justify-between">
                <p className="text-2xl font-bold" style={{ color: C.ink }}>
                  #{order.n}
                </p>
                <Chip tone={order.tone}>{order.state}</Chip>
              </div>
              <p className="mt-2 text-sm font-medium" style={{ color: C.ink }}>
                {order.name}
              </p>
              <p className="text-xs" style={{ color: C.inkSoft }}>
                {order.mode} · {order.ago}
              </p>
              {next ? (
                <button
                  type="button"
                  onClick={() => onAdvance(order.n, next)}
                  className="mt-5 rounded-lg py-2 text-sm font-semibold"
                  style={{ background: C.surface2, color: C.ink, border: `1px solid ${C.line}` }}
                >
                  Pasar a “{next.state}”
                </button>
              ) : (
                <p className="mt-5 text-center text-xs" style={{ color: C.ok }}>
                  Pedido cerrado
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- Stock --------------------------------- */

function StockScreen() {
  const [onlyLow, setOnlyLow] = useState(false);
  const rows = onlyLow ? SUPPLIES.filter((item) => item.stock <= item.min) : SUPPLIES;

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Insumos</Eyebrow>
          <h1 className="mt-2 text-[2rem] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
            Stock
          </h1>
          <p className="mt-1 text-sm" style={{ color: C.inkSoft }}>
            Cada venta descuenta los insumos de su receta. Los días se calculan con el consumo real.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOnlyLow((value) => !value)}
          className="rounded-lg px-4 py-2 text-sm font-semibold"
          style={onlyLow ? { background: C.gold, color: C.void } : { background: C.surface2, color: C.ink, border: `1px solid ${C.line}` }}
        >
          {onlyLow ? "Ver todos" : "Solo bajo mínimo"}
        </button>
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead style={{ background: "rgba(0,0,0,0.18)" }}>
            <tr>
              {["Insumo", "Stock", "Mínimo", "Cobertura", "Estado"].map((head, index) => (
                <th key={head} className={`px-4 py-3 text-[0.68rem] font-semibold tracking-[0.06em] uppercase ${index > 0 && index < 4 ? "text-right" : "text-left"}`} style={{ color: C.inkMute }}>
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => {
              const tone = item.stock <= 0 || item.days < 1.5 ? "danger" : item.stock <= item.min ? "warn" : "ok";
              return (
                <tr key={item.id} style={{ borderTop: `1px solid ${C.lineSoft}` }}>
                  <td className="px-4 py-3 font-medium" style={{ color: C.ink }}>
                    {item.name}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums" style={{ color: C.ink }}>
                    {item.stock} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums" style={{ color: C.inkSoft }}>
                    {item.min} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums" style={{ color: C.inkSoft }}>
                    {item.stock <= 0 ? "—" : `${item.days.toFixed(1)} días`}
                  </td>
                  <td className="px-4 py-3">
                    <Chip tone={tone}>{item.stock <= 0 ? "Sin stock" : item.stock <= item.min ? "Reponer" : "En orden"}</Chip>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function LaSazonDemo() {
  const [screen, setScreen] = useState("dashboard");
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [sales, setSales] = useState({ count: 33, total: 486500 });
  const nextNumber = Math.max(...orders.map((order) => order.n)) + 1;

  const confirm = (sale) => {
    setOrders((prev) => [{ n: sale.n, name: "Consumidor final", mode: sale.mode, ago: "recién", state: "Pendiente", tone: "info" }, ...prev]);
    setSales((prev) => ({ count: prev.count + 1, total: prev.total + sale.total }));
  };
  const advance = (n, next) => setOrders((prev) => prev.map((order) => (order.n === n ? { ...order, ...next } : order)));
  const open = orders.filter((order) => order.state !== "Entregado").length;

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden text-left antialiased" style={{ background: C.char, color: C.ink }}>
      <Sidebar screen={screen} onNavigate={setScreen} orders={open} lowStock={SUPPLIES.filter((s) => s.stock <= s.min).length} />
      <main className="flex-1 overflow-y-auto px-9 py-8">
        {screen === "dashboard" && <DashboardScreen orders={orders.filter((o) => o.state !== "Entregado")} sales={sales} onNavigate={setScreen} />}
        {screen === "venta" && <SaleScreen nextNumber={nextNumber} onConfirm={confirm} />}
        {screen === "ventas" && <OrdersScreen orders={orders} onAdvance={advance} />}
        {screen === "stock" && <StockScreen />}
      </main>
    </div>
  );
}

export default LaSazonDemo;
