import { Fragment } from "react";

/**
 * Splits text into masked words (`.sw > .sw-i`) for GSAP reveals.
 * `parts` accepts strings or `{ text, className, br }` segments.
 * El signo final del título (. ? !) va en azul: es la firma visual de los títulos.
 */
function SplitWords({ parts }) {
  const segments = (Array.isArray(parts) ? parts : [parts]).map((part) =>
    typeof part === "string" ? { text: part } : part,
  );

  return segments.map((segment, segIndex) => {
    const words = segment.text.split(" ").filter(Boolean);
    return (
      <Fragment key={segIndex}>
        {segment.br ? <br className={segment.brClassName} /> : null}
        {words.map((word, index) => {
          const isLast = segIndex === segments.length - 1 && index === words.length - 1;
          const match = isLast ? word.match(/^(.*?)([.?!]+)$/) : null;
          return (
            <Fragment key={`${segIndex}-${index}`}>
              <span className="sw">
                <span className={`sw-i ${segment.className ?? ""}`}>{match ? match[1] : word}</span>
                {match ? <span className="text-blue-500">{match[2]}</span> : null}
              </span>
              {index < words.length - 1 || segIndex < segments.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </Fragment>
    );
  });
}

export default SplitWords;
