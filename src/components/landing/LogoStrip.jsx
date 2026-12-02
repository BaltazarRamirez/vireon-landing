import { useRef } from "react";
import { clients } from "../../data/clients";
import { useReveal } from "../../hooks/useReveal";
import ClientLogo from "./ClientLogo";

function LogoStrip() {
  const rootRef = useRef(null);

  useReveal(rootRef);

  return (
    <section ref={rootRef} className="relative mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-24 sm:pb-10">
      <p className="reveal ls-item text-center text-[13px] tracking-wide text-zinc-400">
        Empresas que ya operan todos los días con sistemas Vireon
      </p>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 sm:mt-12 sm:gap-x-8 sm:gap-y-10">
        {clients.map((client) => (
          <li
            key={client.id}
            className="reveal ls-item flex h-16 w-[11rem] items-center justify-center sm:h-[4.75rem] sm:w-[12.5rem]"
            aria-label={client.name}
          >
            <ClientLogo client={client} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LogoStrip;
