import { useEffect, useRef, useState } from "react";
import { useInView } from "../../hooks/useInView";

// Escena animada de Cámaras inteligentes: local cerrado de noche, se abre la
// puerta del depósito, entra alguien, la cámara lo marca y al celular del
// dueño llega el aviso con el video en vivo. Ciclo de 10 s; tiempos en las
// clases .cs-* de index.css. El celular lee el tiempo de la animación de la
// persona, así nunca se desfasa.

const CYCLE = 10000;
const font = "system-ui, -apple-system, sans-serif";

function phaseAt(t) {
  if (t < 3000) return "lock";
  if (t < 5200) return "alert";
  if (t < 9000) return t < 7000 ? "live" : "sent";
  return "calm";
}

function usePhase(on, clockRef) {
  const [phase, setPhase] = useState("lock");
  useEffect(() => {
    if (!on) return undefined;
    const timer = setInterval(() => {
      const anim = clockRef.current?.getAnimations?.()[0];
      const t = anim && anim.currentTime != null ? Number(anim.currentTime) % CYCLE : 0;
      setPhase(phaseAt(t));
    }, 100);
    return () => clearInterval(timer);
  }, [on, clockRef]);
  return phase;
}

function Camera({ x, y, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""}`}>
      <rect x="-4" y="-26" width="8" height="26" rx="3" fill="#3f3f46" />
      <rect x="0" y="-8" width="64" height="30" rx="9" fill="#27272a" stroke="rgba(255,255,255,0.18)" />
      <circle cx="52" cy="7" r="9" fill="#0a0a0b" stroke="#3b82f6" strokeWidth="2" />
      <circle cx="52" cy="7" r="3" fill="#60a5fa" />
      <circle className="cs-rec" cx="11" cy="0" r="2.6" fill="#ef4444" />
    </g>
  );
}

function Phone({ phase }) {
  const time = phase === "lock" ? "23:41" : "23:42";
  return (
    <g transform="translate(968 40)">
      <rect width="204" height="392" rx="30" fill="#0a0a0b" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      <rect x="76" y="12" width="52" height="7" rx="3.5" fill="#27272a" />

      {(phase === "lock" || phase === "calm" || phase === "alert") && (
        <g>
          <text x="102" y="92" textAnchor="middle" fill="#fff" fontSize="44" fontWeight="300" fontFamily={font}>
            {time}
          </text>
          <text x="102" y="116" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily={font}>
            Local cerrado
          </text>
          {phase !== "alert" && (
            <g transform="translate(34 300)">
              <rect width="136" height="26" rx="13" fill="rgba(34,197,94,0.14)" />
              <text x="68" y="17" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="600" fontFamily={font}>
                {phase === "calm" ? "Sin novedades" : "Cámaras activas · 3"}
              </text>
            </g>
          )}
        </g>
      )}

      {phase === "alert" && (
        <g transform="translate(12 140)">
          <rect width="180" height="74" rx="16" fill="#1c1c20" stroke="rgba(255,255,255,0.14)" />
          <rect x="12" y="14" width="22" height="22" rx="6" fill="#2563eb" />
          <text x="42" y="25" fill="#a1a1aa" fontSize="9.5" fontFamily={font}>
            VIREON · ahora
          </text>
          <text x="12" y="52" fill="#fff" fontSize="12" fontWeight="600" fontFamily={font}>
            Movimiento en el depósito
          </text>
          <text x="12" y="66" fill="#a1a1aa" fontSize="10" fontFamily={font}>
            Cámara 2 · fuera de horario
          </text>
        </g>
      )}

      {(phase === "live" || phase === "sent") && (
        <g>
          <text x="18" y="52" fill="#fff" fontSize="13" fontWeight="600" fontFamily={font}>
            Cámara 2 · Depósito
          </text>
          <text x="18" y="68" fill="#71717a" fontSize="10" fontFamily={font}>
            23:42 · fuera de horario
          </text>
          <rect x="14" y="82" width="176" height="132" rx="12" fill="#0f172a" />
          <rect x="14" y="182" width="176" height="32" fill="#0b1224" />
          <rect x="70" y="150" width="60" height="32" fill="#111827" />
          <g transform="translate(116 126)">
            <circle cx="0" cy="0" r="9" fill="#64748b" />
            <rect x="-11" y="10" width="22" height="38" rx="8" fill="#475569" />
            <rect x="-20" y="-14" width="40" height="66" rx="3" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="5 4" />
          </g>
          <rect x="22" y="90" width="56" height="17" rx="8.5" fill="rgba(239,68,68,0.9)" />
          <text x="50" y="102" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700" fontFamily={font}>
            ● EN VIVO
          </text>
          {phase === "live" ? (
            <g>
              <rect x="14" y="232" width="176" height="34" rx="12" fill="#2563eb" />
              <text x="102" y="253" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600" fontFamily={font}>
                Avisar al encargado
              </text>
              <rect x="14" y="274" width="176" height="34" rx="12" fill="#1c1c20" />
              <text x="102" y="295" textAnchor="middle" fill="#a1a1aa" fontSize="11.5" fontFamily={font}>
                Es de casa, ignorar
              </text>
            </g>
          ) : (
            <g transform="translate(14 232)">
              <rect width="176" height="34" rx="12" fill="rgba(34,197,94,0.16)" />
              <text x="88" y="21" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="600" fontFamily={font}>
                ✓ Aviso enviado al encargado
              </text>
            </g>
          )}
        </g>
      )}
    </g>
  );
}

function CameraScene() {
  const [ref, on] = useInView(0.3);
  const personRef = useRef(null);
  const phase = usePhase(on, personRef);
  const alarm = phase === "alert" || phase === "live" || phase === "sent";

  return (
    <div ref={ref} className={on ? "cs-on" : ""}>
      <svg viewBox="0 0 1200 460" className="h-auto w-full" role="img" aria-label="Local cerrado de noche: entra alguien por el depósito, la cámara lo detecta y llega un aviso con el video en vivo al celular">
        <defs>
          <linearGradient id="cs-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1020" />
            <stop offset="1" stopColor="#0a0a0d" />
          </linearGradient>
          <linearGradient id="cs-cone" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.18" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Local de noche */}
        <rect x="0" y="40" width="940" height="360" rx="18" fill="url(#cs-wall)" stroke="rgba(255,255,255,0.1)" />
        <rect x="0" y="400" width="940" height="40" fill="#08080a" />
        <path d="M0 400 H940" stroke="rgba(255,255,255,0.12)" />

        {/* Ventana con luna y cartel de cerrado */}
        <rect x="150" y="120" width="170" height="120" rx="6" fill="#0d1a33" stroke="rgba(255,255,255,0.12)" />
        <path d="M235 120 V240 M150 180 H320" stroke="rgba(255,255,255,0.08)" />
        <circle cx="290" cy="146" r="11" fill="#e2e8f0" opacity="0.8" />
        <circle cx="295" cy="142" r="10" fill="#0d1a33" />
        <rect x="185" y="210" width="100" height="22" rx="4" fill="#18181b" stroke="rgba(255,255,255,0.18)" />
        <text x="235" y="225" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="700" letterSpacing="2" fontFamily={font}>
          CERRADO
        </text>

        {/* Estantería y mostrador */}
        <g>
          <rect x="40" y="270" width="80" height="130" fill="#141417" stroke="rgba(255,255,255,0.1)" />
          {[300, 340, 380].map((y) => (
            <path key={y} d={`M40 ${y} H120`} stroke="#27272a" strokeWidth="3" />
          ))}
          {[52, 76, 96].map((x, i) => (
            <rect key={x} x={x} y={286 + (i % 2) * 40} width="16" height="14" rx="2" fill="#3f3f46" />
          ))}
          <rect x="400" y="318" width="250" height="82" rx="6" fill="#18181b" stroke="rgba(255,255,255,0.12)" />
          <rect x="560" y="290" width="62" height="28" rx="5" fill="#27272a" stroke="rgba(255,255,255,0.12)" />
          <rect x="568" y="296" width="30" height="12" rx="2" fill="#0b1224" />
        </g>

        {/* Puerta del depósito */}
        <text x="815" y="236" textAnchor="middle" fill="#71717a" fontSize="11" fontWeight="600" letterSpacing="3" fontFamily={font}>
          DEPÓSITO
        </text>
        <rect x="776" y="248" width="78" height="152" fill="#000" stroke="rgba(255,255,255,0.12)" />
        <rect className="cs-door" x="778" y="250" width="74" height="150" fill="#27272a" stroke="rgba(255,255,255,0.14)" />

        {/* Conos de visión de las cámaras */}
        <path d="M110 92 L560 330 L560 400 L60 400 Z" fill="url(#cs-cone)" />
        <path d="M862 104 L460 260 L460 400 L900 400 Z" fill="url(#cs-cone)" opacity={alarm ? 1 : 0.55} />

        {/* Persona que entra por el depósito */}
        <g ref={personRef} className="cs-person">
          <g transform="translate(815 0)">
            <g className="cs-step">
              <circle cx="0" cy="300" r="14" fill="#52525b" />
              <rect x="-16" y="316" width="32" height="56" rx="12" fill="#3f3f46" />
              <rect x="-13" y="368" width="10" height="32" rx="4" fill="#3f3f46" />
              <rect x="3" y="368" width="10" height="32" rx="4" fill="#3f3f46" />
            </g>
            <g className="cs-detect">
              <rect x="-34" y="280" width="68" height="124" rx="4" fill="rgba(59,130,246,0.08)" stroke="#60a5fa" strokeWidth="2" strokeDasharray="8 6" />
              <rect x="-34" y="258" width="112" height="19" rx="5" fill="#2563eb" />
              <text x="-27" y="271" fill="#fff" fontSize="10.5" fontWeight="600" fontFamily={font}>
                Persona · Cámara 2
              </text>
            </g>
          </g>
        </g>

        {/* Cámaras */}
        <Camera x={46} y={92} />
        <Camera x={926} y={104} flip />
        <text x="78" y="140" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily={font}>
          CÁM 1
        </text>
        <text x="894" y="152" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily={font}>
          CÁM 2
        </text>
        <circle className="cs-ping" cx="874" cy="111" r="16" fill="none" stroke="#3b82f6" strokeWidth="2" />

        {/* Celular del dueño */}
        <Phone phase={phase} />
      </svg>
    </div>
  );
}

export default CameraScene;
