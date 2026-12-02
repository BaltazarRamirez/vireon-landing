import { useRef } from "react";
import { clients } from "../../data/clients";
import { useGsap } from "../../hooks/useGsap";

const markClass =
  "max-h-[3.75rem] max-w-[11rem] object-contain opacity-75 grayscale brightness-110 transition duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100 sm:max-h-[4.5rem] sm:max-w-[13rem]";

function LogoMark({ client }) {
  if (client.lockup) {
    return (
      <span className="flex items-center gap-3 opacity-75 grayscale brightness-110 transition duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100">
        <img
          src={client.logo}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="h-12 w-12 object-contain sm:h-14 sm:w-14"
        />
        <span className="text-base font-medium tracking-[0.01em] text-zinc-100 sm:text-lg">
          {client.name}
        </span>
      </span>
    );
  }

  return (
    <img
      src={client.logo}
      alt={client.name}
      loading="lazy"
      decoding="async"
      style={{ transform: `scale(${client.scale ?? 1})` }}
      className={markClass}
    />
  );
}

function LogoStrip() {
  const rootRef = useRef(null);

  useGsap(rootRef, ({ gsap }) => {
    gsap.from(".ls-item", {
      opacity: 0,
      y: 16,
      duration: 0.85,
      ease: "expo.out",
      stagger: 0.05,
      scrollTrigger: { trigger: rootRef.current, start: "top 88%", once: true },
    });
  });

  return (
    <section ref={rootRef} className="relative mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-24 sm:pb-10">
      <p className="ls-item text-center text-[13px] tracking-wide text-zinc-400">
        Empresas que ya operan todos los días con sistemas Vireon
      </p>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 sm:mt-12 sm:gap-x-8 sm:gap-y-10">
        {clients.map((client) => (
          <li
            key={client.id}
            className="ls-item flex h-16 w-[11rem] items-center justify-center sm:h-[4.75rem] sm:w-[12.5rem]"
            aria-label={client.name}
          >
            <LogoMark client={client} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LogoStrip;
