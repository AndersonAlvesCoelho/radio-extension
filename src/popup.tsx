import "./estilo.css";
import { createRoot } from "react-dom/client";
import { Painel } from "./Painel";
import { radio } from "./radio";

for (const [nome, cor] of Object.entries(radio.cores)) {
  document.documentElement.style.setProperty(`--${nome}`, cor);
}

createRoot(document.getElementById("raiz")!).render(<Painel />);
