import { useState } from "react";
import logo from "./logo.png";

/**
 * Demo interactiva de Campos de Trigo (panadería con reparto). Replica la
 * interfaz real (~/Desktop/Trabajos/gestion-panaderia-ulises): fondo azul
 * noche, tarjetas azul marino y pestañas superiores. Clientes, camionetas,
 * productos y montos son de ejemplo. Diseño fijo de 1280×800 (ScaledFrame).
 */

const C = {
  bg: "#060f24",
  surface: "#0f1d3a",
  surfaceSoft: "#172b55",
  text: "#e8efff",
  textSoft: "#b3c3e7",
  primary: "#3b82f6",
  primaryStrong: "#2563eb",
  border: "#223a6c",
  borderStrong: "#31538f",
  badge: "#1f3d7a",
  badgeText: "#cfe2ff",
};

const TABS = [
  { id: "control", label: "Control de pedidos" },
  { id: "registrar", label: "Registrar pedido" },
  { label: "Productos y precios" },
  { label: "Productos y precios especiales" },
  { id: "analytics", label: "Analytics" },
];

const VANS = ["Camioneta 1", "Camioneta 2", "Camioneta 3"];
// Color de fila por destino, como en el sistema real (cada repartidor su tono).
const VAN_COLORS = ["rgba(56, 189, 248, 0.16)", "rgba(37, 99, 235, 0.2)", "rgba(139, 92, 246, 0.2)"];
const OFFICE_COLOR = "rgba(234, 179, 8, 0.14)";

const PRODUCTS = [
  { id: "p1", name: "Pan francés (kg)", price: 2600 },
  { id: "p2", name: "Facturas (docena)", price: 6800 },
  { id: "p3", name: "Medialunas (docena)", price: 7200 },
  { id: "p4", name: "Bizcochos de grasa (kg)", price: 5400 },
  { id: "p5", name: "Pan de molde", price: 3900 },
  { id: "p6", name: "Cremonas (u.)", price: 1800 },
  { id: "p7", name: "Pan casero (kg)", price: 3100 },
  { id: "p8", name: "Prepizzas (pack x 3)", price: 4200 },
];

const productById = (id) => PRODUCTS.find((p) => p.id === id);
const orderTotal = (items) => items.reduce((sum, item) => sum + item.qty * productById(item.product).price, 0);

const INITIAL_ORDERS = [
  { id: 66, time: "09:20", van: 0, by: "La misma camioneta", customer: "Almacén Don Pepe", items: [{ product: "p1", qty: 3 }, { product: "p2", qty: 0.5 }] },
  { id: 65, time: "09:19", van: 0, by: "La misma camioneta", customer: "Kiosco El Sol", items: [{ product: "p3", qty: 1 }, { product: "p6", qty: 0.5 }] },
  { id: 64, time: "09:17", van: 1, by: "Oficina", customer: "Despensa La Esquina", items: [{ product: "p1", qty: 2.5 }, { product: "p5", qty: 1 }] },
  { id: 63, time: "09:12", van: 1, by: "La misma camioneta", customer: "Mini Súper Norte", items: [{ product: "p4", qty: 1 }, { product: "p7", qty: 1 }] },
  { id: 62, time: "09:05", van: 2, by: "Oficina", customer: "Bar La Plaza", items: [{ product: "p3", qty: 1.5 }, { product: "p2", qty: 1 }] },
  { id: 61, time: "08:58", van: 2, by: "La misma camioneta", customer: "Almacén Rivadavia", items: [{ product: "p1", qty: 2 }, { product: "p8", qty: 1 }] },
  { id: 60, time: "08:51", van: null, by: "Oficina", customer: "Retira en local", items: [{ product: "p7", qty: 2 }, { product: "p6", qty: 1 }] },
  { id: 59, time: "08:44", van: 0, by: "La misma camioneta", customer: "Kiosco 24", items: [{ product: "p2", qty: 1 }, { product: "p1", qty: 1.5 }] },
  { id: 58, time: "08:37", van: 1, by: "La misma camioneta", customer: "Panchería El Turco", items: [{ product: "p6", qty: 2 }, { product: "p8", qty: 1 }] },
].map((order) => ({ ...order, total: orderTotal(order.items) }));

const DAILY = [
  { day: "01/12", orders: 69, units: 4620, revenue: 2241000 },
  { day: "02/12", orders: 60, units: 4010, revenue: 1987500 },
  { day: "03/12", orders: 29, units: 1880, revenue: 902300 },
  { day: "04/12", orders: 64, units: 4390, revenue: 2128800 },
  { day: "05/12", orders: 65, units: 4470, revenue: 2190400 },
  { day: "06/12", orders: 72, units: 4910, revenue: 2384600 },
  { day: "07/12", orders: 58, units: 3960, revenue: 1921800 },
];

const TOP_PRODUCTS = [
  { name: "Pan francés (kg)", units: 9840, revenue: 25584000 },
  { name: "Facturas (docena)", units: 2210, revenue: 15028000 },
  { name: "Medialunas (docena)", units: 1730, revenue: 12456000 },
  { name: "Bizcochos de grasa (kg)", units: 1180, revenue: 6372000 },
  { name: "Pan casero (kg)", units: 960, revenue: 2976000 },
];

const BY_VAN = [
  { name: "Camioneta 1", orders: 142, revenue: 4985300 },
  { name: "Camioneta 2", orders: 128, revenue: 4410900 },
  { name: "Camioneta 3", orders: 109, revenue: 3756200 },
  { name: "Oficina", orders: 38, revenue: 1102400 },
];

const TOP_CUSTOMERS = [
  { name: "Bar La Plaza", orders: 21, revenue: 611400 },
  { name: "Almacén Don Pepe", orders: 24, revenue: 548700 },
  { name: "Mini Súper Norte", orders: 19, revenue: 497200 },
  { name: "Despensa La Esquina", orders: 22, revenue: 463900 },
  { name: "Panchería El Turco", orders: 17, revenue: 402800 },
];

const pesos = (value) => `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
const qtyLabel = (qty) => (Number.isInteger(qty) ? String(qty) : qty.toLocaleString("es-AR"));

const panel = { background: C.surface, border: `1px solid ${C.border}` };
const inputStyle = { background: C.bg, border: `1px solid ${C.border}`, color: C.text };
const fieldClass = "mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none";

function Button({ children, onClick, active = true, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg px-3.5 py-2 text-[13px] font-semibold transition disabled:opacity-40"
      style={{ background: active ? C.primary : C.surfaceSoft, color: "#fff", boxShadow: active ? "0 6px 18px rgba(37,99,235,0.35)" : "none" }}
    >
      {children}
    </button>
  );
}

function Heading({ title, subtitle, children }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl px-5 py-4" style={{ background: C.surfaceSoft + "66", border: `1px solid ${C.border}` }}>
      <div>
        <h2 className="text-lg font-semibold" style={{ color: C.text }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm" style={{ color: C.textSoft }}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

/* --------------------------- Control de pedidos --------------------------- */

function ControlScreen({ orders }) {
  const [period, setPeriod] = useState("day");
  const [customer, setCustomer] = useState("");
  const [van, setVan] = useState("");
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");

  const visible = orders.filter(
    (order) =>
      (van === "" || (van === "office" ? order.van === null : order.van === Number(van))) &&
      order.customer.toLowerCase().includes(customer.trim().toLowerCase()),
  );
  const total = visible.reduce((sum, order) => sum + order.total, 0);
  const selectedOrder = orders.find((order) => order.id === selected);

  return (
    <>
      <Heading title="Control general de pedidos" />

      <div className="mt-4 grid grid-cols-[150px_1fr_200px_auto] items-end gap-3">
        <label className="text-xs" style={{ color: C.textSoft }}>
          Período
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className={fieldClass} style={inputStyle}>
            <option value="day">Hoy</option>
            <option value="week">Semana</option>
            <option value="month">Mes</option>
          </select>
        </label>
        <label className="text-xs" style={{ color: C.textSoft }}>
          Cliente
          <input value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Buscar cliente" className={fieldClass} style={inputStyle} />
        </label>
        <label className="text-xs" style={{ color: C.textSoft }}>
          Camioneta
          <select value={van} onChange={(e) => setVan(e.target.value)} className={fieldClass} style={inputStyle}>
            <option value="">Todas las camionetas</option>
            {VANS.map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
            <option value="office">Oficina / retira en local</option>
          </select>
        </label>
        <Button
          onClick={() => {
            setCustomer("");
            setVan("");
          }}
          active={false}
        >
          Limpiar
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_1fr_auto] items-stretch gap-3">
        <div className="rounded-xl p-4" style={panel}>
          <p className="text-xs" style={{ color: C.textSoft }}>
            Total de pedidos
          </p>
          <p className="mt-1 text-xl font-bold" style={{ color: C.text }}>
            {visible.length}
          </p>
        </div>
        <div className="rounded-xl p-4" style={panel}>
          <p className="text-xs" style={{ color: C.textSoft }}>
            Total ganado (filtros)
          </p>
          <p className="mt-1 text-xl font-bold" style={{ color: C.text }}>
            {pesos(total)}
          </p>
        </div>
        <div className="flex flex-col justify-center gap-2">
          <Button onClick={() => setNotice("PDF de hoy listo para imprimir (en el sistema se descarga).")}>Descargar PDF de hoy</Button>
          <Button active={false} onClick={() => setNotice("PDF según filtros listo (en el sistema se descarga).")}>
            PDF según filtros
          </Button>
        </div>
      </div>

      {notice && (
        <p className="mt-3 rounded-lg px-3 py-2 text-xs" style={{ background: "rgba(34,197,94,0.12)", color: "#86efac", border: "1px solid rgba(34,197,94,0.3)" }}>
          {notice}
        </p>
      )}

      <div className="mt-4 grid gap-4" style={{ gridTemplateColumns: selectedOrder ? "1.5fr 1fr" : "1fr" }}>
        <div className="overflow-hidden rounded-xl" style={{ border: `1px solid ${C.borderStrong}` }}>
          <table className="w-full text-[13px]">
            <thead style={{ background: C.surfaceSoft }}>
              <tr>
                {["Fecha", "Repartidor", "Registró", "Cliente", "Total"].map((head) => (
                  <th key={head} className="px-3 py-3 text-center text-xs font-bold tracking-wide uppercase" style={{ color: C.text }}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelected((prev) => (prev === order.id ? null : order.id))}
                  className="cursor-pointer"
                  style={{ background: selected === order.id ? "rgba(37, 99, 235, 0.38)" : order.van === null ? OFFICE_COLOR : VAN_COLORS[order.van], borderTop: `1px solid ${C.border}` }}
                >
                  <td className="px-3 py-2.5 text-center" style={{ color: C.text }}>
                    Hoy, {order.time}
                  </td>
                  <td className="px-3 py-2.5 text-center" style={{ color: C.text }}>
                    {order.van === null ? "Retira en local" : VANS[order.van]}
                  </td>
                  <td className="px-3 py-2.5 text-center" style={{ color: C.textSoft }}>
                    {order.by}
                  </td>
                  <td className="px-3 py-2.5 text-center" style={{ color: C.text }}>
                    {order.customer}
                  </td>
                  <td className="px-3 py-2.5 text-center font-semibold whitespace-nowrap" style={{ color: C.text }}>
                    {pesos(order.total)}
                    {order.isNew && (
                      <span className="ml-2 rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: C.primary, color: "#fff" }}>
                        Nuevo
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center" style={{ color: C.textSoft }}>
                    No hay pedidos con esos filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {selectedOrder && (
          <div className="self-start rounded-xl p-4" style={panel}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold" style={{ color: C.text }}>
                  Detalle del pedido #{selectedOrder.id}
                </h3>
                <p className="text-xs" style={{ color: C.textSoft }}>
                  {selectedOrder.customer} · {selectedOrder.van === null ? "Retira en local" : VANS[selectedOrder.van]} · {selectedOrder.time}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-md px-2 text-lg leading-none" style={{ color: C.textSoft }} aria-label="Cerrar detalle">
                ×
              </button>
            </div>
            <h4 className="mt-4 text-xs font-bold tracking-wide uppercase" style={{ color: C.textSoft }}>
              Items
            </h4>
            <ul className="mt-2 space-y-1.5">
              {selectedOrder.items.map((item) => {
                const product = productById(item.product);
                return (
                  <li key={item.product} className="flex justify-between rounded-lg px-3 py-2 text-sm" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
                    <span style={{ color: C.text }}>
                      {qtyLabel(item.qty)} × {product.name}
                    </span>
                    <span className="tabular-nums" style={{ color: C.textSoft }}>
                      {pesos(item.qty * product.price)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex items-baseline justify-between pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
              <span className="text-sm" style={{ color: C.textSoft }}>
                Total
              </span>
              <span className="text-xl font-bold" style={{ color: C.text }}>
                {pesos(selectedOrder.total)}
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <Button onClick={() => setNotice(`Pedido #${selectedOrder.id} enviado a imprimir.`)}>Imprimir</Button>
              <Button active={false} onClick={() => setNotice(`Pedido #${selectedOrder.id} listo para editar en el sistema.`)}>
                Editar
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ---------------------------- Registrar pedido ---------------------------- */

function RegisterScreen({ onRegister }) {
  const [type, setType] = useState("camioneta");
  const [customer, setCustomer] = useState("Almacén Don Pepe");
  const [van, setVan] = useState(0);
  const [qty, setQty] = useState({ p1: 3, p2: 1 });
  const [search, setSearch] = useState("");
  const [done, setDone] = useState(null);
  const total = PRODUCTS.reduce((sum, product) => sum + (qty[product.id] ?? 0) * product.price, 0);
  const change = (id, delta) => setQty((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));
  const list = PRODUCTS.filter((product) => product.name.toLowerCase().includes(search.trim().toLowerCase()));

  if (done) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-2xl p-8 text-center" style={panel}>
        <p className="text-4xl" style={{ color: "#7dd3fc" }}>
          ✓
        </p>
        <h2 className="mt-3 text-xl font-semibold" style={{ color: C.text }}>
          Pedido #{done.id} registrado
        </h2>
        <p className="mt-2 text-sm" style={{ color: C.textSoft }}>
          {done.customer} · {done.van === null ? "Retira en local" : VANS[done.van]} · {pesos(done.total)}
        </p>
        <p className="mt-1 text-xs" style={{ color: C.badgeText }}>
          Ya aparece en Control de pedidos.
        </p>
        <div className="mt-6">
          <Button
            onClick={() => {
              setDone(null);
              setQty({});
            }}
          >
            Registrar otro
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[1.3fr_1fr] gap-4">
      <div className="rounded-xl p-5" style={panel}>
        <h2 className="text-lg font-semibold" style={{ color: C.text }}>
          Registrar pedido (administrador)
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <label className="text-xs" style={{ color: C.textSoft }}>
            Tipo de pedido
            <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass} style={inputStyle}>
              <option value="camioneta">Pedido para repartidor</option>
              <option value="oficina">Retira en local (oficina)</option>
            </select>
          </label>
          <label className="text-xs" style={{ color: C.textSoft, opacity: type === "oficina" ? 0.4 : 1 }}>
            Camioneta
            <select value={van} disabled={type === "oficina"} onChange={(e) => setVan(Number(e.target.value))} className={fieldClass} style={inputStyle}>
              {VANS.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs" style={{ color: C.textSoft }}>
            Cliente
            <input value={customer} onChange={(e) => setCustomer(e.target.value)} className={fieldClass} style={inputStyle} />
          </label>
        </div>
        <label className="mt-4 block text-xs" style={{ color: C.textSoft }}>
          Producto
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Escribí o seleccioná producto" className={fieldClass} style={inputStyle} />
        </label>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {list.map((product) => (
            <li key={product.id} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: C.bg, border: `1px solid ${qty[product.id] ? C.primary : C.border}` }}>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium" style={{ color: C.text }}>
                  {product.name}
                </p>
                <p className="text-xs" style={{ color: C.textSoft }}>
                  {pesos(product.price)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button type="button" onClick={() => change(product.id, -1)} className="size-7 rounded-md text-sm font-bold" style={{ background: C.surfaceSoft, color: C.text }} aria-label="Menos">
                  −
                </button>
                <span className="w-5 text-center text-sm font-semibold tabular-nums" style={{ color: C.text }}>
                  {qty[product.id] ?? 0}
                </span>
                <button type="button" onClick={() => change(product.id, 1)} className="size-7 rounded-md text-sm font-bold" style={{ background: C.primary, color: "#fff" }} aria-label="Más">
                  +
                </button>
              </div>
            </li>
          ))}
          {list.length === 0 && (
            <li className="col-span-2 py-4 text-center text-sm" style={{ color: C.textSoft }}>
              No hay productos con ese nombre.
            </li>
          )}
        </ul>
      </div>

      <div className="flex flex-col rounded-xl p-5" style={panel}>
        <h3 className="font-semibold" style={{ color: C.text }}>
          Resumen del pedido
        </h3>
        <p className="text-xs" style={{ color: C.textSoft }}>
          {customer || "Sin cliente"} · {type === "oficina" ? "Retira en local" : VANS[van]}
        </p>
        <ul className="mt-3 flex-1 space-y-1.5 text-sm">
          {PRODUCTS.filter((product) => qty[product.id]).map((product) => (
            <li key={product.id} className="flex justify-between" style={{ color: C.textSoft }}>
              <span>
                {qty[product.id]} × {product.name}
              </span>
              <span className="tabular-nums" style={{ color: C.text }}>
                {pesos(qty[product.id] * product.price)}
              </span>
            </li>
          ))}
          {!total && (
            <li className="py-6 text-center text-xs" style={{ color: C.textSoft }}>
              Agregá productos con el botón +.
            </li>
          )}
        </ul>
        <div className="mt-4 flex items-baseline justify-between pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <span className="text-sm" style={{ color: C.textSoft }}>
            Total
          </span>
          <span className="text-2xl font-bold" style={{ color: C.text }}>
            {pesos(total)}
          </span>
        </div>
        <button
          type="button"
          disabled={!total || !customer.trim()}
          onClick={() =>
            setDone(
              onRegister({
                customer: customer.trim(),
                van: type === "oficina" ? null : van,
                items: PRODUCTS.filter((p) => qty[p.id]).map((p) => ({ product: p.id, qty: qty[p.id] })),
              }),
            )
          }
          className="mt-4 w-full rounded-lg py-3 text-sm font-semibold text-white disabled:opacity-40"
          style={{ background: C.primaryStrong, boxShadow: "0 8px 22px rgba(37,99,235,0.4)" }}
        >
          Registrar pedido
        </button>
      </div>
    </div>
  );
}

/* -------------------------------- Analytics ------------------------------- */

const METRICS = [
  { id: "orders", label: "Pedidos", format: (v) => `${v} p.` },
  { id: "units", label: "Unidades", format: (v) => v.toLocaleString("es-AR") },
  { id: "revenue", label: "$", format: (v) => `$${Math.round(v / 1000).toLocaleString("es-AR")}k` },
];

function RankList({ title, rows, valueLabel }) {
  const max = Math.max(...rows.map((r) => r.revenue));
  return (
    <div className="rounded-xl p-4" style={panel}>
      <h3 className="text-sm font-semibold" style={{ color: C.text }}>
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {rows.map((row, index) => (
          <li key={row.name}>
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: C.text }}>
                <span className="mr-2" style={{ color: C.textSoft }}>
                  {index + 1}
                </span>
                {row.name}
              </span>
              <span className="font-semibold tabular-nums" style={{ color: C.text }}>
                {pesos(row.revenue)}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: C.surfaceSoft }}>
                <div className="h-full rounded-full" style={{ width: `${(row.revenue / max) * 100}%`, background: `linear-gradient(90deg, ${C.primaryStrong}, #60a5fa)` }} />
              </div>
              <span className="w-16 text-right text-[11px]" style={{ color: C.textSoft }}>
                {row[valueLabel.key].toLocaleString("es-AR")} {valueLabel.unit}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnalyticsScreen() {
  const [metric, setMetric] = useState("revenue");
  const [period, setPeriod] = useState("month");
  const config = METRICS.find((m) => m.id === metric);
  const max = Math.max(...DAILY.map((d) => d[metric]));
  const totals = DAILY.reduce((acc, d) => ({ orders: acc.orders + d.orders, units: acc.units + d.units, revenue: acc.revenue + d.revenue }), { orders: 0, units: 0, revenue: 0 });

  return (
    <>
      <Heading title="Analytics" subtitle="Resumen de ventas basado en la fecha de cada pedido.">
        <div className="flex items-end gap-2">
          <label className="text-xs" style={{ color: C.textSoft }}>
            Período
            <select value={period} onChange={(e) => setPeriod(e.target.value)} className="mt-1 block rounded-lg px-3 py-1.5 text-sm outline-none" style={inputStyle}>
              <option value="day">Día</option>
              <option value="month">Mes</option>
              <option value="year">Año</option>
            </select>
          </label>
          <label className="text-xs" style={{ color: C.textSoft }}>
            Camioneta
            <select className="mt-1 block rounded-lg px-3 py-1.5 text-sm outline-none" style={inputStyle} defaultValue="">
              <option value="">Todas, incluida oficina</option>
              {VANS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>
      </Heading>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {[
          ["Facturación", pesos(totals.revenue)],
          ["Pedidos", totals.orders],
          ["Unidades", totals.units.toLocaleString("es-AR")],
          ["Ticket promedio", pesos(Math.round(totals.revenue / totals.orders))],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl p-4" style={{ background: "linear-gradient(135deg, #13285a, #0f1d3a)", border: `1px solid ${C.border}` }}>
            <p className="text-xs" style={{ color: C.textSoft }}>
              {label}
            </p>
            <p className="mt-1 text-xl font-bold" style={{ color: C.text }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl p-5" style={panel}>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold" style={{ color: C.text }}>
              Evolución diaria
            </h3>
            <p className="text-xs" style={{ color: C.textSoft }}>
              Facturación y cantidad de pedidos
            </p>
          </div>
          <div className="flex gap-1.5">
            {METRICS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMetric(item.id)}
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={metric === item.id ? { background: C.primary, color: "#fff" } : { background: C.surfaceSoft, color: C.textSoft }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-4 space-y-2.5">
          {DAILY.map((day) => (
            <li key={day.day} className="flex items-center gap-4">
              <span className="w-12 text-xs" style={{ color: C.textSoft }}>
                {day.day}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full" style={{ background: C.surfaceSoft }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(day[metric] / max) * 100}%`, background: `linear-gradient(90deg, ${C.primaryStrong}, #60a5fa)` }} />
              </div>
              <span className="w-20 text-right text-xs font-semibold tabular-nums" style={{ color: C.text }}>
                {config.format(day[metric])}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <RankList title="Productos con más ventas" rows={TOP_PRODUCTS} valueLabel={{ key: "units", unit: "u." }} />
        <RankList title="Ventas por camioneta" rows={BY_VAN} valueLabel={{ key: "orders", unit: "ped." }} />
        <RankList title="Clientes que más compran" rows={TOP_CUSTOMERS} valueLabel={{ key: "orders", unit: "ped." }} />
      </div>
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function CamposDemo() {
  const [screen, setScreen] = useState("control");
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const register = (data) => {
    const now = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
    const order = { id: orders[0].id + 1, time: now, by: "Oficina", isNew: true, ...data, total: orderTotal(data.items) };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  return (
    <div
      className="h-[800px] w-[1280px] overflow-y-auto px-[200px] py-5 text-left antialiased"
      style={{ background: `radial-gradient(circle at top right, rgba(37,99,235,0.15), transparent 45%), ${C.bg}`, color: C.text }}
    >
      <header className="flex items-center justify-between rounded-2xl px-5 py-4" style={panel}>
        <div className="flex items-center gap-4">
          <img src={logo} alt="" className="size-12 rounded-full" />
          <div>
            <h1 className="text-2xl font-bold" style={{ color: C.text }}>
              Campos de Trigo - Panadería
            </h1>
            <p className="text-sm" style={{ color: C.textSoft }}>
              Usuario: <span className="font-semibold">Administrador</span>
            </p>
          </div>
        </div>
        <span className="rounded-lg px-3 py-2 text-xs font-semibold text-white" style={{ background: C.primary }}>
          Cerrar sesión
        </span>
      </header>

      <nav className="mt-3 flex gap-1.5 rounded-xl p-1.5" style={panel} aria-label="Menú de la demo">
        {TABS.map((tab) => {
          const enabled = Boolean(tab.id);
          const active = tab.id === screen;
          return (
            <button
              key={tab.label}
              type="button"
              disabled={!enabled}
              onClick={() => enabled && setScreen(tab.id)}
              title={enabled ? undefined : "Disponible en el sistema completo"}
              className="rounded-lg px-3 py-2 text-[13px] font-semibold"
              style={{
                background: active ? C.primaryStrong : enabled ? C.primary : C.surfaceSoft,
                color: enabled ? "#fff" : C.textSoft,
                opacity: enabled ? 1 : 0.5,
                boxShadow: active ? "0 0 0 2px rgba(147,197,253,0.5)" : "none",
                cursor: enabled ? "pointer" : "default",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <section className="mt-3 rounded-2xl p-5" style={panel}>
        {screen === "control" && <ControlScreen orders={orders} />}
        {screen === "registrar" && <RegisterScreen onRegister={register} />}
        {screen === "analytics" && <AnalyticsScreen />}
      </section>
    </div>
  );
}

export default CamposDemo;
