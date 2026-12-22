import "./estilo.css";
import { createRoot } from "react-dom/client";
import { radio } from "./mock";
import { Painel } from "./Painel";

for (const [nome, cor] of Object.entries(radio.cores)) {
  document.documentElement.style.setProperty(`--${nome}`, cor);
}

createRoot(document.getElementById("raiz")!).render(<Painel />);
