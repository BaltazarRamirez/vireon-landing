import About from "../components/landing/About";
import FinalCta from "../components/landing/FinalCta";
import PageHero from "../components/landing/PageHero";
import SiteFooter from "../components/SiteFooter";
import { usePageScrollRefresh } from "../hooks/usePageScrollRefresh";

// /nosotros: el equipo de VIREON, fuera del scroll principal.
function AboutPage({ onSectionNav }) {
  usePageScrollRefresh();

  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Una empresa tecnológica"
        muted={<>que entiende de negocios<span className="text-blue-500">.</span></>}
        lede="Somos VIREON, desde Concepción, Tucumán. Desarrollamos software a medida y productos propios para PyMEs."
      />
      <About />
      <FinalCta />
      <SiteFooter onSectionNav={onSectionNav} />
    </>
  );
}

export default AboutPage;
