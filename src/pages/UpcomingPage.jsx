import { useEffect, useRef, useState } from "react";
import FinalCta from "../components/landing/FinalCta";
import PageHero from "../components/landing/PageHero";
import SiteFooter from "../components/SiteFooter";
import { WHATSAPP_NUMBER } from "../components/WhatsAppFloat";
import { upcomingProducts } from "../data/upcoming";
import { usePageScrollRefresh } from "../hooks/usePageScrollRefresh";

const notifyUrl = (name) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola VIREON, quiero que me avisen cuando salga ${name}.`)}`;

// Ilustraciones hechas en código (sin imágenes de banco ni render de IA).
// Se animan al entrar en pantalla: ver las clases .up-* en index.css.

const TAG_COLS = 4;
const TAG_ROWS = 3;
const CYCLE_MS = 6000;

// Contador del lector sincronizado con las ondas: cada columna de etiquetas
// se "lee" cuando la onda la alcanza (mismos tiempos que el CSS).
function useReadCount(on) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    const start = performance.now();
    const timer = setInterval(() => {
      const elapsed = performance.now() - start - 1600;
      // Una columna cuenta como leída mientras su etiqueta está encendida
      // (entre el 6 % y el 78 % de su propio ciclo, como en @keyframes up-hit).
      let cols = 0;
      for (let c = 0; c < TAG_COLS; c += 1) {
        const local = elapsed - c * 350;
        if (local < 0) continue;
        const phase = (local % CYCLE_MS) / CYCLE_MS;
        if (phase >= 0.06 && phase < 0.78) cols += 1;
      }
      setCount(cols * TAG_ROWS);
    }, 100);
    return () => clearInterval(timer);
  }, [on]);
  return count;
}

function RfidVisual({ on }) {
  const count = useReadCount(on);
  const total = TAG_COLS * TAG_ROWS;
  const tags = [];
  for (let c = 0; c < TAG_COLS; c += 1) {
    for (let r = 0; r < TAG_ROWS; r += 1) tags.push({ c, r, i: c * TAG_ROWS + r });
  }

  return (
    <svg viewBox="0 0 560 300" className="h-full w-full" role="img" aria-label="Lector RFID leyendo etiquetas de un depósito">
      <defs>
        <linearGradient id="up-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27272a" />
          <stop offset="1" stopColor="#111113" />
        </linearGradient>
      </defs>

      {/* Ondas de lectura */}
      {[0, 1, 2].map((w) => (
        <path key={w} className="up-wave" style={{ "--w": w }} d="M200 -15 A 165 165 0 0 1 200 285" fill="none" stroke="#3b82f6" strokeWidth="2" transform="translate(0 0)" />
      ))}

      {/* Lector de mano */}
      <g className="up-reader">
        <path d="M58 150 L102 150 L124 262 Q126 274 114 276 L92 278 Q80 279 78 268 Z" fill="url(#up-body)" stroke="rgba(255,255,255,0.14)" />
        <path d="M100 168 Q112 176 108 194" fill="none" stroke="#3f3f46" strokeWidth="6" strokeLinecap="round" />
        <rect x="26" y="78" width="168" height="80" rx="20" fill="url(#up-body)" stroke="rgba(255,255,255,0.16)" />
        <rect x="186" y="86" width="22" height="64" rx="9" fill="#1e3a8a" stroke="#3b82f6" strokeOpacity="0.7" />
        <circle cx="172" cy="96" r="4" fill="#3b82f6" />
        <g className="up-screen">
          <rect x="42" y="92" width="112" height="52" rx="9" fill="#000" stroke="rgba(255,255,255,0.08)" />
          <text x="54" y="112" fill="#71717a" fontSize="10" fontFamily="system-ui, sans-serif">
            Leyendo…
          </text>
          <text x="54" y="134" fill="#fff" fontSize="20" fontWeight="600" fontFamily="system-ui, sans-serif">
            {count}
            <tspan fill="#71717a" fontSize="12" fontWeight="400">{` / ${total}`}</tspan>
          </text>
        </g>
      </g>

      {/* Etiquetas en el depósito */}
      {tags.map(({ c, r, i }) => {
        const x = 292 + c * 66;
        const y = 58 + r * 70;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="up-tag" style={{ "--i": i, transformBox: "fill-box", transformOrigin: "center" }}>
              <rect width="50" height="34" rx="7" fill="#111113" stroke="rgba(255,255,255,0.16)" />
              <rect x="8" y="9" width="14" height="16" rx="3" fill="none" stroke="#52525b" />
              <rect x="27" y="12" width="15" height="3" rx="1.5" fill="#3f3f46" />
              <rect x="27" y="19" width="10" height="3" rx="1.5" fill="#3f3f46" />
            </g>
            <g className="up-tag-hit" style={{ "--c": c }}>
              <rect width="50" height="34" rx="7" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" />
              <path d="M18 17 L23 22 L33 12" fill="none" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function InvoiceVisual() {
  return (
    <div className="relative grid h-full place-items-center">
      <div className="up-paper relative w-64 rounded-2xl border border-white/15 bg-zinc-900/95 p-5 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.55)]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-zinc-300">FACTURA</span>
          <span className="text-[10px] text-zinc-500">Venta #1248</span>
        </div>
        <div className="mt-5 space-y-2.5">
          {[78, 58, 70, 46].map((width, index) => (
            <div key={index} className="up-line flex items-center justify-between gap-3" style={{ "--i": index }}>
              <span className="h-1.5 rounded-full bg-white/15" style={{ width: `${width}%` }} />
              <span className="h-1.5 w-9 rounded-full bg-white/25" />
            </div>
          ))}
        </div>
        <div className="up-total mt-5 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-[11px] text-zinc-500">Total</span>
          <span className="h-2.5 w-20 rounded-full bg-white/80" />
        </div>
        <span className="up-stamp absolute -right-4 -bottom-4 rounded-lg border-2 border-blue-400 bg-black/80 px-3 py-1 text-[12px] font-bold tracking-[0.18em] text-blue-300 uppercase">
          Emitida
        </span>
      </div>
    </div>
  );
}

// Activa la animación cuando la tarjeta entra en pantalla (una sola vez).
function useInView() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || on) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [on]);
  return [ref, on];
}

function ProductCard({ product, reversed }) {
  const [ref, on] = useInView();
  const Visual = VISUALS[product.visual];
  return (
    <article ref={ref} className={`grid overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0b] md:grid-cols-[1.1fr_1fr] ${on ? "up-on" : ""}`}>
      <div className={`relative min-h-[260px] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.2),transparent_70%)] px-6 pt-16 pb-6 md:min-h-[360px] md:p-6 md:border-b-0 ${reversed ? "md:order-2 md:border-l" : "md:border-r"}`}>
        <span className="absolute top-5 left-5 z-10 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-blue-300 uppercase">
          En desarrollo
        </span>
        {Visual && <Visual on={on} />}
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="text-[12px] font-medium tracking-[0.18em] text-zinc-500 uppercase">{product.kind}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">{product.name}</h2>
        <p className="mt-3 max-w-md text-[15px] leading-7 text-zinc-400">{product.tagline}</p>
        <ul className="mt-6 space-y-2.5">
          {product.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-[14px] text-zinc-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <a href={notifyUrl(product.name)} target="_blank" rel="noreferrer" className="btn-ghost group mt-8 self-start">
          Avisame cuando salga
          <span className="ml-2 transition group-hover:translate-x-0.5">&rarr;</span>
        </a>
      </div>
    </article>
  );
}

const VISUALS = { rfid: RfidVisual, factura: InvoiceVisual };

function UpcomingPage({ onSectionNav }) {
  usePageScrollRefresh();

  return (
    <>
      <PageHero
        eyebrow="Próximamente"
        title="Lo próximo de VIREON."
        muted={<>Productos para que tu sistema haga más<span className="text-blue-500">.</span></>}
        lede="Estamos desarrollando herramientas propias que se suman a los sistemas que ya usan nuestros clientes."
      />

      <section className="relative mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <div className="space-y-6">
          {upcomingProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} reversed={index % 2 === 1} />
          ))}
        </div>
      </section>

      <FinalCta />
      <SiteFooter onSectionNav={onSectionNav} />
    </>
  );
}

export default UpcomingPage;
