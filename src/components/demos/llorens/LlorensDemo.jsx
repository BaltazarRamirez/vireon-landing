import {
  AlertTriangle,
  ArrowUpFromLine,
  Banknote,
  BarChart2,
  CheckCircle,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  ClipboardList,
  Fuel,
  LayoutDashboard,
  LineChart,
  MapPin,
  Moon,
  Package,
  Printer,
  RefreshCw,
  Send,
  ShoppingCart,
  Square,
  Sun,
  Sunset,
  TrendingUp,
  Undo2,
  Wallet,
  Warehouse,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/**
 * Demo interactiva de Llorens (gestión multisucursal de lubricantes y
 * combustibles). Replica la interfaz real (~/Desktop/Trabajos/llorens-combustibles):
 * barra superior y menú azul marino, naranja para lo activo y las cifras.
 * Pantallas: Dashboard, Turnos y Stock Global, con la misma estructura que el
 * sistema en producción. Montos, ventas, operadores y stock son de ejemplo.
 * Diseño fijo de 1280×800.
 */

const cn = (...classes) => classes.filter(Boolean).join(" ");

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { label: "Ventas", icon: ClipboardList },
  { id: "turnos", label: "Turnos", icon: Clock },
  { id: "stock", label: "Stock Global", icon: Package },
  { label: "Productos", icon: BarChart2 },
  { label: "Estadísticas", icon: LineChart },
  { label: "Cuentas corrientes", icon: Wallet },
];

const STATIONS = [
  { name: "Concepción", address: "Av. Mitre 1450", border: "border-t-orange-400" },
  { name: "Simoca", address: "Ruta 157 km 42", border: "border-t-blue-600" },
  { name: "Villa Quinteros", address: "Ruta 38 y calle 9", border: "border-t-green-500" },
];

const PRODUCTS = [
  { id: "p1", name: "Lubricante 15W40 mineral x 4 L", unit: "u.", price: 38900, min: 8 },
  { id: "p2", name: "Lubricante 10W40 semisintético x 4 L", unit: "u.", price: 52400, min: 6 },
  { id: "p3", name: "Lubricante 5W30 sintético x 4 L", unit: "u.", price: 71800, min: 6 },
  { id: "p4", name: "Aditivo limpia inyectores", unit: "u.", price: 9600, min: 10 },
  { id: "p5", name: "Filtro de aceite universal", unit: "u.", price: 12400, min: 6 },
  { id: "p6", name: "Líquido refrigerante x 1 L", unit: "u.", price: 7900, min: 10 },
  { id: "p7", name: "Lubricante 2T motos x 1 L", unit: "u.", price: 11200, min: 8 },
];

const INITIAL_DEPOT = { p1: 64, p2: 40, p3: 22, p4: 90, p5: 35, p6: 70, p7: 48 };

// Stock por estación: [Concepción, Simoca, Villa Quinteros]
const INITIAL_STOCK = {
  p1: [24, 31, 6],
  p2: [18, 4, 12],
  p3: [9, 14, 0],
  p4: [40, 22, 17],
  p5: [15, 3, 8],
  p6: [33, 27, 19],
  p7: [12, 20, 5],
};

const MONTHS = [
  { month: "Jul 2026", revenue: 25117600, sales: 851, avg: 29515.39, delta: 12.0 },
  { month: "Ago 2026", revenue: 26589100, sales: 935, avg: 28437.54, delta: 5.9 },
  { month: "Sept 2026", revenue: 28312600, sales: 955, avg: 29646.7, delta: 6.5 },
  { month: "Oct 2026", revenue: 29104300, sales: 978, avg: 29759.0, delta: 2.8 },
  { month: "Nov 2026", revenue: 30226800, sales: 1004, avg: 30106.4, delta: 3.9 },
];

const BY_STATION = [
  { station: "Simoca", share: 38, revenue: 11486200, color: "bg-orange-500" },
  { station: "Concepción", share: 35, revenue: 10579400, color: "bg-blue-700" },
  { station: "Villa Quinteros", share: 27, revenue: 8161200, color: "bg-slate-400" },
];

const INITIAL_SALES = [
  { id: 9, time: "10:42", station: 1, shift: "mañana", product: "p2", qty: 2 },
  { id: 8, time: "10:37", station: 0, shift: "mañana", product: "p4", qty: 3 },
  { id: 7, time: "10:31", station: 2, shift: "mañana", product: "p7", qty: 1 },
  { id: 6, time: "10:22", station: 1, shift: "mañana", product: "p1", qty: 1, swap: true },
  { id: 5, time: "10:15", station: 0, shift: "mañana", product: "p5", qty: 2 },
  { id: 4, time: "10:04", station: 2, shift: "mañana", product: "p6", qty: 4 },
  { id: 3, time: "09:58", station: 0, shift: "mañana", product: "p3", qty: 1 },
];

// Ventas que van entrando "en vivo" mientras se mira el dashboard.
const LIVE_FEED = [
  { station: 0, product: "p1", qty: 1 },
  { station: 2, product: "p4", qty: 2 },
  { station: 1, product: "p6", qty: 3 },
  { station: 0, product: "p2", qty: 1 },
  { station: 1, product: "p7", qty: 2 },
  { station: 2, product: "p5", qty: 1 },
];

const INITIAL_SHIFTS = [
  { id: 41, type: "mañana", station: 0, operator: "Operador A", opened: "Hoy 06:00", closed: null, minutes: 282, sales: 42, total: 1268400, initial: 50000, cash: 951300, declared: null, confirmed: false },
  { id: 40, type: "mañana", station: 1, operator: "Operador B", opened: "Hoy 06:00", closed: null, minutes: 282, sales: 51, total: 1532100, initial: 50000, cash: 1149100, declared: null, confirmed: false },
  { id: 39, type: "mañana", station: 2, operator: "Operador C", opened: "Hoy 07:00", closed: null, minutes: 222, sales: 28, total: 846300, initial: 40000, cash: 634700, declared: null, confirmed: false },
  { id: 38, type: "noche", station: 0, operator: "Operador D", opened: "Ayer 22:00", closed: "Hoy 06:00", minutes: 480, sales: 19, total: 584200, initial: 50000, cash: 438100, declared: 488100, confirmed: true },
  { id: 37, type: "tarde", station: 1, operator: "Operador E", opened: "Ayer 14:00", closed: "Ayer 22:00", minutes: 480, sales: 63, total: 1897500, initial: 50000, cash: 1423100, declared: 1471600, confirmed: false },
  { id: 36, type: "tarde", station: 2, operator: "Operador F", opened: "Ayer 14:00", closed: "Ayer 22:00", minutes: 480, sales: 37, total: 1104900, initial: 40000, cash: 828700, declared: 868700, confirmed: true },
];

const pesos = (value) => `$ ${Math.round(value).toLocaleString("es-AR")}`;
const money = (value) => `$ ${value.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const productById = (id) => PRODUCTS.find((p) => p.id === id);
const nowTime = () => new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
const duration = (minutes) => `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")} min`;

function Card({ children, className }) {
  return <div className={cn("rounded-xl border border-gray-200 bg-white shadow-sm", className)}>{children}</div>;
}

function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-3.5">
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function RefreshButton({ onClick }) {
  const [spinning, setSpinning] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setSpinning(true);
        onClick?.();
        setTimeout(() => setSpinning(false), 700);
      }}
      className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
    >
      <RefreshCw className={cn("size-4", spinning && "animate-spin")} /> Actualizar
    </button>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">
      <span className="size-2 animate-pulse rounded-full bg-green-500" /> En vivo
    </span>
  );
}

const SHIFT_TYPES = {
  mañana: { Icon: Sun, className: "bg-amber-100 text-amber-700" },
  tarde: { Icon: Sunset, className: "bg-blue-100 text-blue-700" },
  noche: { Icon: Moon, className: "bg-indigo-100 text-indigo-700" },
};

function ShiftBadge({ type }) {
  const { Icon, className } = SHIFT_TYPES[type];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", className)}>
      <Icon className="size-3" /> {type}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <Card className="flex items-center gap-4 p-4">
      <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl text-white", color)}>
        <Icon className="size-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="truncate text-xl font-bold text-gray-900 tabular-nums">{value}</p>
      </div>
    </Card>
  );
}

function lowStockAlerts(stock) {
  const alerts = [];
  PRODUCTS.forEach((product) => {
    stock[product.id].forEach((qty, station) => {
      if (qty < product.min) alerts.push({ product, station, qty });
    });
  });
  return alerts;
}

/* -------------------------------- Dashboard ------------------------------- */

function DashboardScreen({ stock, sales, todayTotal }) {
  const alerts = lowStockAlerts(stock);
  const current = MONTHS[MONTHS.length - 1];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Vista general del sistema" action={<RefreshButton />} />

      {alerts.length > 0 && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="mb-3 flex items-center gap-2 font-semibold text-red-800">
            <AlertTriangle className="size-5 text-red-600" /> {alerts.length} alertas de stock bajo
          </p>
          <div className="grid grid-cols-3 gap-2">
            {alerts.slice(0, 6).map((alert) => (
              <div key={`${alert.product.id}-${alert.station}`} className="flex items-center justify-between rounded-lg border border-red-100 bg-white px-3 py-2 text-sm">
                <p className="min-w-0 truncate">
                  <span className="font-medium text-gray-900">{alert.product.name.split(" x ")[0]}</span>
                  <span className="mx-1 text-gray-400">—</span>
                  <span className="text-gray-600">{STATIONS[alert.station].name}</span>
                </p>
                <span className={cn("ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold", alert.qty <= alert.product.min * 0.5 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700")}>
                  {alert.qty} {alert.product.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-5 grid grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Ventas hoy" value={pesos(todayTotal)} color="bg-orange-500" />
        <StatCard icon={ShoppingCart} label="Últimos 7 días" value={pesos(6894300 + todayTotal)} color="bg-blue-700" />
        <StatCard icon={TrendingUp} label="Este mes" value={pesos(2846900 + todayTotal)} color="bg-green-500" />
        <StatCard icon={AlertTriangle} label="Alertas stock" value={alerts.length} color={alerts.length ? "bg-red-500" : "bg-gray-400"} />
      </div>

      <div className="mb-5">
        <Card className="flex items-center justify-between gap-4 p-4 transition-all hover:border-orange-200 hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100">
              <LineChart className="size-5 text-blue-800" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Estadísticas detalladas</p>
              <p className="text-sm text-gray-500">Gráficos por día, estación, turno, productos y más</p>
            </div>
          </div>
          <span className="text-sm font-medium text-orange-600">Ver →</span>
        </Card>
      </div>

      <div className="grid grid-cols-[1.55fr_1fr] gap-4">
        <Card>
          <CardHeader title="Últimas ventas" subtitle="Tiempo real" action={<LiveBadge />} />
          <div className="max-h-[300px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-50">
                <tr className="text-xs text-gray-500 uppercase">
                  <th className="px-3 py-2.5 text-left font-semibold">Hora</th>
                  <th className="px-3 py-2.5 text-left font-semibold">Estación</th>
                  <th className="px-3 py-2.5 text-left font-semibold">Turno</th>
                  <th className="px-3 py-2.5 text-left font-semibold">Producto</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Cant.</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {sales.map((sale) => {
                  const product = productById(sale.product);
                  return (
                    <tr key={sale.id} className={cn("transition-colors", sale.isNew ? "bg-orange-50/70" : sale.swap ? "bg-purple-50/40" : "hover:bg-gray-50")}>
                      <td className="px-3 py-2.5 text-xs text-gray-500">{sale.time}</td>
                      <td className="px-3 py-2.5">
                        <span className="flex items-center gap-1.5 text-xs whitespace-nowrap text-gray-700">
                          <MapPin className="size-3 text-blue-500" /> {STATIONS[sale.station].name}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <ShiftBadge type={sale.shift} />
                      </td>
                      <td className="px-3 py-2.5 text-xs font-medium text-gray-900">
                        {product.name}
                        {sale.swap && <span className="ml-2 rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] text-purple-700">Cambio</span>}
                      </td>
                      <td className="px-3 py-2.5 text-right text-xs text-gray-600">
                        {sale.qty} {product.unit}
                      </td>
                      <td className="px-3 py-2.5 text-right text-xs font-semibold whitespace-nowrap text-orange-600">{money(sale.qty * product.price)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900">Facturación por estación</h3>
            <p className="text-xs text-gray-500">{current.month} · {money(current.revenue)}</p>
            <ul className="mt-4 space-y-3">
              {BY_STATION.map((row) => (
                <li key={row.station} className="text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{row.station}</span>
                    <span className="font-semibold text-orange-600 tabular-nums">{money(row.revenue)}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-2 flex-1 rounded-full bg-gray-100">
                      <div className={cn("h-2 rounded-full", row.color)} style={{ width: `${row.share}%` }} />
                    </div>
                    <span className="w-9 text-right text-xs text-gray-500">{row.share}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900">Forma de pago</h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-green-100 bg-green-50 p-3">
                <p className="flex items-center gap-1 text-xs text-green-700">
                  <Banknote className="size-3.5" /> Efectivo
                </p>
                <p className="mt-1 font-bold text-green-800">{money(22654300)}</p>
                <p className="text-xs text-green-700">75%</p>
              </div>
              <div className="rounded-lg border border-blue-100 bg-blue-50 p-3">
                <p className="text-xs text-blue-700">Transferencia</p>
                <p className="mt-1 font-bold text-blue-800">{money(7572500)}</p>
                <p className="text-xs text-blue-700">25%</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-5">
        <CardHeader title="Resumen mensual" subtitle="Últimos 5 meses, todas las estaciones" />
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-xs text-gray-500 uppercase">
              <th className="px-4 py-2.5 text-left font-semibold">Mes</th>
              <th className="px-4 py-2.5 text-right font-semibold">Facturación</th>
              <th className="px-4 py-2.5 text-right font-semibold">Ventas</th>
              <th className="px-4 py-2.5 text-right font-semibold">Promedio</th>
              <th className="px-4 py-2.5 text-right font-semibold">Vs mes ant.</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((row, index) => {
              const last = index === MONTHS.length - 1;
              return (
                <tr key={row.month} className={cn("border-t border-gray-100", last && "bg-orange-50")}>
                  <td className="px-4 py-2.5 font-medium text-gray-900">{row.month}</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-orange-600 tabular-nums">{money(row.revenue)}</td>
                  <td className="px-4 py-2.5 text-right text-gray-700 tabular-nums">{row.sales}</td>
                  <td className="px-4 py-2.5 text-right text-gray-700 tabular-nums">{money(row.avg)}</td>
                  <td className="px-4 py-2.5 text-right text-xs font-semibold text-green-600">
                    <TrendingUp className="mr-1 inline size-3.5" />+{row.delta.toFixed(1)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}

/* --------------------------------- Turnos --------------------------------- */

function ShiftsScreen({ shifts, onClose, onToggleConfirm }) {
  const [station, setStation] = useState("");
  const [status, setStatus] = useState("");
  const [review, setReview] = useState("");
  const [expanded, setExpanded] = useState({ 38: true });

  const visible = shifts.filter(
    (s) =>
      (station === "" || s.station === Number(station)) &&
      (status === "" || (status === "abierto" ? !s.closed : Boolean(s.closed))) &&
      (review === "" || s.confirmed === (review === "true")),
  );

  const selectClass = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800";

  return (
    <>
      <PageHeader title="Turnos" subtitle="Gestión de turnos por estación" />

      <Card className="mb-5">
        <CardHeader title="Filtros" />
        <div className="grid grid-cols-5 items-end gap-3 px-5 py-4">
          <label className="text-xs font-medium text-gray-500">
            Desde
            <input className={cn(selectClass, "mt-1")} value="01/12/2026" readOnly />
          </label>
          <label className="text-xs font-medium text-gray-500">
            Estación
            <select className={cn(selectClass, "mt-1")} value={station} onChange={(e) => setStation(e.target.value)}>
              <option value="">Todas</option>
              {STATIONS.map((s, i) => (
                <option key={s.name} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-gray-500">
            Estado
            <select className={cn(selectClass, "mt-1")} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Todos</option>
              <option value="abierto">En curso</option>
              <option value="cerrado">Cerrados</option>
            </select>
          </label>
          <label className="text-xs font-medium text-gray-500">
            Revisión
            <select className={cn(selectClass, "mt-1")} value={review} onChange={(e) => setReview(e.target.value)}>
              <option value="">Todos</option>
              <option value="true">Confirmados</option>
              <option value="false">Sin revisar</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              setStation("");
              setStatus("");
              setReview("");
            }}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Limpiar filtros
          </button>
        </div>
      </Card>

      <div className="mb-5 grid grid-cols-4 gap-4">
        {[
          { label: "En el período", value: shifts.length, className: "text-gray-900" },
          { label: "En curso", value: shifts.filter((s) => !s.closed).length, className: "text-green-600" },
          { label: "Confirmados", value: shifts.filter((s) => s.confirmed).length, className: "text-emerald-600" },
          { label: "Sin revisar", value: shifts.filter((s) => s.closed && !s.confirmed).length, className: "text-amber-600" },
        ].map((item) => (
          <Card key={item.label} className="p-4">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={cn("mt-1 text-2xl font-bold", item.className)}>{item.value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title="Historial de turnos" subtitle={`${visible.length} turnos`} />
        <div className="divide-y divide-gray-100">
          {visible.map((shift) => {
            const open = !shift.closed;
            const isExpanded = expanded[shift.id];
            const expected = shift.initial + shift.cash;
            const diff = shift.declared == null ? null : shift.declared - expected;
            return (
              <div key={shift.id}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpanded((prev) => ({ ...prev, [shift.id]: !prev[shift.id] }))}
                  className="flex cursor-pointer items-center gap-3 px-5 py-3.5 transition-colors hover:bg-gray-50"
                >
                  <span className="text-gray-300">{isExpanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <ShiftBadge type={shift.type} />
                      {open ? (
                        <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                          <span className="size-1.5 animate-pulse rounded-full bg-green-500" /> En curso
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                          <CheckCircle className="size-3" /> Cerrado
                        </span>
                      )}
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-800">{STATIONS[shift.station].name}</span>
                      <span className="text-xs text-gray-500">{shift.operator}</span>
                      {shift.confirmed && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">
                          <CheckSquare className="size-3" /> Confirmado
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-gray-400">
                      Apertura: {shift.opened}
                      {shift.closed && <> · Cierre: {shift.closed}</>} · Duración: {duration(shift.minutes)}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-bold text-orange-600">{money(shift.total)}</p>
                    <p className="text-xs text-gray-400">{shift.sales} ventas</p>
                  </div>
                  {open ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose(shift.id);
                      }}
                      className="shrink-0 rounded-lg bg-blue-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      Cerrar turno
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-lg p-2 text-gray-400" title="Imprimir cierre de turno">
                      <Printer className="size-4" />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleConfirm(shift.id);
                    }}
                    title={shift.confirmed ? "Quitar confirmación" : "Marcar como revisado"}
                    className={cn("shrink-0 rounded-lg p-2 transition-colors", shift.confirmed ? "bg-emerald-50 text-emerald-600" : "text-gray-400 hover:bg-emerald-50 hover:text-emerald-500")}
                  >
                    {shift.confirmed ? <CheckSquare className="size-5" /> : <Square className="size-5" />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
                    <div className="grid grid-cols-4 gap-3">
                      <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <p className="text-xs text-gray-400">Saldo inicial</p>
                        <p className="mt-0.5 font-semibold text-gray-900">{money(shift.initial)}</p>
                      </div>
                      <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <p className="text-xs text-gray-400">Ventas efectivo</p>
                        <p className="mt-0.5 font-semibold text-gray-900">{money(shift.cash)}</p>
                      </div>
                      <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <p className="text-xs text-gray-400">Esperado en caja</p>
                        <p className="mt-0.5 font-semibold text-gray-900">{money(expected)}</p>
                      </div>
                      <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <p className="text-xs text-gray-400">Declarado</p>
                        {shift.declared == null ? (
                          <p className="mt-0.5 text-sm text-gray-400">Turno en curso</p>
                        ) : (
                          <p className="mt-0.5 font-semibold text-gray-900">
                            {money(shift.declared)}
                            <span className={cn("ml-2 text-xs", diff === 0 ? "text-green-600" : "text-red-600")}>{diff === 0 ? "Sin diferencia" : `${diff > 0 ? "+" : ""}${money(diff)}`}</span>
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-gray-500">
                      Transferencias del turno: <span className="font-semibold text-gray-700">{money(shift.total - shift.cash)}</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="py-10 text-center">
              <p className="font-medium text-gray-400">Sin turnos con esos filtros</p>
              <p className="mt-1 text-sm text-gray-300">Probá limpiando los filtros</p>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}

/* ---------------------------------- Stock --------------------------------- */

function StockScreen({ stock, depot, onSend }) {
  const [sending, setSending] = useState(null);
  const [form, setForm] = useState({ product: "p1", qty: 6 });
  const [message, setMessage] = useState("");

  const inDepot = PRODUCTS.filter((p) => depot[p.id] > 0);

  const confirmSend = () => {
    const qty = Math.max(1, Math.min(Number(form.qty) || 0, depot[form.product]));
    onSend(sending, form.product, qty);
    setMessage(`Se enviaron ${qty} u. de ${productById(form.product).name.split(" x ")[0]} a ${STATIONS[sending].name}.`);
    setSending(null);
  };

  return (
    <>
      <PageHeader
        title="Stock Global"
        subtitle="Gestión de depósito y distribución a estaciones"
        action={
          <div className="flex items-center gap-2">
            <LiveBadge />
            <RefreshButton />
          </div>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-900 px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <Warehouse className="size-6 text-blue-200" />
          <div>
            <p className="font-semibold">Depósito Central</p>
            <p className="text-sm text-blue-300">{inDepot.length} productos disponibles para distribuir</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          {inDepot.slice(0, 4).map((p) => (
            <span key={p.id}>
              <span className="text-blue-300">{p.name.split(" ").slice(0, 2).join(" ")}</span>
              <span className="ml-1 font-bold">{depot[p.id]} u.</span>
            </span>
          ))}
          {inDepot.length > 4 && <span className="text-blue-300">+{inDepot.length - 4} más</span>}
        </div>
      </div>

      {message && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-sm text-green-800">
          <CheckCircle className="size-4" /> {message}
        </div>
      )}

      <div className="mb-5 grid grid-cols-3 gap-5">
        {STATIONS.map((st, index) => {
          const items = PRODUCTS.map((p) => ({ product: p, qty: stock[p.id][index] }));
          const alerts = items.filter((i) => i.qty < i.product.min);
          return (
            <Card key={st.name} className={cn("flex flex-col border-t-4", st.border)}>
              <CardHeader
                title={st.name}
                subtitle={st.address}
                action={alerts.length > 0 && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">{alerts.length} alertas</span>}
              />
              <div className="flex gap-2 px-4 pt-3">
                <button type="button" onClick={() => setSending(index)} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-500 py-2 text-xs font-semibold text-white hover:bg-orange-600">
                  <Send className="size-3.5" /> Enviar
                </button>
                <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-2 text-xs font-semibold text-gray-600">
                  <Undo2 className="size-3.5" /> Corregir
                </span>
                <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-2 text-xs font-semibold text-gray-600">
                  <ArrowUpFromLine className="size-3.5" /> Retiro
                </span>
              </div>

              {sending === index && (
                <div className="mx-4 mt-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
                  <p className="text-xs font-semibold text-orange-800">Enviar desde el depósito</p>
                  <div className="mt-2 flex gap-2">
                    <select value={form.product} onChange={(e) => setForm((f) => ({ ...f, product: e.target.value }))} className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-800">
                      {inDepot.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name.split(" x ")[0]} ({depot[p.id]})
                        </option>
                      ))}
                    </select>
                    <input type="number" min="1" value={form.qty} onChange={(e) => setForm((f) => ({ ...f, qty: e.target.value }))} className="w-14 rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-800" />
                  </div>
                  <div className="mt-2 flex justify-end gap-2">
                    <button type="button" onClick={() => setSending(null)} className="rounded-md px-2.5 py-1 text-xs text-gray-600 hover:bg-white">
                      Cancelar
                    </button>
                    <button type="button" onClick={confirmSend} className="rounded-md bg-orange-500 px-2.5 py-1 text-xs font-semibold text-white">
                      Confirmar envío
                    </button>
                  </div>
                </div>
              )}

              <ul className="mt-3 flex-1 divide-y divide-gray-50 border-t border-gray-100">
                {items.map(({ product, qty }) => {
                  const low = qty < product.min;
                  return (
                    <li key={product.id} className="flex items-center justify-between gap-2 px-4 py-2">
                      <span className="min-w-0 truncate text-xs text-gray-700">{product.name}</span>
                      <span className={cn("shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums", qty === 0 ? "bg-red-100 text-red-700" : low ? "bg-amber-100 text-amber-700" : "bg-green-50 text-green-700")}>
                        {qty} u.
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        <CardHeader title="Vista consolidada" subtitle="Depósito y estaciones, producto por producto" />
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-xs text-gray-500 uppercase">
              <th className="px-4 py-2.5 text-left font-semibold">Producto</th>
              <th className="border-x border-blue-100 bg-blue-50 px-4 py-2.5 text-center font-semibold text-blue-800">
                <span className="inline-flex items-center gap-1">
                  <Warehouse className="size-3.5" /> Depósito
                </span>
              </th>
              {STATIONS.map((s) => (
                <th key={s.name} className="px-4 py-2.5 text-center font-semibold">
                  {s.name}
                </th>
              ))}
              <th className="px-4 py-2.5 text-right font-semibold">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {PRODUCTS.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-2.5 text-xs font-medium text-gray-900">{p.name}</td>
                <td className="border-x border-blue-100 bg-blue-50 px-4 py-2.5 text-center font-semibold text-blue-800">{depot[p.id]}</td>
                {stock[p.id].map((qty, i) => (
                  <td key={i} className="px-4 py-2.5 text-center">
                    <span className={cn("inline-block min-w-9 rounded-md px-2 py-0.5 text-xs font-semibold", qty < p.min ? "bg-red-50 text-red-700" : "text-gray-800")}>{qty}</span>
                  </td>
                ))}
                <td className="px-4 py-2.5 text-right font-bold text-gray-900 tabular-nums">{depot[p.id] + stock[p.id].reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function LlorensDemo() {
  const [screen, setScreen] = useState("dashboard");
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const [stock, setStock] = useState(INITIAL_STOCK);
  const [depot, setDepot] = useState(INITIAL_DEPOT);
  const [sales, setSales] = useState(INITIAL_SALES);

  // Mientras se mira el dashboard, entra una venta nueva cada pocos segundos.
  useEffect(() => {
    if (screen !== "dashboard") return undefined;
    let step = 0;
    const timer = setInterval(() => {
      const next = LIVE_FEED[step % LIVE_FEED.length];
      step += 1;
      setSales((prev) => [{ ...next, id: prev[0].id + 1, time: nowTime(), shift: "mañana", isNew: true }, ...prev.map((s) => ({ ...s, isNew: false }))].slice(0, 12));
    }, 4500);
    return () => clearInterval(timer);
  }, [screen]);

  const todayTotal = useMemo(() => 3646800 + sales.slice(0, sales.length - INITIAL_SALES.length).reduce((sum, s) => sum + s.qty * productById(s.product).price, 0), [sales]);
  const openShifts = shifts.filter((s) => !s.closed).length;

  const closeShift = (id) =>
    setShifts((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const expected = s.initial + s.cash;
        return { ...s, closed: `Hoy ${nowTime()}`, declared: expected };
      }),
    );

  const toggleConfirm = (id) => setShifts((prev) => prev.map((s) => (s.id === id ? { ...s, confirmed: !s.confirmed } : s)));

  const send = (station, productId, qty) => {
    setDepot((prev) => ({ ...prev, [productId]: prev[productId] - qty }));
    setStock((prev) => ({ ...prev, [productId]: prev[productId].map((value, i) => (i === station ? value + qty : value)) }));
  };

  return (
    <div className="flex h-[800px] w-[1280px] flex-col overflow-hidden bg-gray-50 text-left antialiased">
      <header className="flex h-14 shrink-0 items-center gap-3 bg-blue-900 px-4 shadow-md">
        <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500">
          <Fuel className="size-4 text-white" />
        </div>
        <p className="font-bold text-white">Llorens Combustibles</p>
        <span className="flex-1" />
        <p className="text-sm text-white">Administrador</p>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-60 shrink-0 flex-col bg-blue-900 text-white">
          <div className="border-b border-blue-800 px-4 py-3">
            <p className="mb-1 text-xs tracking-wider text-blue-300 uppercase">Sesión</p>
            <p className="text-sm font-medium">Administración</p>
            <span className="mt-1 inline-block rounded-full bg-orange-500 px-2 py-0.5 text-xs">Administrador</span>
          </div>
          <nav className="flex-1 space-y-0.5 px-2 py-3" aria-label="Menú de la demo">
            {NAV.map((item) => {
              const active = item.id === screen;
              const enabled = Boolean(item.id);
              return (
                <button
                  key={item.label}
                  type="button"
                  disabled={!enabled}
                  onClick={() => enabled && setScreen(item.id)}
                  title={enabled ? undefined : "Disponible en el sistema completo"}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                    active ? "bg-orange-500 text-white" : enabled ? "text-blue-100 hover:bg-blue-800" : "cursor-default text-blue-400/50",
                  )}
                >
                  <item.icon className="size-5 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.id === "turnos" && openShifts > 0 && <span className="rounded-full bg-white/15 px-1.5 text-[11px]">{openShifts}</span>}
                </button>
              );
            })}
          </nav>
          <p className="border-t border-blue-800 px-4 py-3 text-[11px] text-blue-300">Concepción · Simoca · Villa Quinteros</p>
        </aside>

        <main className="flex-1 overflow-y-auto px-6 py-5">
          {screen === "dashboard" && <DashboardScreen stock={stock} sales={sales} todayTotal={todayTotal} />}
          {screen === "turnos" && <ShiftsScreen shifts={shifts} onClose={closeShift} onToggleConfirm={toggleConfirm} />}
          {screen === "stock" && <StockScreen stock={stock} depot={depot} onSend={send} />}
        </main>
      </div>
    </div>
  );
}

export default LlorensDemo;
