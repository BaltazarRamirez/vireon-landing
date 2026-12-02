// Detalle decorativo: dos órbitas finas con un punto azul que gira lento.
// Mismo lenguaje que el planeta de la portada. Puramente visual.
function OrbitMark({ className = "" }) {
  return (
    <div className={`pointer-events-none aspect-square ${className}`} aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-white/[0.1]" />
      <div className="absolute inset-[38%] rounded-full bg-blue-500/20 blur-xl" />
      <div className="absolute inset-[42%] rounded-full border border-blue-400/40 bg-[#0a1a46]" />

      <div className="spin-slower absolute inset-0">
        <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_14px_3px_rgba(59,130,246,0.7)]" />
      </div>
      <div className="spin-slow absolute inset-[18%] [animation-direction:reverse]">
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/70" />
      </div>
    </div>
  );
}

export default OrbitMark;
