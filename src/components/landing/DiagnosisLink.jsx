import { DIAGNOSIS_URL } from "../WhatsAppFloat";

// Llamado a la acción liviano en mitad de la página, justo después de la prueba
// (casos y testimonios), sin volver a la banda grande.
function DiagnosisLink() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-28">
      <a
        href={DIAGNOSIS_URL}
        target="_blank"
        rel="noreferrer"
        className="group flex flex-col gap-3 border-y border-white/10 py-7 transition hover:border-blue-500/40 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
          ¿Tu negocio se parece a alguno de estos?
        </span>
        <span className="inline-flex items-center text-[15px] font-medium text-blue-400">
          Pedí un diagnóstico
          <span className="ml-2 transition group-hover:translate-x-1">&rarr;</span>
        </span>
      </a>
    </div>
  );
}

export default DiagnosisLink;
