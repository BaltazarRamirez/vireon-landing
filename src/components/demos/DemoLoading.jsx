// Indicador de carga del tamaño de la ventana de la demo, mientras se descarga.
function DemoLoading({ client, className = "aspect-[16/10]" }) {
  return (
    <div role="status" className={`grid w-full place-items-center bg-[#0c0c0d] ${className}`}>
      <div className="flex flex-col items-center gap-4">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-blue-500" aria-hidden="true" />
        <span className="text-[13px] text-zinc-500">Cargando la demo{client ? ` de ${client}` : ""}…</span>
      </div>
    </div>
  );
}

export default DemoLoading;
