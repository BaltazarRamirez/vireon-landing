const markClass =
  "max-h-[3.75rem] max-w-[11rem] object-contain opacity-75 grayscale brightness-110 transition duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100 sm:max-h-[4.5rem] sm:max-w-[13rem]";

// Logo de cliente con el tratamiento de la marca (gris, se colorea al pasar el mouse).
// Lo usan LogoStrip y la cinta de la portada.
function ClientLogo({ client, decorative = false }) {
  // Cliente + marca que distribuye (ej. Neumacon con Pirelli): el logo de la
  // marca va chico, pegado abajo a la derecha del logo del cliente.
  if (client.partner) {
    return (
      <span className="flex flex-col items-end gap-1 opacity-75 grayscale brightness-110 transition duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100">
        <img
          src={client.logo}
          alt={decorative ? "" : client.name}
          loading="lazy"
          decoding="async"
          className="h-auto w-[8.5rem] object-contain sm:w-[9.5rem]"
        />
        <img
          src={client.partner.logo}
          alt={decorative ? "" : client.partner.label}
          title={client.partner.label}
          loading="lazy"
          decoding="async"
          className="h-3 w-auto sm:h-3.5"
        />
      </span>
    );
  }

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
        <span className="text-base font-medium tracking-[0.01em] whitespace-nowrap text-zinc-100 sm:text-lg">
          {client.name}
        </span>
      </span>
    );
  }

  return (
    <img
      src={client.logo}
      alt={decorative ? "" : client.name}
      loading="lazy"
      decoding="async"
      style={{ transform: `scale(${client.scale ?? 1})` }}
      className={markClass}
    />
  );
}

export default ClientLogo;
