import { useEffect, useRef, useState } from "react";
import { useInView } from "../../hooks/useInView";

// Escena animada del Escáner RFID: llega el camión marcha atrás al depósito,
// las cajas saltan a los estantes una por una, aparece el lector, las ondas
// recorren los estantes y cada etiqueta queda leída. El panel de la derecha
// cuenta lo que pasa. Ciclo de 10 s; tiempos en las clases .rf-* de index.css.

const CYCLE = 10000;
const COLS = 4;
const ROWS = 3;
const SHELF_Y = [210, 290, 370];
const DOCK = { x: 532, y: 318 };

// Orden de descarga: primero el estante de abajo, después los de arriba.
const BOXES = [];
for (let r = ROWS - 1; r >= 0; r -= 1) {
  for (let c = 0; c < COLS; c += 1) {
    const x = 680 + c * 76;
    const y = SHELF_Y[r] - 44;
    BOXES.push({ i: BOXES.length, c, x, y, dx: DOCK.x - x, dy: DOCK.y - y });
  }
}

function statusAt(t) {
  if (t < 1700) return { title: "Esperando camión", detail: "Remito #0045 · 12 bultos", tone: "idle" };
  if (t < 2200) return { title: "Camión en el muelle", detail: "Abriendo la caja", tone: "idle" };
  if (t < 6000) {
    const n = Math.min(12, Math.max(0, Math.floor((t - 2800) / 240) + 1));
    return { title: "Descargando", detail: `${n} de 12 cajas en el depósito`, tone: "work" };
  }
  if (t < 6800) return { title: "Escaneando", detail: "Acercá el lector a los estantes", tone: "work" };
  if (t < 8000) {
    const cols = Math.min(COLS, Math.max(0, Math.floor((t - 6950) / 280) + 1));
    return { title: "Leyendo etiquetas", detail: `${cols * ROWS} de 12 leídas`, tone: "work" };
  }
  if (t < 9800) return { title: "Stock actualizado", detail: "+12 unidades en el sistema", tone: "done" };
  return { title: "Esperando camión", detail: "Remito #0046", tone: "idle" };
}

// El panel lee el tiempo de la propia animación del camión, así nunca se
// desfasa (por ejemplo si la pestaña quedó en segundo plano y el CSS se pausó).
function useCycleStatus(on, clockRef) {
  const [status, setStatus] = useState(statusAt(0));
  useEffect(() => {
    if (!on) return undefined;
    const timer = setInterval(() => {
      const anim = clockRef.current?.getAnimations?.()[0];
      const t = anim && anim.currentTime != null ? Number(anim.currentTime) % CYCLE : 0;
      setStatus(statusAt(t));
    }, 100);
    return () => clearInterval(timer);
  }, [on, clockRef]);
  return status;
}

const font = "system-ui, -apple-system, sans-serif";

function RfidScene() {
  const [ref, on] = useInView(0.3);
  const truckRef = useRef(null);
  const status = useCycleStatus(on, truckRef);
  const dot = status.tone === "done" ? "#22c55e" : status.tone === "work" ? "#3b82f6" : "#71717a";

  return (
    <div ref={ref} className={on ? "rf-on" : ""}>
      <svg viewBox="0 0 1200 460" className="h-auto w-full" role="img" aria-label="Llega un camión al depósito, se descargan las cajas y el lector RFID lee todas las etiquetas de una vez">
        <defs>
          <linearGradient id="rf-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#141417" />
            <stop offset="1" stopColor="#0b0b0d" />
          </linearGradient>
          <linearGradient id="rf-trailer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2a2f" />
            <stop offset="1" stopColor="#18181b" />
          </linearGradient>
        </defs>

        {/* Calle */}
        <rect x="0" y="400" width="1200" height="60" fill="#09090b" />
        <path d="M0 400 H1200" stroke="rgba(255,255,255,0.12)" />
        <path d="M0 432 H580" stroke="rgba(255,255,255,0.14)" strokeDasharray="26 22" />

        {/* Depósito */}
        <path d="M588 132 L805 58 L1022 132 Z" fill="#18181b" stroke="rgba(255,255,255,0.14)" />
        <text x="805" y="118" textAnchor="middle" fill="#a1a1aa" fontSize="15" fontWeight="600" letterSpacing="5" fontFamily={font}>
          DEPÓSITO
        </text>
        <rect x="600" y="132" width="410" height="268" fill="url(#rf-wall)" stroke="rgba(255,255,255,0.14)" />
        <rect x="600" y="262" width="34" height="138" fill="#000" stroke="rgba(255,255,255,0.1)" />
        {/* Estantes */}
        <path d="M660 150 V400 M990 150 V400" stroke="#3f3f46" strokeWidth="4" />
        {SHELF_Y.map((y) => (
          <rect key={y} x="656" y={y} width="338" height="6" rx="2" fill="#3f3f46" />
        ))}

        {/* Cajas con etiqueta RFID */}
        {BOXES.map((box) => (
          <g key={box.i} transform={`translate(${box.x} ${box.y})`}>
            <g className="rf-box" style={{ "--i": box.i, "--dx": `${box.dx}px`, "--dy": `${box.dy}px` }}>
              <rect width="56" height="44" rx="4" fill="#8b6b47" stroke="#6b5034" />
              <rect x="22" width="12" height="44" fill="#a3825b" opacity="0.7" />
              <rect x="36" y="28" width="15" height="11" rx="2" fill="#f4f4f5" />
              <g className="rf-hit" style={{ "--c": box.c }}>
                <rect x="-3" y="-3" width="62" height="50" rx="6" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" strokeWidth="2" />
                <path d="M20 22 L26 28 L38 16" fill="none" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </g>
        ))}

        {/* Ondas del lector */}
        {[0, 1, 2].map((w) => (
          <path key={w} className="rf-wave" style={{ "--w": w }} d="M692 140 A 460 140 0 0 1 692 400" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        ))}

        {/* Lector RFID de mano */}
        <g transform="translate(610 170)">
          <g className="rf-scanner">
          <path d="M18 44 L40 44 L50 96 Q51 103 44 104 L33 105 Q27 105 26 99 Z" fill="#27272a" stroke="rgba(255,255,255,0.18)" />
          <rect x="0" y="10" width="78" height="38" rx="11" fill="#27272a" stroke="rgba(255,255,255,0.2)" />
          <rect x="72" y="14" width="12" height="30" rx="5" fill="#1e3a8a" stroke="#3b82f6" />
          <rect x="9" y="17" width="40" height="22" rx="5" fill="#000" />
          <circle cx="60" cy="22" r="3" fill="#3b82f6" />
          </g>
        </g>

        {/* Camión (llega marcha atrás al muelle) */}
        <g ref={truckRef} className="rf-truck">
          <rect x="322" y="244" width="238" height="140" rx="6" fill="url(#rf-trailer)" stroke="rgba(255,255,255,0.18)" />
          <rect x="322" y="356" width="238" height="6" fill="#2563eb" />
          <text x="441" y="318" textAnchor="middle" fill="#52525b" fontSize="16" fontWeight="600" letterSpacing="4" fontFamily={font}>
            CARGA
          </text>
          <path d="M248 384 V312 Q248 296 262 292 L316 284 Q322 284 322 290 V384 Z" fill="#3f3f46" stroke="rgba(255,255,255,0.2)" />
          <path d="M258 318 Q258 304 270 302 L306 298 V326 H258 Z" fill="#0c4a6e" opacity="0.8" />
          <rect x="244" y="368" width="12" height="10" rx="2" fill="#fbbf24" />
          {[290, 400, 520].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="392" r="18" fill="#0a0a0b" stroke="#3f3f46" strokeWidth="5" />
              <g className="rf-wheel">
                <circle cx={cx} cy="392" r="7" fill="#52525b" />
                <rect x={cx - 1.5} y="380" width="3" height="24" fill="#71717a" />
              </g>
            </g>
          ))}
        </g>

        {/* Panel del sistema */}
        <g transform="translate(1032 150)">
          <rect width="156" height="190" rx="16" fill="#111113" stroke="rgba(255,255,255,0.16)" />
          <text x="16" y="30" fill="#71717a" fontSize="11" fontWeight="600" letterSpacing="2" fontFamily={font}>
            RECEPCIÓN
          </text>
          <circle cx="20" cy="62" r="5" fill={dot} />
          <text x="32" y="66" fill="#fff" fontSize="14" fontWeight="600" fontFamily={font}>
            {status.title}
          </text>
          <foreignObject x="14" y="80" width="130" height="60">
            <p style={{ margin: 0, color: "#a1a1aa", fontSize: 11, lineHeight: 1.45, fontFamily: font }}>{status.detail}</p>
          </foreignObject>
          <rect x="16" y="150" width="124" height="24" rx="8" fill={status.tone === "done" ? "rgba(34,197,94,0.16)" : "rgba(255,255,255,0.05)"} />
          <text x="78" y="166" textAnchor="middle" fill={status.tone === "done" ? "#86efac" : "#71717a"} fontSize="11" fontWeight="600" fontFamily={font}>
            {status.tone === "done" ? "✓ Stock al día" : "Sistema VIREON"}
          </text>
        </g>
      </svg>
    </div>
  );
}

export default RfidScene;
