import {
  Activity,
  AlertTriangle,
  Banknote,
  BarChart3,
  Boxes,
  CheckCircle2,
  FileSpreadsheet,
  HandCoins,
  LayoutDashboard,
  Minus,
  Package,
  Plus,
  Receipt,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CUSTOMERS, DEBTORS, MOVEMENTS, PAYMENT_METHODS, PRODUCTS, RECENT_SALES, formatMoney, stockState } from "./data";
import logo from "./logo.png";
import { buttonClasses, cn, inputClasses } from "./styles";
import { Badge, Card, CardHeader, PageHeader, StatCard, Td, Th } from "./ui";

/**
 * Demo interactiva de Neumacon para la landing. Replica la interfaz real del
 * sistema (menú, Panel, Nueva venta e Inventario) con datos de ejemplo.
 * Diseño fijo de 1280×800: se muestra dentro de ScaledFrame.
 */

const NAV = [
  {
    section: "Operación",
    items: [
      { id: "panel", label: "Panel", icon: LayoutDashboard },
      { id: "venta", label: "Nueva venta", icon: ShoppingCart },
      { label: "Ventas", icon: Receipt },
      { label: "Clientes y cuentas", icon: Users },
    ],
  },
  {
    section: "Stock",
    items: [
      { label: "Productos", icon: Package },
      { id: "inventario", label: "Inventario", icon: Boxes },
      { label: "Stock Inteligente", icon: Sparkles },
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
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
        Demo interactiva · datos de ejemplo
      </span>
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
            <button type="button" onClick={() => onNavigate("venta")} className={buttonClasses.primary}>
              <ShoppingCart className="size-4" aria-hidden /> Nueva venta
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

/* ------------------------------- Nueva venta ------------------------------ */

function SaleScreen({ products, saleNumber, onConfirm }) {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([
    { product: products[0], qty: 2, priceKind: "cash" },
    { product: products[9], qty: 1, priceKind: "cash" },
  ]);
  const [customer, setCustomer] = useState(CUSTOMERS[0]);
  const [method, setMethod] = useState(PAYMENT_METHODS[0]);
  const [confirmed, setConfirmed] = useState(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((p) => !term || p.name.toLowerCase().includes(term) || p.code.toLowerCase().includes(term));
  }, [query, products]);

  const lineTotal = (line) => line.qty * (line.priceKind === "card" ? line.product.card : line.product.cash);
  const total = cart.reduce((sum, line) => sum + lineTotal(line), 0);

  const add = (product) =>
    setCart((prev) =>
      prev.some((l) => l.product.id === product.id)
        ? prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { product, qty: 1, priceKind: method === "Tarjeta" ? "card" : "cash" }],
    );
  const setQty = (id, qty) => setCart((prev) => prev.map((l) => (l.product.id === id ? { ...l, qty: Math.max(1, qty) } : l)));
  const remove = (id) => setCart((prev) => prev.filter((l) => l.product.id !== id));
  const choose = (next) => {
    setMethod(next);
    setCart((prev) => prev.map((l) => ({ ...l, priceKind: next === "Tarjeta" ? "card" : "cash" })));
  };

  if (confirmed) {
    return (
      <Card className="mx-auto mt-10 max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-emerald-500" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold text-slate-900">Venta {confirmed.code} confirmada</h2>
        <p className="mt-1 text-sm text-slate-500">Stock descontado y movimientos registrados en la misma operación.</p>
        <p className="mt-1 text-xs text-amber-800">Mirá el Panel y el Inventario: ya se actualizaron.</p>
        <dl className="mx-auto mt-6 max-w-xs space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Cliente</dt>
            <dd>{confirmed.customer}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Cobro</dt>
            <dd>{confirmed.method}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Total</dt>
            <dd className="font-semibold">{formatMoney(confirmed.total)}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setConfirmed(null);
            setCart([]);
          }}
          className={cn(buttonClasses.primary, "mt-8")}
        >
          <ShoppingCart className="size-4" aria-hidden /> Nueva venta
        </button>
      </Card>
    );
  }

  return (
    <>
      <PageHeader title="Nueva venta" description="Buscá el artículo, sumalo al carrito y confirmá. El stock se descuenta en la misma operación." />
      <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] gap-5">
        <Card className="flex flex-col">
          <div className="border-b border-slate-100 p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nombre o código"
                className={cn(inputClasses, "pl-9")}
                aria-label="Buscar artículo"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">Probá: “scorpion”, “P7” o “BAT”</p>
          </div>
          <ul className="max-h-[470px] divide-y divide-slate-100 overflow-y-auto">
            {results.map((product) => {
              const state = stockState(product);
              return (
                <li key={product.id}>
                  <button type="button" onClick={() => add(product)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-amber-50/60">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{product.name}</p>
                      <p className="font-mono text-xs text-slate-500">
                        {product.code} · {product.category === "Servicios" ? "servicio" : `${product.stock} u.`}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-slate-900 tabular-nums">{formatMoney(product.cash)}</p>
                      {state.tone !== "green" && state.tone !== "slate" && <Badge tone={state.tone}>{state.label}</Badge>}
                    </div>
                  </button>
                </li>
              );
            })}
            {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-slate-500">Sin resultados</li>}
          </ul>
        </Card>

        <div className="flex flex-col gap-5">
        <Card className="flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-800">Carrito</h2>
            <span className="text-xs text-slate-500">{cart.length} artículos</span>
          </div>
          {cart.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-slate-500">Elegí un artículo de la izquierda para empezar.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cart.map((line) => (
                <li key={line.product.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{line.product.name}</p>
                    <p className="text-xs text-slate-500">
                      {formatMoney(line.priceKind === "card" ? line.product.card : line.product.cash)} c/u ·{" "}
                      {line.priceKind === "card" ? "precio tarjeta" : "precio contado"}
                    </p>
                  </div>
                  <div className="flex items-center rounded-lg border border-slate-200">
                    <button type="button" className="p-1.5 text-slate-500 hover:text-slate-900" onClick={() => setQty(line.product.id, line.qty - 1)} aria-label="Restar">
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold tabular-nums">{line.qty}</span>
                    <button type="button" className="p-1.5 text-slate-500 hover:text-slate-900" onClick={() => setQty(line.product.id, line.qty + 1)} aria-label="Sumar">
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <p className="w-24 shrink-0 text-right text-sm font-semibold tabular-nums">{formatMoney(lineTotal(line))}</p>
                  <button type="button" onClick={() => remove(line.product.id)} className="rounded p-1 text-slate-400 hover:text-red-600" aria-label="Quitar">
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="grid grid-cols-2 gap-6 p-5">
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-500 uppercase" htmlFor="demo-customer">
              Cliente
            </label>
            <select id="demo-customer" value={customer} onChange={(event) => setCustomer(event.target.value)} className={cn(inputClasses, "mt-2")}>
              {CUSTOMERS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>

            <p className="mt-4 text-xs font-semibold tracking-wide text-slate-500 uppercase">Medio de pago</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {PAYMENT_METHODS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  className={cn(
                    "rounded-lg px-2 py-2 text-xs font-medium ring-1 transition-colors",
                    method === option ? "bg-amber-500 text-slate-950 ring-amber-500" : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Subtotal</dt>
                <dd className="tabular-nums">{formatMoney(total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Descuento</dt>
                <dd className="tabular-nums">{formatMoney(0)}</dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-base">
                <dt className="font-semibold text-slate-800">Total</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">{formatMoney(total)}</dd>
              </div>
            </dl>
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() => {
                const sale = { customer, method, total, code: saleNumber };
                onConfirm(sale, cart);
                setConfirmed(sale);
              }}
              className={cn(buttonClasses.primary, "mt-auto w-full py-2.5")}
            >
              <CheckCircle2 className="size-4" aria-hidden /> Confirmar venta
            </button>
          </div>
        </Card>
        </div>
      </div>
    </>
  );
}

/* -------------------------------- Inventario ------------------------------ */

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "low", label: "Stock bajo" },
  { id: "out", label: "Sin stock" },
];

function InventoryScreen({ products }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const goods = products.filter((p) => p.category !== "Servicios");

  const rows = goods.filter((p) => {
    const term = query.trim().toLowerCase();
    if (term && !p.name.toLowerCase().includes(term) && !p.code.toLowerCase().includes(term)) return false;
    if (filter === "low") return p.stock > 0 && p.stock <= p.min;
    if (filter === "out") return p.stock <= 0;
    return true;
  });

  return (
    <>
      <PageHeader title="Inventario" description="Stock disponible, mínimos y precios de cada artículo." />
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Productos" value={String(goods.length)} hint="Activos a la venta" icon={Package} />
        <StatCard label="Unidades en depósito" value={String(goods.reduce((s, p) => s + p.stock, 0))} hint="Suma de todo el depósito" icon={Boxes} tone="blue" />
        <StatCard label="Stock bajo" value={String(goods.filter((p) => p.stock > 0 && p.stock <= p.min).length)} hint="En o debajo del mínimo" icon={AlertTriangle} tone="amber" />
        <StatCard label="Sin stock" value={String(goods.filter((p) => p.stock <= 0).length)} hint="Se puede vender con aviso" icon={AlertTriangle} tone="red" />
      </div>

      <Card className="mt-6">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <div className="relative w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre o código" className={cn(inputClasses, "pl-9")} aria-label="Buscar en inventario" />
          </div>
          <div className="flex gap-1.5">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition-colors",
                  filter === item.id ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50/60">
            <tr>
              <Th>Código</Th>
              <Th>Artículo</Th>
              <Th>Categoría</Th>
              <Th className="text-right">Contado</Th>
              <Th className="text-right">Tarjeta</Th>
              <Th className="text-right">Disponible</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((product) => {
              const state = stockState(product);
              return (
                <tr key={product.id} className="hover:bg-slate-50">
                  <Td className="font-mono text-xs text-slate-500">{product.code}</Td>
                  <Td className="font-medium text-slate-900">{product.name}</Td>
                  <Td>{product.category}</Td>
                  <Td className="text-right tabular-nums">{formatMoney(product.cash)}</Td>
                  <Td className="text-right tabular-nums">{formatMoney(product.card)}</Td>
                  <Td className="text-right font-semibold tabular-nums">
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
                <Td className="py-10 text-center text-slate-500" colSpan={7}>
                  Nada para mostrar con ese filtro.
                </Td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function NeumaconDemo() {
  const [screen, setScreen] = useState("panel");
  // Estado compartido: una venta confirmada descuenta stock y aparece en el Panel.
  const [products, setProducts] = useState(PRODUCTS);
  const [sales, setSales] = useState(RECENT_SALES);
  const [movements, setMovements] = useState(MOVEMENTS);
  const nextNumber = 1249 + sales.length - RECENT_SALES.length;
  const saleNumber = `V-00${nextNumber}`;

  const confirmSale = (sale, cart) => {
    const now = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
    setProducts((prev) =>
      prev.map((product) => {
        const line = cart.find((item) => item.product.id === product.id);
        return line && product.category !== "Servicios" ? { ...product, stock: product.stock - line.qty } : product;
      }),
    );
    setSales((prev) => [{ code: sale.code, time: `Hoy, ${now}`, customer: sale.customer, methods: sale.method, total: sale.total }, ...prev]);
    setMovements((prev) => [
      ...cart
        .filter((line) => line.product.category !== "Servicios")
        .map((line) => ({ product: line.product.name, time: `Hoy, ${now}`, reason: "Venta", tone: "slate", qty: -line.qty })),
      ...prev,
    ]);
  };

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden bg-slate-50 text-left font-sans text-slate-900 antialiased">
      <Sidebar screen={screen} onNavigate={setScreen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-8 py-7">
          {screen === "panel" && <PanelScreen onNavigate={setScreen} products={products} sales={sales} movements={movements} />}
          {screen === "venta" && <SaleScreen products={products} saleNumber={saleNumber} onConfirm={confirmSale} />}
          {screen === "inventario" && <InventoryScreen products={products} />}
        </main>
      </div>
    </div>
  );
}

export default NeumaconDemo;
