import FinalCta from "../components/landing/FinalCta";
import PageHero from "../components/landing/PageHero";
import Process from "../components/landing/Process";
import SystemReveal from "../components/landing/SystemReveal";
import SiteFooter from "../components/SiteFooter";
import { usePageScrollRefresh } from "../hooks/usePageScrollRefresh";

// /como-trabajamos: el proceso completo y el recorrido del sistema, que antes
// alargaban la principal.
function HowWeWorkPage({ onSectionNav }) {
  usePageScrollRefresh();

  return (
    <>
      <PageHero
        eyebrow="Cómo trabajamos"
        title="Primero entendemos tu negocio."
        muted={<>Después construimos el sistema<span className="text-blue-500">.</span></>}
        lede="Por etapas cortas, con avances que podés probar. Entre 1 y 5 meses según el alcance, y con soporte después de la entrega."
      />
      <Process />
      <SystemReveal />
      <FinalCta />
      <SiteFooter onSectionNav={onSectionNav} />
    </>
  );
}

export default HowWeWorkPage;
