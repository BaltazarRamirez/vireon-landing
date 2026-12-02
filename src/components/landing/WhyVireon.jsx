import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import OrbitMark from "./OrbitMark";

// "Por qué VIREON": comparativa contra las alternativas reales del cliente.
// Se compara contra categorías (planillas, software enlatado), nunca contra
// empresas con nombre. Cada afirmación de VIREON sale de lo que ya dice la web
// (Proceso, Equipo): no sumar promesas que no se cumplan.
const COLUMNS = ["Planillas y WhatsApp", "Software enlatado", "VIREON"];

const ROWS = [
  { label: "Se adapta a cómo trabaja tu negocio", values: ["no", "Vos te adaptás al sistema", "yes"] },
  { label: "Ventas, stock, turnos y caja en un solo lugar", values: ["no", "yes", "yes"] },
  { label: "Alguien va al local a entender el proceso", values: ["no", "no", "yes"] },
  { label: "Crece con sucursales, roles y reportes nuevos", values: ["no", "Según el plan", "yes"] },
  { label: "Avances visibles por etapas", values: ["—", "—", "yes"] },
  { label: "Acompañamiento después de la entrega", values: ["no", "Mesa de ayuda general", "yes"] },
];

const VIREON = COLUMNS.length - 1;

function Cell({ value, highlight }) {
  if (value === "yes") {
    return (
      <span
        className={`grid h-6 w-6 place-items-center rounded-full text-[13px] ${
          highlight ? "bg-blue-500 text-white" : "bg-white/10 text-zinc-300"
        }`}
      >
        <span aria-hidden="true">✓</span>
        <span className="sr-only">Sí</span>
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="text-lg text-zinc-700">
        <span aria-hidden="true">✕</span>
        <span className="sr-only">No</span>
      </span>
    );
  }
  if (value === "—") {
    return (
      <span className="text-zinc-700">
        <span aria-hidden="true">—</span>
        <span className="sr-only">No aplica</span>
      </span>
    );
  }
  return <span className="text-[13px] leading-5 text-zinc-500">{value}</span>;
}

function WhyVireon() {
  const rootRef = useRef(null);

  useReveal(rootRef);

  return (
    <section ref={rootRef} className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
      <OrbitMark className="absolute top-20 right-5 hidden w-40 sm:right-8 md:block lg:top-24 lg:w-52" />
      <p className="reveal wv-head eyebrow">
        Por qué Vireon
      </p>
      <h2 className="reveal wv-head mt-6 max-w-3xl text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
        Hay tres formas de ordenar tu negocio.
        <span className="text-zinc-500"> Solo una se adapta a vos</span><span className="text-blue-500">.</span>
      </h2>

      <div className="wv-table mt-14 sm:mt-16">
        {/* Desktop / tablet: tabla */}
        <table className="hidden w-full border-collapse text-left md:table">
          <thead>
            <tr>
              <th className="w-[38%]">
                <span className="sr-only">Característica</span>
              </th>
              {COLUMNS.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-6 pb-5 text-[14px] font-medium ${
                    index === VIREON ? "rounded-t-2xl bg-blue-500/[0.08] pt-5 text-white" : "text-zinc-500"
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, rowIndex) => (
              <tr key={row.label} className="reveal wv-row border-t border-white/[0.07]">
                <th scope="row" className="py-5 pr-6 text-[15px] font-normal text-zinc-300">
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={COLUMNS[index]}
                    className={`px-6 py-5 ${
                      index === VIREON
                        ? `bg-blue-500/[0.08] ${rowIndex === ROWS.length - 1 ? "rounded-b-2xl" : ""}`
                        : ""
                    }`}
                  >
                    <Cell value={value} highlight={index === VIREON} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile: una tarjeta por fila, con las tres opciones abajo */}
        <ul className="space-y-3 md:hidden">
          {ROWS.map((row) => (
            <li key={row.label} className="reveal wv-row rounded-2xl border border-white/[0.07] p-5">
              <p className="text-[15px] leading-6 text-zinc-200">{row.label}</p>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {row.values.map((value, index) => (
                  <div
                    key={COLUMNS[index]}
                    className={`flex flex-col gap-2 rounded-xl p-2.5 ${index === VIREON ? "bg-blue-500/[0.1]" : ""}`}
                  >
                    <dt className={`text-[11px] leading-4 ${index === VIREON ? "text-white" : "text-zinc-600"}`}>
                      {COLUMNS[index]}
                    </dt>
                    <dd>
                      <Cell value={value} highlight={index === VIREON} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyVireon;
