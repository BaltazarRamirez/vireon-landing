import {
  Activity,
  AlertTriangle,
  Banknote,
  BarChart3,
  Boxes,
  FileSpreadsheet,
  HandCoins,
  LayoutDashboard,
  Package,
  Receipt,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { DEBTORS, MOVEMENTS, PRODUCTS, RECENT_SALES, formatMoney, stockState } from "./data";
import logo from "./logo.png";
import SmartStockScreen from "./SmartStock";
import { buttonClasses, cn, inputClasses } from "./styles";
import { Badge, Card, CardHeader, PageHeader, StatCard, Td, Th } from "./ui";

/**
 * Demo interactiva de Neumacon para la landing. Replica la interfaz real del
 * sistema (menú, Panel, Inventario y Stock Inteligente) con datos de ejemplo.
 * Diseño fijo de 1280×800: se muestra dentro de ScaledFrame.
 */

const NAV = [
  {
    section: "Operación",
    items: [
      { id: "panel", label: "Panel", icon: LayoutDashboard },
      { label: "Nueva venta", icon: ShoppingCart },
      { label: "Ventas", icon: Receipt },
      { label: "Clientes y cuentas", icon: Users },
    ],
  },
  {
    section: "Stock",
    items: [
      { label: "Productos", icon: Package },
      { id: "inventario", label: "Inventario", icon: Boxes },
      { id: "smart", label: "Stock Inteligente", icon: Sparkles },
      { label: "Proveedores y compras", icon: Truck },
      { label: "Importar listas Excel", icon: FileSpreadsheet },
    ],
  },
  {
    section: "Gestión",
    items: [
      { label: "Actividad", icon: Activity },
      { label: "Reportes", icon: BarChart3 },
      { label: "Configuración", icon: Settings },
    ],
  },
];

function Sidebar({ screen, onNavigate }) {
  return (
    <aside className="flex w-60 shrink-0 flex-col bg-slate-950 text-slate-300">
      <div className="flex items-center gap-3 px-5 py-5">
        <img src={logo} alt="" className="size-11 shrink-0 object-contain" />
        <div>
          <p className="text-base font-bold tracking-wide text-white">NEUMACON</p>
          <p className="text-[11px] text-slate-500">Gestión comercial</p>
        </div>
      </div>
      <nav className="flex-1 space-y-5 px-3 py-1" aria-label="Menú de la demo">
        {NAV.map((group) => (
          <div key={group.section}>
            <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">{group.section}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.id === screen;
                const enabled = Boolean(item.id);
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      disabled={!enabled}
                      onClick={() => enabled && onNavigate(item.id)}
                      title={enabled ? undefined : "Disponible en el sistema completo"}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                        active
                          ? "bg-amber-500/15 text-amber-300"
                          : enabled
                            ? "text-slate-300 hover:bg-white/5 hover:text-white"
                            : "cursor-default text-slate-600",
                      )}
                    >
                      <item.icon className="size-4" aria-hidden />
                      {item.label}
                      {enabled && !active && <span className="ml-auto size-1.5 rounded-full bg-amber-400/70" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 px-5 py-4 text-[11px] text-slate-500">
        Desarrollado por <span className="font-semibold text-slate-300">VIREON</span>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-8">
      <p className="text-sm text-slate-500">
        Neumacon · <span className="font-medium text-slate-700">Distribuidor oficial Pirelli</span>
      </p>
      <div className="ml-auto flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">VD</span>
        <div className="leading-tight">
          <p className="text-sm font-medium text-slate-800">Vendedor demo</p>
          <p className="text-xs text-slate-500">Administrador</p>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Panel --------------------------------- */

function PanelScreen({ onNavigate, products, sales, movements }) {
  const low = products.filter((p) => p.category !== "Servicios" && p.stock <= p.min);
  return (
    <>
      <PageHeader
        title="Panel"
        description="Hola. Lo de hoy en el local: ventas, caja, stock y lo que hay que atender."
        actions={
          <>
            <button type="button" onClick={() => onNavigate("smart")} className={buttonClasses.primary}>
              <Sparkles className="size-4" aria-hidden /> Stock Inteligente
            </button>
            <button type="button" onClick={() => onNavigate("inventario")} className={buttonClasses.secondary}>
              <Boxes className="size-4" aria-hidden /> Ver inventario
            </button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Ventas de hoy" value={formatMoney(sales.filter((x) => x.time.startsWith("Hoy")).reduce((sum, x) => sum + x.total, 0))} hint={`${sales.filter((x) => x.time.startsWith("Hoy")).length} confirmadas`} icon={ShoppingCart} tone="green" />
        <StatCard label="Cobrado hoy" value={formatMoney(542800)} hint="Caja del día, sin duplicar el ticket" icon={Banknote} tone="blue" />
        <StatCard label="Stock bajo" value={String(low.length)} hint={`${low.filter((p) => p.stock === 0).length} sin stock`} icon={AlertTriangle} tone="amber" />
        <StatCard label="Deuda neta de clientes" value={formatMoney(3525375)} hint="3 con saldo deudor" icon={HandCoins} tone="blue" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Últimas ventas" action={<span className="text-sm font-medium text-amber-800">Ver todas</span>} />
          <table className="w-full">
            <thead className="bg-slate-50/60">
              <tr>
                <Th>Venta</Th>
                <Th>Cliente</Th>
                <Th className="text-right">Total</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sales.slice(0, 4).map((sale) => (
                <tr key={sale.code} className="hover:bg-slate-50">
                  <Td>
                    <p className="font-medium text-slate-900">{sale.code}</p>
                    <p className="text-xs text-slate-500">{sale.time}</p>
                  </Td>
                  <Td>
                    {sale.customer}
                    <p className="text-xs text-slate-500">{sale.methods}</p>
                  </Td>
                  <Td className="text-right font-semibold tabular-nums">{formatMoney(sale.total)}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <CardHeader
            title="Atención de stock"
            action={
              <button type="button" onClick={() => onNavigate("inventario")} className="text-sm font-medium text-amber-800 hover:underline">
                Inventario
              </button>
            }
          />
          <ul className="divide-y divide-slate-100 px-5 py-1 text-sm">
            {low.map((product) => {
              const state = stockState(product);
              return (
                <li key={product.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="font-mono text-xs text-slate-500">{product.code}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("font-semibold tabular-nums", product.stock === 0 ? "text-red-700" : "text-amber-800")}>
                      {product.stock} u.
                    </p>
                    <Badge tone={state.tone}>{state.label}</Badge>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Cuentas a cobrar" action={<span className="text-sm font-medium text-amber-800">Clientes</span>} />
          <ul className="divide-y divide-slate-100 px-5 py-1 text-sm">
            {DEBTORS.map((debtor) => (
              <li key={debtor.name} className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-medium text-slate-900">{debtor.name}</span>
                <div className="text-right">
                  <p className="font-semibold text-slate-900 tabular-nums">{formatMoney(debtor.balance)}</p>
                  {debtor.limit !== null && <p className="text-xs text-slate-500">Tope {formatMoney(debtor.limit)}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Últimos movimientos" action={<span className="text-sm font-medium text-amber-800">Kardex</span>} />
          <table className="w-full">
            <tbody className="divide-y divide-slate-100">
              {movements.slice(0, 4).map((movement, index) => (
                <tr key={`${movement.product}-${movement.time}-${index}`}>
                  <Td>
                    <p className="font-medium text-slate-900">{movement.product}</p>
                    <p className="text-xs text-slate-500">{movement.time}</p>
                  </Td>
                  <Td>
                    <Badge tone={movement.tone}>{movement.reason}</Badge>
                  </Td>
                  <Td className={cn("text-right font-semibold tabular-nums", movement.qty > 0 ? "text-emerald-600" : "text-red-600")}>
                    {movement.qty > 0 ? `+${movement.qty}` : movement.qty}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}

/* -------------------------------- Inventario ------------------------------ */

const REASON_TONE = { Venta: "slate", Recepción: "green", Ajuste: "amber" };

function InventoryScreen({ products, movements, onAdjust }) {
  const [tab, setTab] = useState("articulos");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [stock, setStock] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [adjust, setAdjust] = useState({ qty: 1, reason: "" });
  const goods = products.filter((p) => p.category !== "Servicios");
  const categories = [...new Set(goods.map((p) => p.category))];
  const selected = products.find((p) => p.id === selectedId);

  const rows = goods.filter((p) => {
    const term = query.trim().toLowerCase();
    if (term && !p.name.toLowerCase().includes(term) && !p.code.toLowerCase().includes(term)) return false;
    if (category !== "all" && p.category !== category) return false;
    if (stock === "in") return p.stock > p.min;
    if (stock === "low") return p.stock > 0 && p.stock <= p.min;
    if (stock === "out") return p.stock <= 0;
    return true;
  });

  const saveAdjust = () => {
    if (!selected || !adjust.qty || adjust.reason.trim().length < 3) return;
    onAdjust(selected, Number(adjust.qty), adjust.reason.trim());
    setAdjust({ qty: 1, reason: "" });
  };

  return (
    <>
      <PageHeader title="Inventario" description="Stock disponible, mínimos, precios y costo de cada artículo." />
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Productos" value={String(goods.length)} hint="Activos a la venta" icon={Package} />
        <StatCard label="Unidades en depósito" value={String(goods.reduce((s, p) => s + Math.max(0, p.stock), 0))} hint="Suma de todo el depósito" icon={Boxes} tone="blue" />
        <StatCard label="Stock bajo" value={String(goods.filter((p) => p.stock > 0 && p.stock <= p.min).length)} hint="En o debajo del mínimo" icon={AlertTriangle} tone="amber" />
        <StatCard label="Sin stock" value={String(goods.filter((p) => p.stock <= 0).length)} hint="Se puede vender con aviso" icon={AlertTriangle} tone="red" />
      </div>

      <div className="mt-6 flex gap-1 border-b border-slate-200">
        {[
          { id: "articulos", label: "Artículos" },
          { id: "movimientos", label: `Movimientos (${movements.length})` },
        ].map((item) => (
          <button key={item.id} type="button" onClick={() => setTab(item.id)} className={cn("-mb-px border-b-2 px-4 py-2 text-sm font-medium", tab === item.id ? "border-amber-500 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-800")}>
            {item.label}
          </button>
        ))}
      </div>

      {tab === "articulos" ? (
        <div className={cn("mt-4 grid gap-4", selected ? "grid-cols-[1fr_270px]" : "grid-cols-1")}>
          <Card>
            <div className="flex items-end gap-3 border-b border-slate-100 p-4">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre, código interno o de proveedor" className={cn(inputClasses, "pl-9")} aria-label="Buscar en inventario" />
              </div>
              <label className="text-xs font-medium text-slate-500">
                Rubro
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={cn(inputClasses, "mt-1 w-36")}>
                  <option value="all">Todos</option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-slate-500">
                Stock
                <select value={stock} onChange={(e) => setStock(e.target.value)} className={cn(inputClasses, "mt-1 w-32")}>
                  <option value="all">Todos</option>
                  <option value="in">Con stock</option>
                  <option value="low">Reponer</option>
                  <option value="out">Sin stock</option>
                </select>
              </label>
            </div>
            <table className="w-full">
              <thead className="bg-slate-50/60">
                <tr>
                  <Th>Código</Th>
                  <Th>Artículo</Th>
                  <Th className="text-right">Precios</Th>
                  <Th className="text-right">Costo</Th>
                  <Th className="text-right">Disponible</Th>
                  <Th>Estado</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((product) => {
                  const state = stockState(product);
                  return (
                    <tr key={product.id} onClick={() => setSelectedId(product.id)} className={cn("cursor-pointer", product.id === selectedId ? "bg-amber-50/60" : "hover:bg-slate-50")}>
                      <Td className="font-mono text-[11px] whitespace-nowrap text-slate-500">{product.code}</Td>
                      <Td className="font-medium text-slate-900">
                        {product.name}
                        <span className="block text-xs font-normal text-slate-400">{product.category}</span>
                      </Td>
                      <Td className="text-right text-xs tabular-nums">
                        <span className="block text-slate-800">{formatMoney(product.cash)}</span>
                        <span className="block text-slate-400">Tarjeta {formatMoney(product.card)}</span>
                      </Td>
                      <Td className="text-right text-xs text-slate-500 tabular-nums">{formatMoney(product.cost)}</Td>
                      <Td className="text-right font-semibold whitespace-nowrap tabular-nums">
                        {product.stock} <span className="font-normal text-slate-400">/ mín. {product.min}</span>
                      </Td>
                      <Td>
                        <Badge tone={state.tone}>{state.label}</Badge>
                      </Td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <Td className="py-10 text-center text-slate-500" colSpan={6}>
                      Nada para mostrar con esos filtros.
                    </Td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>

          {selected && (
            <Card className="self-start">
              <CardHeader title={`Ficha · ${selected.code}`} action={<button type="button" onClick={() => setSelectedId(null)} className="text-lg leading-none text-slate-400 hover:text-slate-700" aria-label="Cerrar ficha">×</button>} />
              <div className="space-y-3 p-5 text-sm">
                <p className="font-semibold text-slate-900">{selected.name}</p>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Contado</dt>
                    <dd className="font-semibold text-slate-800">{formatMoney(selected.cash)}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Tarjeta</dt>
                    <dd className="font-semibold text-slate-800">{formatMoney(selected.card)}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Costo neto</dt>
                    <dd className="font-semibold text-slate-800">{formatMoney(selected.cost)}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Margen contado</dt>
                    <dd className="font-semibold text-emerald-700">{Math.round(((selected.cash - selected.cost) / selected.cash) * 100)}%</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-500">Proveedor</dt>
                    <dd className="font-medium text-slate-800">{selected.supplier}</dd>
                  </div>
                </dl>
                <div className="rounded-lg border border-slate-200 p-3">
                  <p className="text-xs font-semibold text-slate-700">Ajuste manual de stock</p>
                  <p className="text-[11px] text-slate-500">Disponible ahora: {selected.stock} u.</p>
                  <div className="mt-2 flex gap-2">
                    <input type="number" value={adjust.qty} onChange={(e) => setAdjust((a) => ({ ...a, qty: e.target.value }))} className={cn(inputClasses, "w-20")} aria-label="Cantidad del ajuste" />
                    <input value={adjust.reason} onChange={(e) => setAdjust((a) => ({ ...a, reason: e.target.value }))} placeholder="Ej.: diferencia de conteo" className={cn(inputClasses, "min-w-0 flex-1")} aria-label="Motivo" />
                  </div>
                  <button type="button" onClick={saveAdjust} disabled={adjust.reason.trim().length < 3 || !Number(adjust.qty)} className={cn(buttonClasses.primary, "mt-2 w-full py-2")}>
                    Guardar ajuste
                  </button>
                </div>
              </div>
            </Card>
          )}
        </div>
      ) : (
        <Card className="mt-4">
          <table className="w-full">
            <thead className="bg-slate-50/60">
              <tr>
                <Th>Fecha</Th>
                <Th>Artículo</Th>
                <Th>Motivo</Th>
                <Th>Usuario</Th>
                <Th className="text-right">Cantidad</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {movements.map((m, index) => (
                <tr key={`${m.product}-${index}`}>
                  <Td className="text-xs whitespace-nowrap text-slate-500">{m.time}</Td>
                  <Td className="font-medium text-slate-900">
                    {m.product}
                    {m.note && <span className="block text-xs font-normal text-slate-400">{m.note}</span>}
                  </Td>
                  <Td>
                    <Badge tone={REASON_TONE[m.reason] ?? m.tone}>{m.reason}</Badge>
                  </Td>
                  <Td className="text-xs text-slate-500">{m.user ?? "Vendedor demo"}</Td>
                  <Td className={cn("text-right font-semibold tabular-nums", m.qty > 0 ? "text-emerald-700" : "text-slate-700")}>
                    {m.qty > 0 ? `+${m.qty}` : m.qty}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function NeumaconDemo() {
  const [screen, setScreen] = useState("panel");
  // Estado compartido: una venta confirmada descuenta stock y aparece en el Panel.
  const [products, setProducts] = useState(PRODUCTS);
  const [sales] = useState(RECENT_SALES);
  const [movements, setMovements] = useState(MOVEMENTS);
  const adjustStock = (product, qty, reason) => {
    const now = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
    setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, stock: p.stock + qty } : p)));
    setMovements((prev) => [{ product: product.name, time: `Hoy, ${now}`, reason: "Ajuste", tone: "amber", qty, note: reason }, ...prev]);
  };

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden bg-slate-50 text-left font-sans text-slate-900 antialiased">
      <Sidebar screen={screen} onNavigate={setScreen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-8 py-7">
          {screen === "panel" && <PanelScreen onNavigate={setScreen} products={products} sales={sales} movements={movements} />}
          {screen === "smart" && <SmartStockScreen products={products} />}
          {screen === "inventario" && <InventoryScreen products={products} movements={movements} onAdjust={adjustStock} />}
        </main>
      </div>
    </div>
  );
}

export default NeumaconDemo;
