import { useRef } from "react";
import { useGsap } from "../../hooks/useGsap";

/**
 * Ejemplo distinto al ticket:
 * Tres versiones del mismo número (chat, Excel, cabeza)
 * colapsan en una sola verdad del sistema.
 */

const PHASES = [
  {
    eyebrow: "Tres versiones",
    title: "El mismo día, tres números distintos.",
    text: "WhatsApp, la planilla y lo que cree el dueño. Nadie está mintiendo: simplemente no miran lo mismo.",
  },
  {
    eyebrow: "Fricción",
    title: "Ahí se pierde el control.",
    text: "Se discute el cierre, se reabre el Excel, se pregunta otra vez por el chat. El dato ya existía.",
  },
  {
    eyebrow: "Una verdad",
    title: "Un solo número. El real.",
    text: "El sistema consolida ventas, canales y sucursales. El día cierra sin armarlo a mano.",
  },
];

const VERSIONS = [
  {
    id: "chat",
    source: "WhatsApp",
    value: "¿cuánto cerramos?",
    note: "Grupo · 21:14",
    left: "16%",
    top: "22%",
    rotate: -6,
  },
  {
    id: "excel",
    source: "Excel",
    value: "$ 1.842.000",
    note: "cierre_marzo_FINAL2.xlsx",
    left: "84%",
    top: "20%",
    rotate: 5,
  },
  {
    id: "head",
    source: "A ojo",
    value: "tipo 2 millones",
    note: "Lo que se recuerda del turno",
    left: "50%",
    top: "78%",
    rotate: -2,
  },
];

function SameNumberReveal() {
  const rootRef = useRef(null);

  useGsap(rootRef, ({ scope, desktop, gsap }) => {
    const pin = scope.querySelector(".sn-pin");
    const fill = scope.querySelector(".sn-progress-fill");
    const phases = gsap.utils.toArray(".sn-phase");
    const chips = gsap.utils.toArray(".sn-chip");
    const cards = gsap.utils.toArray(".sn-card");
    const truth = scope.querySelector(".sn-truth");
    const cracks = scope.querySelector(".sn-cracks");
    const glow = scope.querySelector(".sn-glow");
    const meta = gsap.utils.toArray(".sn-meta");

    gsap.set(phases, { opacity: 0, y: 14 });
    gsap.set(phases[0], { opacity: 1, y: 0 });
    chips[0]?.classList.add("is-active");

    cards.forEach((card) => {
      const rotate = Number(card.dataset.rotate || 0);
      gsap.set(card, {
        opacity: 1,
        scale: 1,
        xPercent: -50,
        yPercent: -50,
        rotate,
        filter: "blur(0px)",
      });
    });
    gsap.set(truth, { opacity: 0, scale: 0.82, y: 30 });
    gsap.set(cracks, { opacity: 0.85 });
    gsap.set(glow, { opacity: 0 });
    gsap.set(meta, { opacity: 0, y: 10 });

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

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * (desktop ? 2.4 : 1.45))}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(fill, { scaleX: self.progress });
          const p = self.progress;
          showPhase(p < 0.32 ? 0 : p < 0.64 ? 1 : 2);
        },
      },
    });

    // Hold the chaos
    tl.to(cards, { y: (i) => (i === 2 ? -6 : i === 0 ? 8 : -4), duration: 0.18 }, 0)
      .to(cracks, { opacity: 1, duration: 0.2 }, 0.1)
      // Cards shake / pull toward center
      .to(
        cards,
        {
          left: "50%",
          top: "45%",
          rotate: 0,
          scale: 0.5,
          opacity: 0,
          filter: "blur(8px)",
          stagger: 0.04,
          duration: 0.35,
        },
        0.34,
      )
      .to(cracks, { opacity: 0, duration: 0.2 }, 0.42)
      // Truth appears
      .to(truth, { opacity: 1, scale: 1, y: 0, duration: 0.35 }, 0.52)
      .to(glow, { opacity: 0.7, duration: 0.28 }, 0.55)
      .to(meta, { opacity: 1, y: 0, stagger: 0.05, duration: 0.25 }, 0.68)
      .to({}, { duration: 0.16 });

    return () => tl.scrollTrigger?.kill();
  });

  return (
    <section ref={rootRef} className="relative bg-black" aria-label="El mismo número">
      <div className="sn-pin relative flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_30%,rgba(255,255,255,0.05),transparent_50%)]" />

        <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl gap-8 px-5 pt-20 pb-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:pt-16 lg:pb-14">
          <div className="relative min-h-[12rem] lg:min-h-[15rem]">
            {PHASES.map((phase, index) => (
              <div
                key={phase.eyebrow}
                className={`sn-phase absolute inset-0 ${index === 0 ? "opacity-100" : "opacity-0"}`}
              >
                <p className="text-[12px] font-medium tracking-[0.22em] text-zinc-500 uppercase">
                  {phase.eyebrow}
                </p>
                <h2 className="mt-4 text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-4xl lg:text-[2.6rem]">
                  {phase.title}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-zinc-400">{phase.text}</p>
              </div>
            ))}

            <ol className="absolute bottom-0 left-0 flex flex-wrap gap-2">
              {PHASES.map((phase) => (
                <li
                  key={phase.eyebrow}
                  className="sn-chip rounded-full border border-white/8 px-3 py-1 text-[11px] tracking-[0.14em] text-zinc-600 uppercase transition"
                >
                  {phase.eyebrow}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative min-h-[48vh] lg:min-h-[62vh]">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#070708]">
              <div className="sn-glow pointer-events-none absolute inset-[18%] rounded-full bg-white/10 blur-3xl" />
              <div className="sn-cracks pointer-events-none absolute inset-0 opacity-80">
                <div className="absolute top-[22%] left-[18%] h-px w-28 -rotate-12 bg-white/10" />
                <div className="absolute top-[30%] right-[16%] h-px w-36 rotate-6 bg-white/10" />
                <div className="absolute bottom-[28%] left-[30%] h-px w-40 rotate-3 bg-white/10" />
              </div>

              {VERSIONS.map((item) => (
                <article
                  key={item.id}
                  data-rotate={item.rotate}
                  className="sn-card absolute z-10 w-[min(70vw,15.5rem)] rounded-2xl border border-white/12 bg-[#121214]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:w-64 sm:p-5"
                  style={{ left: item.left, top: item.top }}
                >
                  <p className="text-[11px] tracking-[0.16em] text-zinc-500 uppercase">{item.source}</p>
                  <p className="mt-3 text-[1.35rem] leading-tight font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-3 text-[12px] text-zinc-500">{item.note}</p>
                </article>
              ))}

              <div className="sn-truth absolute top-1/2 left-1/2 z-20 w-[min(86%,24rem)] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/16 bg-[#0d0d0f] p-6 text-center shadow-[0_40px_100px_rgba(0,0,0,0.55)] sm:p-8">
                <p className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                  Ventas del día
                </p>
                <p className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                  $ 2.336.210
                </p>
                <p className="sn-meta mt-3 text-[13px] text-emerald-300">+12,4% vs ayer</p>
                <div className="sn-meta mt-6 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-5 text-left">
                  <div>
                    <p className="text-[11px] text-zinc-600">Pedidos</p>
                    <p className="mt-1 text-[15px] font-medium text-zinc-200">124</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-600">Ticket</p>
                    <p className="mt-1 text-[15px] font-medium text-zinc-200">$ 47.677</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-600">Canales</p>
                    <p className="mt-1 text-[15px] font-medium text-zinc-200">3 activos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-5 bottom-6 left-5 z-20 sm:right-8 sm:left-8">
          <div className="mx-auto flex max-w-7xl items-center gap-4">
            <p className="text-[11px] tracking-[0.18em] text-zinc-600 uppercase">Scroll</p>
            <div className="h-px flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="sn-progress-fill h-full origin-left scale-x-0 bg-white/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SameNumberReveal;
