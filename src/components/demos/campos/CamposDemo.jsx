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

const PRODUCTS = [
  { id: "p1", name: "Pan francés (kg)", price: 2600 },
  { id: "p2", name: "Facturas (docena)", price: 6800 },
  { id: "p3", name: "Medialunas (docena)", price: 7200 },
  { id: "p4", name: "Bizcochos de grasa (kg)", price: 5400 },
  { id: "p5", name: "Pan de molde", price: 3900 },
];

const INITIAL_ORDERS = [
  { id: 66, time: "09:20", van: 0, by: "La misma camioneta", customer: "Almacén Don Pepe", total: 11000 },
  { id: 65, time: "09:19", van: 0, by: "La misma camioneta", customer: "Kiosco El Sol", total: 8000 },
  { id: 64, time: "09:17", van: 1, by: "Oficina", customer: "Despensa La Esquina", total: 10500 },
  { id: 63, time: "09:12", van: 1, by: "La misma camioneta", customer: "Mini Súper Norte", total: 8400 },
  { id: 62, time: "09:05", van: 2, by: "Oficina", customer: "Bar La Plaza", total: 17000 },
  { id: 61, time: "08:58", van: 2, by: "La misma camioneta", customer: "Almacén Rivadavia", total: 9000 },
  { id: 60, time: "08:51", van: 0, by: "Oficina", customer: "Kiosco 24", total: 11500 },
];

const DAILY = [
  { day: "01/12", orders: 69, units: 4620, revenue: 2241000 },
  { day: "02/12", orders: 60, units: 4010, revenue: 1987500 },
  { day: "03/12", orders: 29, units: 1880, revenue: 902300 },
  { day: "04/12", orders: 64, units: 4390, revenue: 2128800 },
  { day: "05/12", orders: 65, units: 4470, revenue: 2190400 },
  { day: "06/12", orders: 72, units: 4910, revenue: 2384600 },
];

const pesos = (value) => `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const panel = { background: C.surface, border: `1px solid ${C.border}` };
const inputStyle = { background: C.bg, border: `1px solid ${C.border}`, color: C.text };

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

/* --------------------------- Control de pedidos --------------------------- */

function ControlScreen({ orders }) {
  const [van, setVan] = useState("all");
  const visible = orders.filter((order) => van === "all" || order.van === van);
  const total = visible.reduce((sum, order) => sum + order.total, 0);

  return (
    <>
      <div className="rounded-xl px-5 py-4" style={{ background: C.surfaceSoft + "66", border: `1px solid ${C.border}` }}>
        <h2 className="text-lg font-semibold" style={{ color: C.text }}>
          Control general de pedidos
        </h2>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-xs" style={{ color: C.textSoft }}>
          Camioneta:
        </span>
        {[{ id: "all", label: "Todas" }, ...VANS.map((name, index) => ({ id: index, label: name }))].map((item) => (
          <Button key={item.label} active={van === item.id} onClick={() => setVan(item.id)}>
            {item.label}
          </Button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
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
      </div>

      <div className="mt-4 overflow-hidden rounded-xl" style={{ border: `1px solid ${C.borderStrong}` }}>
        <table className="w-full text-[13px]">
          <thead style={{ background: C.surfaceSoft }}>
            <tr>
              {["Fecha", "Repartidor", "Registró", "Cliente", "Total"].map((head) => (
                <th key={head} className="px-4 py-3 text-center text-xs font-bold tracking-wide uppercase" style={{ color: C.text }}>
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((order, index) => (
              <tr key={order.id} style={{ background: index % 2 ? "#14306a" : "#173777", borderTop: `1px solid ${C.border}` }}>
                <td className="px-4 py-2.5 text-center" style={{ color: C.text }}>
                  Hoy, {order.time}
                </td>
                <td className="px-4 py-2.5 text-center" style={{ color: C.text }}>
                  {VANS[order.van]}
                </td>
                <td className="px-4 py-2.5 text-center" style={{ color: C.textSoft }}>
                  {order.by}
                </td>
                <td className="px-4 py-2.5 text-center" style={{ color: C.text }}>
                  {order.customer}
                </td>
                <td className="px-4 py-2.5 text-center font-semibold" style={{ color: C.text }}>
                  {pesos(order.total)}
                  {order.isNew && (
                    <span className="ml-2 rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: C.primary, color: "#fff" }}>
                      Nuevo
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------------------- Registrar pedido ---------------------------- */

function RegisterScreen({ onRegister }) {
  const [customer, setCustomer] = useState("Almacén Don Pepe");
  const [van, setVan] = useState(0);
  const [qty, setQty] = useState({ p1: 3, p2: 1 });
  const [done, setDone] = useState(null);
  const total = PRODUCTS.reduce((sum, product) => sum + (qty[product.id] ?? 0) * product.price, 0);
  const change = (id, delta) => setQty((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));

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
          {done.customer} · {VANS[done.van]} · {pesos(done.total)}
        </p>
        <p className="mt-1 text-xs" style={{ color: C.badgeText }}>
          Ya aparece en Control de pedidos.
        </p>
        <div className="mt-6">
          <Button onClick={() => setDone(null)}>Registrar otro</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[1.3fr_1fr] gap-4">
      <div className="rounded-xl p-5" style={panel}>
        <h2 className="text-lg font-semibold" style={{ color: C.text }}>
          Registrar pedido
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-xs" style={{ color: C.textSoft }}>
            Cliente
            <input value={customer} onChange={(event) => setCustomer(event.target.value)} className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none" style={inputStyle} />
          </label>
          <label className="text-xs" style={{ color: C.textSoft }}>
            Camioneta
            <select value={van} onChange={(event) => setVan(Number(event.target.value))} className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none" style={inputStyle}>
              {VANS.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <ul className="mt-5 space-y-2">
          {PRODUCTS.map((product) => (
            <li key={product.id} className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              <div>
                <p className="text-sm font-medium" style={{ color: C.text }}>
                  {product.name}
                </p>
                <p className="text-xs" style={{ color: C.textSoft }}>
                  {pesos(product.price)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => change(product.id, -1)} className="size-7 rounded-md text-sm font-bold" style={{ background: C.surfaceSoft, color: C.text }} aria-label="Menos">
                  −
                </button>
                <span className="w-6 text-center text-sm font-semibold tabular-nums" style={{ color: C.text }}>
                  {qty[product.id] ?? 0}
                </span>
                <button type="button" onClick={() => change(product.id, 1)} className="size-7 rounded-md text-sm font-bold" style={{ background: C.primary, color: "#fff" }} aria-label="Más">
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col rounded-xl p-5" style={panel}>
        <h3 className="font-semibold" style={{ color: C.text }}>
          Resumen
        </h3>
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
        </ul>
        <div className="mt-4 flex items-baseline justify-between pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <span className="text-sm" style={{ color: C.textSoft }}>
            Total
          </span>
          <span className="text-2xl font-bold" style={{ color: C.text }}>
            {pesos(total)}
          </span>
        </div>
        <div className="mt-4">
          <button
            type="button"
            disabled={!total || !customer.trim()}
            onClick={() => setDone(onRegister({ customer: customer.trim(), van, total }))}
            className="w-full rounded-lg py-3 text-sm font-semibold text-white disabled:opacity-40"
            style={{ background: C.primaryStrong, boxShadow: "0 8px 22px rgba(37,99,235,0.4)" }}
          >
            Registrar pedido
          </button>
        </div>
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

function AnalyticsScreen() {
  const [metric, setMetric] = useState("orders");
  const config = METRICS.find((m) => m.id === metric);
  const max = Math.max(...DAILY.map((d) => d[metric]));
  const totals = DAILY.reduce((acc, d) => ({ orders: acc.orders + d.orders, units: acc.units + d.units, revenue: acc.revenue + d.revenue }), { orders: 0, units: 0, revenue: 0 });

  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: C.text }}>
            Analytics
          </h2>
          <p className="text-sm" style={{ color: C.textSoft }}>
            Resumen de ventas basado en la fecha de cada pedido.
          </p>
        </div>
        <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: C.badge, color: C.badgeText }}>
          Diciembre · datos de ejemplo
        </span>
      </div>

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
            <p className="mt-1 text-2xl font-bold" style={{ color: C.text }}>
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
        <ul className="mt-5 space-y-3">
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
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function CamposDemo() {
  const [screen, setScreen] = useState("control");
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const register = (data) => {
    const now = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
    const order = { id: orders[0].id + 1, time: now, by: "Oficina", isNew: true, ...data };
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
              Usuario: <span className="font-semibold">Administrador</span> · demo con datos de ejemplo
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
