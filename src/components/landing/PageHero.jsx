import SiteLogo from "../SiteLogo";

// Encabezado de las páginas internas con el mismo estilo de la portada:
// fondo que vira a azul noche y el planeta asomando desde abajo (clases .hp-*
// y .ph-root en index.css). Texto centrado, sin animaciones de entrada.
function PageHero({ eyebrow, title, muted, lede, children }) {
  return (
    <section className="ph-root relative flex min-h-[88svh] flex-col overflow-hidden pb-16 sm:min-h-[96svh]">
      <div className="hp-planet" aria-hidden="true">
        <div className="hp-swirl" />
        <div className="hp-rim" />
      </div>
      <div className="hp-fade" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10">
        <SiteLogo />
      </div>

      <div className="relative z-10 mx-auto mt-[6vh] max-w-4xl px-5 text-center sm:mt-[7vh]">
        <p className="text-[15px] font-medium text-blue-400 sm:text-lg">{eyebrow}</p>
        <h1 className="mt-5 text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.05em] text-white sm:text-6xl lg:text-[4rem]">
          {title}
          {muted && <span className="block text-zinc-400">{muted}</span>}
        </h1>
        {lede && <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export default PageHero;
