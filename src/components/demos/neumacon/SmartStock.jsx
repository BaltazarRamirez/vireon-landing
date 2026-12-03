import { AlertTriangle, Ban, Boxes, Clock, PackagePlus, Sparkles, Timer, TrendingDown, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import { formatMoney } from "./data";
import { buttonClasses, cn } from "./styles";
import { Badge, Card, CardHeader, PageHeader, StatCard, Td, Th } from "./ui";

// Stock Inteligente de Neumacon con la misma lógica que el sistema real
// (src/modules/inventory/smart-stock.ts): rotación de 30 días, días de
// cobertura, estado y pedido sugerido para cubrir 21 días. Ventas de ejemplo.

const WINDOW_DAYS = 30;
const TARGET_COVER_DAYS = 21;

// Unidades vendidas en los últimos 30 días y oferta alternativa (ahorro) por artículo.
const VELOCITY = {
  p1: { sold30: 24, saving: 4200 },
  p2: { sold30: 14, saving: 0 },
  p3: { sold30: 6, saving: 5100 },
  p4: { sold30: 10, saving: 0 },
  p5: { sold30: 3, saving: 0 },
  p6: { sold30: 9, saving: 7800 },
  p7: { sold30: 2, saving: 0 },
  p8: { sold30: 0, saving: 0 },
  p9: { sold30: 5, saving: 2600 },
};

const STATUS_LABEL = {
  out: "Sin stock",
  critical: "Se agota esta semana",
  watch: "Reponer pronto",
  healthy: "Cubierto",
  stagnant: "Sin movimiento / sobrestock",
};
const STATUS_TONE = { out: "red", critical: "red", watch: "amber", healthy: "green", stagnant: "violet" };

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "out", label: "Sin stock" },
  { id: "critical", label: "Críticos" },
  { id: "watch", label: "Reponer" },
  { id: "stagnant", label: "Sin movimiento" },
  { id: "healthy", label: "Cubiertos" },
];

function classify(stock, min, sold30, daysLeft) {
  if (stock <= 0) return "out";
  if (sold30 === 0) return stock <= min ? "watch" : "stagnant";
  if (daysLeft !== null && daysLeft > 90) return "stagnant";
  if (daysLeft !== null && daysLeft <= 7) return "critical";
  if (stock <= min || (daysLeft !== null && daysLeft <= TARGET_COVER_DAYS)) return "watch";
  return "healthy";
}

function analyze(product) {
  const { sold30, saving } = VELOCITY[product.id] ?? { sold30: 0, saving: 0 };
  const daily = sold30 / WINDOW_DAYS;
  const daysLeft = daily > 0 ? Math.round((product.stock / daily) * 10) / 10 : null;
  const status = classify(product.stock, product.min, sold30, daysLeft);
  const target = Math.max(product.min * 2, Math.ceil(daily * TARGET_COVER_DAYS));
  const qty = status === "stagnant" ? 0 : Math.max(0, target - product.stock);
  return { product, sold30, daysLeft, status, qty, saving, capital: product.cost * Math.max(0, product.stock) };
}

function daysLabel(row) {
  if (row.product.stock <= 0) return "Agotado";
  if (row.daysLeft === null) return "Sin ventas en 30 días";
  return `${Math.round(row.daysLeft)} días de stock`;
}

function CoverBar({ days }) {
  if (days === null) return <div className="h-2 rounded-full bg-violet-200" />;
  const pct = Math.min(100, (days / 45) * 100);
  const tone = days <= 7 ? "bg-red-500" : days <= 21 ? "bg-amber-500" : days > 90 ? "bg-violet-500" : "bg-emerald-500";
  return (
    <div className="h-2 rounded-full bg-slate-100">
      <div className={cn("h-2 rounded-full", tone)} style={{ width: `${Math.max(6, pct)}%` }} />
    </div>
  );
}

function SmartStockScreen({ products, onOrder }) {
  const [filter, setFilter] = useState("all");
  const [showOrder, setShowOrder] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const rows = useMemo(() => products.filter((p) => p.category !== "Servicios").map(analyze), [products]);
  const visible = filter === "all" ? rows : rows.filter((r) => r.status === filter);
  const critical = rows.filter((r) => r.status === "out" || r.status === "critical");
  const stagnant = rows.filter((r) => r.status === "stagnant");
  const thisWeek = rows.filter((r) => r.status === "out" || (r.daysLeft !== null && r.daysLeft <= 7));
  const nextBreak = rows.filter((r) => r.daysLeft !== null && r.product.stock > 0).sort((a, b) => a.daysLeft - b.daysLeft)[0];

  // Pedido sugerido agrupado por proveedor.
  const orders = Object.values(
    rows
      .filter((r) => r.qty > 0)
      .reduce((acc, r) => {
        const key = r.product.supplier;
        acc[key] ??= { supplier: key, lines: [], total: 0, units: 0 };
        acc[key].lines.push(r);
        acc[key].total += r.qty * r.product.cost;
        acc[key].units += r.qty;
        return acc;
      }, {}),
  ).sort((a, b) => b.total - a.total);
  const toOrder = orders.reduce((sum, o) => sum + o.total, 0);
  const stagnantCapital = stagnant.reduce((sum, r) => sum + r.capital, 0);

  return (
    <>
      <PageHeader
        title="Stock Inteligente"
        description={`Rotación de ${WINDOW_DAYS} días al 02/12/2026. El costo y el proveedor sugerido solo los ve el administrador.`}
        actions={
          <button type="button" onClick={() => setShowOrder((v) => !v)} className={buttonClasses.primary}>
            <PackagePlus className="size-4" aria-hidden /> {showOrder ? "Ocultar pedido sugerido" : "Ver pedido sugerido"}
          </button>
        }
      />

      <section className="overflow-hidden rounded-2xl bg-slate-950 p-7 text-white shadow-sm">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase">
          <Sparkles className="size-3.5" aria-hidden /> Recomendación del día
        </p>
        <div className="mt-3 grid grid-cols-[1.2fr_0.8fr] items-end gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{thisWeek.length === 1 ? "1 artículo se agota esta semana" : `${thisWeek.length} artículos se agotan esta semana`}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">{thisWeek.map((r) => r.product.name.replace("Pirelli ", "")).join(" · ") || "Sin alertas de agotamiento."}</p>
            <p className="mt-4 text-xs text-slate-400">Objetivo de cobertura: {TARGET_COVER_DAYS} días, o el doble del stock mínimo si todavía no hay ventas.</p>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            <li className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <p className="text-xs text-slate-400">Capital en artículos sin movimiento</p>
              <p className="mt-1 text-xl font-semibold">{formatMoney(stagnantCapital)}</p>
            </li>
            <li className="rounded-xl bg-amber-500 p-4 text-slate-950">
              <p className="text-xs font-medium text-slate-800">Pedido sugerido</p>
              <p className="mt-1 text-xl font-semibold">{formatMoney(toOrder)}</p>
              <p className="text-xs">{orders.length} proveedores</p>
            </li>
          </ul>
        </div>
      </section>

      {showOrder && (
        <Card className="mt-6">
          <CardHeader title="Pedido sugerido por proveedor" action={<Badge tone="amber">{formatMoney(toOrder)}</Badge>} />
          <div className="grid grid-cols-3 gap-4 p-5">
            {orders.map((order) => (
              <div key={order.supplier} className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">{order.supplier}</p>
                <p className="text-xs text-slate-500">
                  {order.units} unidades · {formatMoney(order.total)}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs">
                  {order.lines.map((r) => (
                    <li key={r.product.id} className="flex justify-between gap-2">
                      <span className="truncate text-slate-700">{r.product.name}</span>
                      <span className="shrink-0 font-semibold text-slate-900">× {r.qty}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-5 py-3">
            {ordered && <span className="text-xs text-emerald-700">Pedido guardado como borrador en Proveedores y compras.</span>}
            <button
              type="button"
              onClick={() => {
                setOrdered(true);
                onOrder?.();
              }}
              className={buttonClasses.primary}
            >
              Generar pedido
            </button>
          </div>
        </Card>
      )}

      <div className="mt-6 grid grid-cols-4 gap-4">
        <StatCard label="Alertas críticas" value={String(critical.length)} hint="Sin stock o se agotan en ≤ 7 días" icon={AlertTriangle} tone="red" />
        <StatCard label="Sin movimiento" value={String(stagnant.length)} hint="Cero ventas o más de 90 días de cobertura" icon={Ban} tone="violet" />
        <StatCard label="Días al próximo quiebre" value={nextBreak ? `${Math.round(nextBreak.daysLeft)} días` : "—"} hint={nextBreak?.product.name} icon={Timer} tone="amber" />
        <StatCard label="Inversión para reponer" value={formatMoney(toOrder)} hint={`Cobertura objetivo ${TARGET_COVER_DAYS} días`} icon={toOrder > 0 ? Wallet : Boxes} tone="blue" />
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Análisis por artículo"
          action={
            <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
              {FILTERS.map((item) => (
                <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={cn("rounded-md px-2.5 py-1", filter === item.id ? "bg-white font-medium text-slate-900 shadow-sm" : "text-slate-500")}>
                  {item.label}
                </button>
              ))}
            </div>
          }
        />
        <table className="w-full">
          <thead className="bg-slate-50/60">
            <tr>
              <Th>Artículo</Th>
              <Th className="text-right">Rotación 30 d</Th>
              <Th className="text-right">Stock</Th>
              <Th>Cobertura</Th>
              <Th>Estado</Th>
              <Th>Proveedor sugerido</Th>
              <Th className="text-right">Pedir</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((row) => (
              <tr key={row.product.id} className="hover:bg-slate-50">
                <Td>
                  <p className="font-medium text-slate-900">{row.product.name}</p>
                  <p className="text-xs text-slate-500">{row.product.code}</p>
                </Td>
                <Td className="text-right tabular-nums">{row.sold30}</Td>
                <Td className="text-right tabular-nums">
                  {row.product.stock}
                  {row.product.stock <= row.product.min && <p className="text-xs text-amber-700">mín. {row.product.min}</p>}
                </Td>
                <Td className="min-w-[130px]">
                  <CoverBar days={row.product.stock <= 0 ? 0 : row.daysLeft} />
                  <p className="mt-1 text-xs text-slate-500">{daysLabel(row)}</p>
                </Td>
                <Td>
                  <Badge tone={STATUS_TONE[row.status]}>{STATUS_LABEL[row.status]}</Badge>
                </Td>
                <Td className="text-xs">
                  <p className="font-medium text-slate-800">{row.product.supplier}</p>
                  <p className="text-slate-500">
                    {formatMoney(row.product.cost)}
                    {row.saving > 0 ? ` · ahorra ${formatMoney(row.saving)}` : ""}
                  </p>
                </Td>
                <Td className="text-right font-semibold text-slate-900 tabular-nums">{row.qty > 0 ? row.qty : "—"}</Td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">La rotación usa unidades vendidas de los últimos {WINDOW_DAYS} días.</p>
      </Card>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Sin movimiento" action={<Badge tone="violet">{stagnant.length}</Badge>} />
          <ul className="divide-y divide-slate-100">
            {stagnant.map((row) => (
              <li key={row.product.id} className="px-5 py-3">
                <p className="text-sm font-medium text-slate-800">{row.product.name}</p>
                <p className="text-xs text-slate-500">
                  {row.sold30} {row.sold30 === 1 ? "venta" : "ventas"} en 30 días · {row.product.stock} u. en depósito
                </p>
                <p className="mt-1 text-xs font-medium text-violet-700">Capital inmovilizado {formatMoney(row.capital)}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Cómo se calcula" />
          <ul className="space-y-2 px-5 py-4 text-sm text-slate-600">
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden /> Rotación = unidades vendidas / 30 días.
            </li>
            <li className="flex gap-2">
              <Timer className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden /> Días restantes = stock actual ÷ venta diaria.
            </li>
            <li className="flex gap-2">
              <PackagePlus className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden /> Pedido = lo que falta para cubrir {TARGET_COVER_DAYS} días o el doble del mínimo.
            </li>
            <li className="flex gap-2">
              <TrendingDown className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden /> Más de 90 días de cobertura o cero ventas cuenta como sin movimiento.
            </li>
          </ul>
        </Card>
      </div>
    </>
  );
}

export default SmartStockScreen;
