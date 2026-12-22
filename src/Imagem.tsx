import { useState } from "react";

const iniciais = (nome: string) =>
  nome
    .split(/\s+/)
    .slice(0, 2)
    .map((palavra) => palavra[0])
    .join("")
    .toUpperCase();

/** Imagem da internet que, se faltar ou falhar, vira as iniciais do nome. */
export function Imagem({ src, nome, className }: { src?: string; nome: string; className: string }) {
  const [falhou, setFalhou] = useState<string>();
  if (src && src !== falhou) {
    return (
      <img src={src} alt="" onError={() => setFalhou(src)} className={`${className} shrink-0 object-cover`} />
    );
  }
  return (
    <span aria-hidden="true" className={`${className} grid shrink-0 place-items-center bg-destaque font-titulo font-bold`}>
      {iniciais(nome)}
    </span>
  );
}
