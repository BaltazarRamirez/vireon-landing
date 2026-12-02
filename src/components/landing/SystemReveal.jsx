import { useRef } from "react";
import { useGsap } from "../../hooks/useGsap";

/**
 * Tema 4 — completo: un ticket real recorre el local
 * Mostrador → Producción → Caja → Reporte, con log y estados.
 */

const PHASES = [
  {
    eyebrow: "Entra",
    title: "El pedido llega una sola vez.",
    text: "Entra por mostrador o WhatsApp. Queda registrado: qué pidió, quién, a qué hora.",
  },
  {
    eyebrow: "Se mueve",
    title: "El local lo usa sin reescribirlo.",
    text: "Producción prepara, caja cobra. El mismo ticket, distinto momento del día.",
  },
  {
    eyebrow: "Cierra",
    title: "El día lo ve completo.",
    text: "El reporte no se arma a mano: el ticket ya dejó el rastro de punta a punta.",
  },
];

const STATIONS = [
  {
    id: "mostrador",
    step: "01",
    label: "Mostrador",
    role: "Carga el pedido",
    action: "Pedido #318 creado",
    left: "12%",
  },
  {
    id: "produccion",
    step: "02",
    label: "Producción",
    role: "Prepara el pedido",
    action: "En horno · 2 ítems",
    left: "37%",
  },
  {
    id: "caja",
    step: "03",
    label: "Caja",
    role: "Cobra y confirma",
    action: "Cobrado · Mercado Pago",
    left: "62%",
  },
  {
    id: "reporte",
    step: "04",
    label: "Reporte",
    role: "Suma al cierre",
    action: "Incluido en el día",
    left: "87%",
  },
];

const LOG = [
  { t: "08:42", text: "Pedido #318 desde WhatsApp", station: 0 },
  { t: "08:43", text: "Cliente: Laura · Retiro", station: 0 },
  { t: "08:47", text: "Producción tomó el ticket", station: 1 },
  { t: "08:54", text: "2 facturas + medialunas listas", station: 1 },
  { t: "08:58", text: "Cobro $ 11.000 · MP", station: 2 },
  { t: "09:01", text: "Ticket cerrado · venta del día", station: 3 },
];

const TICKET_STATES = [
  { badge: "Nuevo", tone: "text-sky-300 border-sky-400/30 bg-sky-400/10", foot: "Mostrador · 08:42" },
  { badge: "En producción", tone: "text-amber-300 border-amber-400/30 bg-amber-400/10", foot: "Horno · 08:47" },
  { badge: "Cobrado", tone: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10", foot: "Caja · 08:58" },
  { badge: "En reporte", tone: "text-white border-white/20 bg-white/10", foot: "Cierre · 09:01" },
];

function SystemReveal() {
  const rootRef = useRef(null);

  useGsap(rootRef, ({ scope, desktop, gsap }) => {
    const pin = scope.querySelector(".sr-pin");
    const fill = scope.querySelector(".sr-progress-fill");
    const phases = gsap.utils.toArray(".sr-phase");
    const chips = gsap.utils.toArray(".sr-chip");
    const ticket = scope.querySelector(".sr-ticket");
    const stations = gsap.utils.toArray(".sr-station");
    const trackFill = scope.querySelector(".sr-track-fill");
    const stamp = scope.querySelector(".sr-stamp");
    const logItems = gsap.utils.toArray(".sr-log-item");
    const summary = scope.querySelector(".sr-summary");
    const badge = scope.querySelector(".sr-badge");
    const foot = scope.querySelector(".sr-foot");
    const checkItems = gsap.utils.toArray(".sr-check");

    gsap.set(phases, { opacity: 0, y: 14 });
    gsap.set(phases[0], { opacity: 1, y: 0 });
    chips[0]?.classList.add("is-active");

    gsap.set(ticket, { left: STATIONS[0].left, xPercent: -50, rotate: -1.5, opacity: 1 });
    gsap.set(stations, { opacity: 0.4 });
    gsap.set(stations[0], { opacity: 1 });
    gsap.set(trackFill, { scaleX: 0 });
    gsap.set(stamp, { opacity: 0, scale: 0.65, rotate: -14 });
    gsap.set(logItems, { opacity: 0.2, x: -8 });
    gsap.set(logItems[0], { opacity: 1, x: 0 });
    gsap.set(logItems[1], { opacity: 1, x: 0 });
    gsap.set(summary, { opacity: 0, y: 18 });
    gsap.set(checkItems, { opacity: 0.25 });

    const showPhase = (index) => {
      phases.forEach((el, i) => {
        gsap.to(el, {
          opacity: i === index ? 1 : 0,
          y: i === index ? 0 : 12,
          duration: 0.28,
          overwrite: "auto",
        });
      });
      chips.forEach((chip, i) => chip.classList.toggle("is-active", i === index));
    };

    const setTicketState = (index) => {
      const state = TICKET_STATES[index];
      if (badge) {
        badge.textContent = state.badge;
        badge.className = `sr-badge rounded-full border px-2.5 py-1 text-[11px] font-medium ${state.tone}`;
      }
      if (foot) foot.textContent = state.foot;
    };

    const activateStation = (index) => {
      stations.forEach((el, i) => {
        el.classList.toggle("is-active", i === index);
        el.classList.toggle("is-done", i < index);
        gsap.to(el, {
          opacity: i === index ? 1 : i < index ? 0.8 : 0.35,
          duration: 0.2,
          overwrite: "auto",
        });
      });
      setTicketState(index);

      logItems.forEach((el) => {
        const unlock = Number(el.dataset.station) <= index;
        gsap.to(el, {
          opacity: unlock ? 1 : 0.18,
          x: unlock ? 0 : -8,
          duration: 0.2,
          overwrite: "auto",
        });
        el.classList.toggle("is-on", unlock);
      });

      checkItems.forEach((el, i) => {
        const on = i <= index;
        el.classList.toggle("is-on", on);
        gsap.to(el, { opacity: on ? 1 : 0.25, duration: 0.2, overwrite: "auto" });
      });
    };

    setTicketState(0);
    activateStation(0);

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * (desktop ? 2.8 : 1.6))}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(fill, { scaleX: self.progress });
          const p = self.progress;
          showPhase(p < 0.26 ? 0 : p < 0.7 ? 1 : 2);

          if (p < 0.2) activateStation(0);
          else if (p < 0.42) activateStation(1);
          else if (p < 0.68) activateStation(2);
          else activateStation(3);
        },
      },
    });

    tl.to(ticket, { left: STATIONS[1].left, rotate: 1.2, duration: 0.24 }, 0.14)
      .to(trackFill, { scaleX: 0.33, duration: 0.24 }, 0.14)
      .to(ticket, { left: STATIONS[2].left, rotate: -1, duration: 0.24 }, 0.38)
      .to(trackFill, { scaleX: 0.66, duration: 0.24 }, 0.38)
      .to(ticket, { left: STATIONS[3].left, rotate: 0, duration: 0.24 }, 0.62)
      .to(trackFill, { scaleX: 1, duration: 0.24 }, 0.62)
      .to(stamp, { opacity: 1, scale: 1, rotate: -8, duration: 0.16 }, 0.78)
      .to(summary, { opacity: 1, y: 0, duration: 0.2 }, 0.82)
      .to({}, { duration: 0.14 });

    return () => tl.scrollTrigger?.kill();
  });

  return (
    <section ref={rootRef} className="relative bg-black" aria-label="El ticket que viaja">
      <div className="sr-pin relative flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_35%,rgba(255,255,255,0.06),transparent_55%)]" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col px-5 pt-20 pb-10 sm:px-8 lg:pt-16 lg:pb-12">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-10">
            <div>
              <div className="relative min-h-[10.5rem] sm:min-h-[11.5rem]">
                {PHASES.map((phase, index) => (
                  <div
                    key={phase.eyebrow}
                    className={`sr-phase absolute inset-0 ${index === 0 ? "opacity-100" : "opacity-0"}`}
                  >
                    <p className="text-[12px] font-medium tracking-[0.22em] text-zinc-500 uppercase">
                      {phase.eyebrow}
                    </p>
                    <h2 className="mt-3 text-[1.85rem] leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-4xl lg:text-[2.55rem]">
                      {phase.title}
                    </h2>
                    <p className="mt-3 max-w-md text-[14px] leading-7 text-zinc-400 sm:text-[15px]">
                      {phase.text}
                    </p>
                  </div>
                ))}
              </div>

              <ol className="mt-3 flex flex-wrap gap-2">
                {PHASES.map((phase) => (
                  <li
                    key={phase.eyebrow}
                    className="sr-chip rounded-full border border-white/8 px-3 py-1 text-[11px] tracking-[0.14em] text-zinc-600 uppercase transition"
                  >
                    {phase.eyebrow}
                  </li>
                ))}
              </ol>

              {/* Checklist */}
              <ul className="mt-8 hidden space-y-3 sm:block">
                {STATIONS.map((station) => (
                  <li key={station.id} className="sr-check flex items-center gap-3 text-[13px] text-zinc-500">
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-white/15 text-[10px] transition">
                      {station.step}
                    </span>
                    <span className="text-zinc-400">
                      <span className="text-zinc-200">{station.label}</span>
                      <span className="text-zinc-600"> · {station.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Event log */}
            <div className="hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:block">
              <p className="text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">
                Actividad del ticket
              </p>
              <ul className="mt-4 space-y-3">
                {LOG.map((item) => (
                  <li
                    key={`${item.t}-${item.text}`}
                    data-station={item.station}
                    className="sr-log-item flex items-start gap-3 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0"
                  >
                    <span className="w-12 shrink-0 pt-0.5 text-[12px] text-zinc-600 tabular-nums">
                      {item.t}
                    </span>
                    <span className="text-[14px] text-zinc-300">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Journey board */}
          <div className="relative mt-6 min-h-0 flex-1 lg:mt-8">
            <div className="absolute inset-0 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#070708] sm:rounded-[1.75rem]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.04),transparent_45%)]" />

              {/* Stations header */}
              <div className="absolute inset-x-3 top-5 grid grid-cols-4 gap-2 sm:inset-x-6 sm:top-6 sm:gap-3">
                {STATIONS.map((station) => (
                  <div
                    key={station.id}
                    className="sr-station rounded-xl border border-white/[0.07] bg-white/[0.02] px-2 py-3 text-center transition sm:px-3 sm:py-4"
                  >
                    <p className="text-[10px] tracking-[0.14em] text-zinc-600 uppercase tabular-nums sm:text-[11px]">
                      {station.step}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-zinc-200 sm:text-[14px]">
                      {station.label}
                    </p>
                    <p className="mt-1 hidden text-[11px] text-zinc-600 sm:block">{station.role}</p>
                    <span className="mx-auto mt-2 block h-2 w-2 rounded-full bg-white/20 transition sm:mt-3" />
                  </div>
                ))}
              </div>

              {/* Track */}
              <div className="absolute top-[34%] right-[8%] left-[8%] h-px bg-white/10 sm:top-[32%]">
                <div className="sr-track-fill h-px origin-left scale-x-0 bg-gradient-to-r from-white/40 via-white/70 to-emerald-300/80" />
              </div>

              {/* Ticket */}
              <article
                className="sr-ticket absolute top-[40%] w-[min(78vw,19rem)] -translate-x-1/2 rounded-2xl border border-white/14 bg-[#121214] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:top-[38%] sm:w-[21rem] sm:p-5"
                style={{ left: STATIONS[0].left }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] text-zinc-500 uppercase">Pedido</p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-white">#318</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="sr-badge rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-[11px] font-medium text-sky-300">
                      Nuevo
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300">
                      WhatsApp
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div>
                    <p className="text-[13px] text-zinc-200">Laura Gómez</p>
                    <p className="mt-0.5 text-[12px] text-zinc-500">Retiro · Campos de Trigo</p>
                  </div>
                  <p className="text-[16px] font-semibold text-white">$ 11.000</p>
                </div>

                <div className="mt-4 space-y-2 rounded-xl bg-white/[0.03] p-3">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-zinc-400">2× Facturas</span>
                    <span className="text-zinc-200">$ 4.800</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-zinc-400">1× Medialunas x12</span>
                    <span className="text-zinc-200">$ 6.200</span>
                  </div>
                </div>

                <p className="sr-foot mt-4 text-[12px] text-zinc-500">Mostrador · 08:42</p>

                <div className="sr-stamp pointer-events-none absolute -right-1 -bottom-2 rounded-full border-2 border-emerald-400/55 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-emerald-300 uppercase">
                  Cerrado
                </div>
              </article>

              {/* End summary */}
              <div className="sr-summary absolute right-4 bottom-4 left-4 rounded-xl border border-white/10 bg-black/70 p-3 backdrop-blur-md sm:right-6 sm:bottom-5 sm:left-auto sm:w-[22rem] sm:p-4">
                <p className="text-[11px] tracking-[0.16em] text-zinc-500 uppercase">Cierre del día</p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[13px] text-zinc-300">Pedido #318 incluido</p>
                    <p className="mt-1 text-[12px] text-zinc-500">Ventas del día · 124 pedidos</p>
                  </div>
                  <p className="text-lg font-semibold tracking-[-0.03em] text-white">$ 2,3 M</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-5 bottom-5 left-5 z-20 sm:right-8 sm:left-8">
          <div className="mx-auto flex max-w-7xl items-center gap-4">
            <p className="text-[11px] tracking-[0.18em] text-zinc-600 uppercase">Scroll</p>
            <div className="h-px flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="sr-progress-fill h-full origin-left scale-x-0 bg-white/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SystemReveal;
