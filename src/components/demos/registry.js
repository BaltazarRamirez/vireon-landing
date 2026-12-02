import { lazy } from "react";

// Demos interactivas en código, por id de proyecto. Se descargan solo cuando
// se muestran (cada una es un chunk aparte). Diseño fijo de 1280×800.
export const demos = {
  neumacon: lazy(() => import("./neumacon/NeumaconDemo")),
  "la-sazon": lazy(() => import("./lasazon/LaSazonDemo")),
  "vida-plena": lazy(() => import("./vidaplena/VidaPlenaDemo")),
  "campos-de-trigo": lazy(() => import("./campos/CamposDemo")),
  "llorens-group": lazy(() => import("./llorens/LlorensDemo")),
};
