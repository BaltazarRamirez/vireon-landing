import { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import About from "../components/landing/About";
import Faq from "../components/landing/Faq";
import FinalCta from "../components/landing/FinalCta";
import LogoStrip from "../components/landing/LogoStrip";
import Process from "../components/landing/Process";
import Services from "../components/landing/Services";
import Showcase from "../components/landing/Showcase";
import SystemReveal from "../components/landing/SystemReveal";
import Voices from "../components/landing/Voices";
import WhyVireon from "../components/landing/WhyVireon";
import CtaBand from "../components/landing/CtaBand";
import ProductShowcase from "../components/landing/ProductShowcase";
import SectionDivider from "../components/landing/SectionDivider";
import ProjectModal from "../components/ProjectModal";
import SiteFooter from "../components/SiteFooter";
import { refreshScrollTriggers } from "../lib/gsap";
import { useMediaQuery } from "../hooks/useMediaQuery";

function LandingPage({ onSectionNav }) {
  const [selectedProject, setSelectedProject] = useState(null);
  // Las demos están pensadas para pantalla grande: en el teléfono no se montan
  // (ni se descargan).
  const showDemos = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    refreshScrollTriggers();

    const onLoad = () => refreshScrollTriggers();
    window.addEventListener("load", onLoad);

    let lastHeight = document.body.scrollHeight;
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const height = document.body.scrollHeight;
        if (Math.abs(height - lastHeight) < 2) return;
        refreshScrollTriggers();
        lastHeight = document.body.scrollHeight;
      }, 200);
    });
    observer.observe(document.body);

    return () => {
      window.removeEventListener("load", onLoad);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Orden: portada + vitrina del sistema, logos, comparativa, casos y
          testimonios, servicios, proceso, equipo, preguntas y cierre. */}
      <HeroSection />
      {showDemos && <ProductShowcase />}
      <LogoStrip />
      <SectionDivider />
      <WhyVireon />
      <Showcase onOpenProject={setSelectedProject} />
      <Voices />
      <CtaBand />
      <Services />
      <SystemReveal />
      <SectionDivider />
      <Process />
      <About />
      <SectionDivider />
      <Faq />
      <FinalCta />

      <SiteFooter onSectionNav={onSectionNav} />

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default LandingPage;
