// Velo gris de "Vista previa" sobre una demo. Mientras está puesto, la rueda
// del mouse y el dedo scrollean la página y no quedan atrapados dentro del
// sistema; al tocar "Probar la demo" se saca y la demo queda usable.
function DemoPreviewOverlay({ client, onActivate, large = false }) {
  return (
    <button
      type="button"
      onClick={onActivate}
      className="group absolute inset-0 z-20 grid cursor-pointer place-items-center rounded-[inherit] bg-zinc-900/45 backdrop-blur-[2px] backdrop-grayscale-[60%] transition hover:bg-zinc-900/30"
      aria-label={`Probar la demo de ${client}`}
    >
      <span className="flex flex-col items-center gap-3">
        <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-zinc-300 uppercase sm:text-[11px]">
          Vista previa
        </span>
        <span
          className={`inline-flex items-center gap-2 rounded-full bg-white font-semibold text-black shadow-2xl transition group-hover:scale-[1.03] ${
            large ? "px-7 py-3.5 text-[16px]" : "px-5 py-2.5 text-[14px] sm:px-6 sm:py-3 sm:text-[15px]"
          }`}
        >
          Probar la demo
          <span className="text-blue-600">&rarr;</span>
        </span>
      </span>
    </button>
  );
}

export default DemoPreviewOverlay;
