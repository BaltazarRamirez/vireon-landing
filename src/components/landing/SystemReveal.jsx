import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";

/**
 * Cómo funciona: la mercadería recorre el negocio, del proveedor a la factura.
 * El ejemplo es Neumacon, distribuidor de neumáticos. Cantidades de muestra.
 */

const STEPS = [
  {
    who: "Proveedor",
    title: "Llega la mercadería.",
    text: "Pirelli manda la lista de precios y el depósito recibe los neumáticos.",
    time: "08:30",
    sees: "Recepción",
    detail: "40 · Scorpion ATR 265/70",
  },
  {
    who: "Stock",
    title: "Entra al depósito.",
    text: "Esa recepción suma unidades y deja el costo de la lista.",
    time: "08:31",
    sees: "Stock actualizado",
    detail: "Costo de la lista Pirelli",
  },
  {
    who: "Cliente",
    title: "Se vende desde ese stock.",
    text: "El vendedor arma el pedido para un cliente con cuenta corriente.",
    time: "11:20",
    sees: "Transportes del Sur",
    detail: "8 neumáticos · mostrador",
  },
  {
    who: "Factura",
    title: "Sale la factura.",
    text: "La venta queda facturada y el saldo entra en la cuenta del cliente.",
    time: "11:22",
    sees: "Factura de la venta",
    detail: "8 neumáticos · cuenta corriente",
  },
];

function SystemReveal() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section
      ref={rootRef}
      className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
      aria-label="Cómo funciona"
    >
      <p className="reveal eyebrow">Cómo funciona</p>
      <h2 className="reveal mt-5 max-w-xl text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-5xl">
        Del proveedor a la factura<span className="text-blue-500">.</span>
      </h2>
      <p className="reveal mt-5 max-w-xl text-[15px] leading-7 text-zinc-400 sm:text-base sm:leading-8">
        La mercadería entra, se vende y se factura. Compra, stock, cliente y
        factura quedan en el mismo lugar.
      </p>

      <p className="reveal mt-10 text-[12px] tracking-[0.16em] text-zinc-500 uppercase">
        Ejemplo · Neumacon
      </p>

      <ol className="mt-4 border-t border-white/10">
        {STEPS.map((step, index) => (
          <li
            key={step.who}
            className="reveal grid gap-4 border-b border-white/10 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)_16rem] sm:items-center sm:gap-8 sm:py-7"
          >
            <span className="text-[13px] text-blue-400/80 tabular-nums">0{index + 1}</span>
            <div className="min-w-0">
              <p className="text-[12px] tracking-[0.16em] text-zinc-500 uppercase">{step.who}</p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-6 text-zinc-400">{step.text}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <p className="text-[12px] text-zinc-600 tabular-nums">{step.time}</p>
              <p className="mt-1 text-[15px] font-medium text-white">{step.sees}</p>
              <p className="mt-0.5 text-[13px] text-zinc-500">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="reveal mt-6 max-w-xl text-[14px] leading-6 text-zinc-500">
        Neumacon distribuye neumáticos. El sistema sigue cada unidad desde que
        entra hasta que se factura.
      </p>
    </section>
  );
}

export default SystemReveal;
