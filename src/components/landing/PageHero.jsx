import SiteLogo from "../SiteLogo";

// Encabezado simple para las páginas internas (sin animaciones de entrada):
// logo, etiqueta azul, título grande y una bajada corta.
function PageHero({ eyebrow, title, muted, lede }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-14">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-beam" />
        <div className="hero-lines opacity-70" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex justify-center">
          <SiteLogo />
        </div>
        <p className="eyebrow mt-10 sm:mt-12">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.055em] text-white sm:text-6xl">
          {title}
          {muted && <span className="text-zinc-500"> {muted}</span>}
          <span className="text-blue-500">.</span>
        </h1>
        {lede && <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">{lede}</p>}
      </div>
    </section>
  );
}

export default PageHero;
