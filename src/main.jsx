import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PrimerComponente from "./PrimerComponente";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PrimerComponente titulo="Esta seccion es de props" subtitulo={4} />
  </StrictMode>,
);
