import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/vireon-logo.svg";
import { navItems } from "../data/nav";
import { useActiveNav } from "../hooks/useActiveSection";
import { useRichMotion } from "../hooks/useRichMotion";
import { easeOutExpo } from "../lib/motion";
import { Magnetic } from "./Magnetic";
import PromoTopBar from "./PromoTopBar";
import { WHATSAPP_URL } from "./WhatsAppFloat";

const whatsappIcon = (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4 text-[#25D366]"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const pillSpring = { type: "spring", stiffness: 420, damping: 34, mass: 0.7 };

function itemKey(item) {
  return item.type === "route" ? item.to : item.id;
}

function SiteHeader({ onSectionNav }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isItemActive, markSection } = useActiveNav();
  const reduceMotion = useReducedMotion();
  const rich = useRichMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [compact, setCompact] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const closeMenu = () => setMenuOpen(false);

  // Cerrar el menú al cambiar de ruta: se ajusta el estado durante el render
  // (patrón recomendado por React) en lugar de un effect que re-renderiza.
  const [menuPath, setMenuPath] = useState(location.pathname);
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname);
    setMenuOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (value) => {
    setCompact(value > 28);
  });

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) {
      return undefined;
    }

    const syncHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${Math.round(header.getBoundingClientRect().height)}px`,
      );
    };

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, [compact, menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    window.dispatchEvent(new Event("lenis:stop"));
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
      window.dispatchEvent(new Event("lenis:start"));
    };
  }, [menuOpen]);


  const handleSectionClick = (event, id) => {
    event.preventDefault();
    closeMenu();
    markSection(id);

    if (location.pathname === "/" && location.hash === `#${id}`) {
      onSectionNav?.(id);
      return;
    }

    navigate({ pathname: "/", hash: id });
  };

  const navLinkClass =
    "relative isolate block rounded-full px-3.5 py-1.5 text-sm text-slate-300 transition-colors duration-300 hover:text-white data-[active=true]:text-white";

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[border-color,background-color,box-shadow] duration-500 ${
        compact
          ? "border-white/12 bg-black/90 shadow-[0_12px_40px_rgba(0,0,0,0.45)] lg:bg-black/72 lg:backdrop-blur-2xl"
          : "border-white/10 bg-black/95 lg:bg-black/50 lg:backdrop-blur-xl"
      }`}
      initial={reduceMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
    >
      <PromoTopBar />
      <nav
        className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] ${
          compact ? "py-2.5" : "py-4"
        }`}
      >
        <Magnetic enabled={rich} strength={0.16} className="justify-self-start">
          <Link
            to="/"
            className="group relative flex items-center"
            aria-label="Ir al inicio"
            onClick={closeMenu}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-10 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/0 blur-2xl transition duration-500 group-hover:bg-white/12"
            />
            <img
              src={logo}
              alt="Vireon"
              className="relative z-10 h-5 w-auto transition duration-300 group-hover:scale-[1.06] sm:h-6 lg:h-7"
            />
          </Link>
        </Magnetic>

        <div
          className={`relative hidden items-center justify-self-center rounded-full border border-white/10 bg-white/[0.035] px-1.5 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex ${
            compact ? "py-1" : "py-1.5"
          }`}
          onMouseLeave={() => setHovered(null)}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent"
          />
          {navItems.map((item) => {
            const active = isItemActive(item);
            const key = itemKey(item);
            const content = (
              <>
                {active ? (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "nav-active-pill"}
                    className="absolute inset-0 rounded-full border border-white/12 bg-white/8 shadow-[0_0_18px_rgba(255,255,255,0.08)]"
                    transition={reduceMotion ? { duration: 0 } : pillSpring}
                  />
                ) : null}
                {rich && hovered === key && !active ? (
                  <motion.span
                    layoutId="nav-hover-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.06]"
                    transition={pillSpring}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </>
            );

            if (item.type === "route") {
              return (
                <Magnetic key={key} enabled={rich} strength={0.34}>
                  <Link
                    to={item.to}
                    data-active={active}
                    className={navLinkClass}
                    onClick={closeMenu}
                    onMouseEnter={() => setHovered(key)}
                  >
                    {content}
                  </Link>
                </Magnetic>
              );
            }

            return (
              <Magnetic key={key} enabled={rich} strength={0.34}>
                <a
                  href={`/#${item.id}`}
                  data-active={active}
                  className={navLinkClass}
                  onClick={(event) => handleSectionClick(event, item.id)}
                  onMouseEnter={() => setHovered(key)}
                >
                  {content}
                </a>
              </Magnetic>
            );
          })}
        </div>

        <div className="flex items-center justify-self-end">
          <Magnetic enabled={rich} strength={0.2}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition duration-300 hover:border-white/25 hover:text-white lg:inline-flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full"
              />
              {whatsappIcon}
              Escribinos
            </a>
          </Magnetic>

          <motion.button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/25 lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            key="mobile-nav"
            className="overflow-hidden border-t border-white/10 bg-black/96 lg:hidden"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: easeOutExpo }}
          >
            <motion.div
              className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.055, delayChildren: 0.04 },
                },
              }}
            >
              {navItems.map((item) => {
                const active = isItemActive(item);
                const className =
                  "block w-full rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white data-[active=true]:bg-white/8 data-[active=true]:text-white";
                const variants = reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 10 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.4, ease: easeOutExpo },
                      },
                    };

                if (item.type === "route") {
                  return (
                    <motion.div key={itemKey(item)} variants={variants}>
                      <Link
                        to={item.to}
                        data-active={active}
                        onClick={closeMenu}
                        className={className}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                }

                return (
                  <motion.div key={itemKey(item)} variants={variants}>
                    <a
                      href={`/#${item.id}`}
                      data-active={active}
                      onClick={(event) => handleSectionClick(event, item.id)}
                      className={className}
                    >
                      {item.label}
                    </a>
                  </motion.div>
                );
              })}
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                variants={
                  reduceMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 10 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.4, ease: easeOutExpo },
                        },
                      }
                }
                className="mt-2 inline-flex w-full max-w-xs items-center justify-center gap-2 self-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:text-white"
              >
                {whatsappIcon}
                Escribinos
              </motion.a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {reduceMotion ? null : (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r from-white/0 via-white/50 to-white/10"
          style={{ scaleX: progress }}
        />
      )}
    </motion.header>
  );
}

export default SiteHeader;
