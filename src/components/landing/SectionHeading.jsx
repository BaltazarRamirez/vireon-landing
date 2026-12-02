import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import SplitWords from "./SplitWords";

function SectionHeading({ eyebrow, title, description, align = "left", className = "" }) {
  const rootRef = useRef(null);

  // Aparición simple (fundido corto), sin animar palabra por palabra.
  useReveal(rootRef);

  const centered = align === "center";

  return (
    <div
      ref={rootRef}
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow ? (
        <p className="reveal sh-eyebrow eyebrow">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="reveal sh-title mt-5 text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.6rem]">
        <SplitWords parts={title} />
      </h2>
      {description ? (
        <p
          className={`reveal sh-desc mt-6 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8 ${
            centered ? "mx-auto max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
