import { Banknote, BarChart2, Clock, ClipboardList, Fuel, LayoutDashboard, LineChart, MapPin, Package, TrendingUp, Wallet } from "lucide-react";
import { useState } from "react";

/**
 * Demo interactiva de Llorens (gestión multisucursal de lubricantes y
 * combustibles). Replica la interfaz real (~/Desktop/Trabajos/llorens-combustibles):
 * barra superior y menú azul marino, naranja para lo activo y las cifras.
 * Montos, ventas, operadores y stock son de ejemplo. Diseño fijo de 1280×800.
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

const STATIONS = ["Concepción", "Simoca", "Villa Quinteros"];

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

const INITIAL_SHIFTS = [
  { station: 0, operator: "Operador A", opened: "06:00", sales: 42, total: 1268400, open: true },
  { station: 1, operator: "Operador B", opened: "06:00", sales: 51, total: 1532100, open: true },
  { station: 2, operator: "Operador C", opened: "07:00", sales: 28, total: 846300, open: true },
];

const STOCK = [
  { product: "Lubricante 15W40 mineral x 4 L", stock: [24, 31, 6] },
  { product: "Lubricante 10W40 semisintético x 4 L", stock: [18, 4, 12] },
  { product: "Lubricante 5W30 sintético x 4 L", stock: [9, 14, 0] },
  { product: "Aditivo limpia inyectores", stock: [40, 22, 17] },
  { product: "Filtro de aceite universal", stock: [15, 3, 8] },
  { product: "Líquido refrigerante x 1 L", stock: [33, 27, 19] },
  { product: "Lubricante 2T motos x 1 L", stock: [12, 20, 5] },
];

const MIN_STOCK = 6;

const money = (value) => `$ ${value.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function Card({ children, className }) {
  return <div className={cn("rounded-xl border border-gray-200 bg-white shadow-sm", className)}>{children}</div>;
}

/* -------------------------------- Dashboard ------------------------------- */

function DashboardScreen() {
  const current = MONTHS[MONTHS.length - 1];
  return (
    <div className="space-y-5">
      <Card className="p-5">
        <h2 className="text-[15px] font-semibold text-gray-900">Resumen mensual</h2>
        <table className="mt-3 w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-xs text-gray-500 uppercase">
              <th className="px-3 py-2.5 text-left font-semibold">Mes</th>
              <th className="px-3 py-2.5 text-right font-semibold">Facturación</th>
              <th className="px-3 py-2.5 text-right font-semibold">Ventas</th>
              <th className="px-3 py-2.5 text-right font-semibold">Promedio</th>
              <th className="px-3 py-2.5 text-right font-semibold">Vs mes ant.</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((row, index) => {
              const last = index === MONTHS.length - 1;
              return (
                <tr key={row.month} className={cn("border-t border-gray-100", last && "bg-orange-50")}>
                  <td className="px-3 py-2.5 font-medium text-gray-900">
                    {row.month}
                    {last && <span className="ml-2 inline-block size-2 rounded-full bg-orange-500" />}
                  </td>
                  <td className="px-3 py-2.5 text-right font-semibold text-orange-600 tabular-nums">{money(row.revenue)}</td>
                  <td className="px-3 py-2.5 text-right text-gray-700 tabular-nums">{row.sales}</td>
                  <td className="px-3 py-2.5 text-right text-gray-700 tabular-nums">{money(row.avg)}</td>
                  <td className="px-3 py-2.5 text-right text-xs font-semibold text-green-600">
                    <TrendingUp className="mr-1 inline size-3.5" />+{row.delta.toFixed(1)}% vs mes ant.
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Facturación</p>
          <p className="mt-1 text-2xl font-bold text-orange-600">{money(current.revenue)}</p>
          <div className="mt-3 h-1.5 rounded-full bg-gray-100">
            <div className="h-1.5 w-full rounded-full bg-orange-500" />
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Cantidad de ventas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{current.sales.toLocaleString("es-AR")}</p>
          <p className="mt-2 text-xs font-semibold text-green-600">+2,7% vs mes ant.</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Ticket promedio</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{money(current.avg)}</p>
          <p className="mt-2 text-xs font-semibold text-green-600">+1,2% vs mes ant.</p>
        </Card>
        <Card className="p-4">
          <p className="flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="size-3.5" /> Estación líder
          </p>
          <p className="mt-1 text-lg font-bold text-gray-900">Simoca</p>
          <p className="mt-1 text-xs text-gray-500">38% del mes</p>
        </Card>
      </div>

      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <Card className="p-5">
          <h3 className="font-semibold text-gray-900">Facturación por estación</h3>
          <p className="text-xs text-gray-500">Participación del mes seleccionado</p>
          <ul className="mt-4 space-y-3.5">
            {BY_STATION.map((row, index) => (
              <li key={row.station} className="flex items-center gap-4 text-sm">
                <span className="w-4 text-gray-400">{index + 1}</span>
                <span className="w-32 font-medium text-gray-900">{row.station}</span>
                <div className="h-2 flex-1 rounded-full bg-gray-100">
                  <div className={cn("h-2 rounded-full", row.color)} style={{ width: `${row.share}%` }} />
                </div>
                <span className="w-10 text-xs text-gray-500">{row.share}%</span>
                <span className="w-32 text-right font-semibold text-orange-600 tabular-nums">{money(row.revenue)}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold text-gray-900">Forma de pago</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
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
  );
}

/* --------------------------------- Turnos --------------------------------- */

function ShiftsScreen({ shifts, onToggle }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Turnos</h1>
        <p className="text-sm text-gray-500">Cada estación abre y cierra su turno. Al cerrar, la caja queda conciliada con las ventas.</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {shifts.map((shift) => (
          <Card key={shift.station} className={cn("p-5", shift.open ? "border-orange-200" : "")}>
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-lg font-bold text-gray-900">
                  <MapPin className="size-4 text-orange-500" /> {STATIONS[shift.station]}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  {shift.operator} · desde las {shift.opened}
                </p>
              </div>
              <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", shift.open ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-600")}>
                {shift.open ? "Abierto" : "Cerrado"}
              </span>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Ventas del turno</dt>
                <dd className="mt-1 text-lg font-bold text-gray-900">{shift.sales}</dd>
              </div>
              <div className="rounded-lg bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Total</dt>
                <dd className="mt-1 text-base font-bold whitespace-nowrap text-orange-600">{money(shift.total)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => onToggle(shift.station)}
              className={cn(
                "mt-5 w-full rounded-lg py-2.5 text-sm font-semibold transition-colors",
                shift.open ? "bg-blue-900 text-white hover:bg-blue-800" : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
              )}
            >
              {shift.open ? "Cerrar turno" : "Abrir nuevo turno"}
            </button>
            {!shift.open && <p className="mt-2 text-center text-xs text-green-600">Caja cerrada y conciliada ✓</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- Stock --------------------------------- */

function StockScreen() {
  const [station, setStation] = useState("all");
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Stock Global</h1>
        <p className="text-sm text-gray-500">Unidades por estación. En rojo, lo que está por debajo del mínimo ({MIN_STOCK} u.).</p>
      </div>
      <div className="flex gap-2">
        {[{ id: "all", label: "Todas las estaciones" }, ...STATIONS.map((name, index) => ({ id: index, label: name }))].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setStation(item.id)}
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              station === item.id ? "bg-orange-500 text-white" : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-xs text-gray-500 uppercase">
              <th className="px-4 py-3 text-left font-semibold">Producto</th>
              {STATIONS.map((name, index) =>
                station === "all" || station === index ? (
                  <th key={name} className="px-4 py-3 text-right font-semibold">
                    {name}
                  </th>
                ) : null,
              )}
              <th className="px-4 py-3 text-right font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {STOCK.map((row) => {
              const values = station === "all" ? row.stock : [row.stock[station]];
              return (
                <tr key={row.product} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium text-gray-900">{row.product}</td>
                  {values.map((value, index) => (
                    <td key={index} className="px-4 py-3 text-right tabular-nums">
                      <span className={cn("inline-block min-w-10 rounded-md px-2 py-0.5 font-semibold", value < MIN_STOCK ? "bg-red-50 text-red-700" : "text-gray-800")}>{value}</span>
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right font-bold text-gray-900 tabular-nums">{values.reduce((a, b) => a + b, 0)}</td>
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

function LlorensDemo() {
  const [screen, setScreen] = useState("dashboard");
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const openShifts = shifts.filter((s) => s.open).length;

  const toggleShift = (station) =>
    setShifts((prev) =>
      prev.map((shift) => {
        if (shift.station !== station) return shift;
        if (shift.open) return { ...shift, open: false };
        const opened = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
        return { ...shift, open: true, opened, sales: 0, total: 0 };
      }),
    );

  return (
    <div className="flex h-[800px] w-[1280px] flex-col overflow-hidden bg-gray-50 text-left antialiased">
      <header className="flex h-14 shrink-0 items-center gap-3 bg-blue-900 px-4 shadow-md">
        <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500">
          <Fuel className="size-4 text-white" />
        </div>
        <p className="font-bold text-white">Llorens Combustibles</p>
        <span className="mx-auto rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-blue-950">Demo · datos ficticios</span>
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
          {screen === "dashboard" && <DashboardScreen />}
          {screen === "turnos" && <ShiftsScreen shifts={shifts} onToggle={toggleShift} />}
          {screen === "stock" && <StockScreen />}
        </main>
      </div>
    </div>
  );
}

export default LlorensDemo;
