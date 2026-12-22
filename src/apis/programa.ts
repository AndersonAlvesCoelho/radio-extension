import { radio } from "../radio";

export interface Programa {
  nome: string;
  locutor: string;
  inicio: string;
  fim: string;
  foto?: string;
}

interface Resposta {
  programa: { nome: string; locutores: string; hora_inicio: string; hora_fim: string; capas?: string[] } | null;
}

/** Programa no ar segundo o site da rádio. */
export async function buscarPrograma(): Promise<Programa | undefined> {
  const resposta = await fetch(radio.apiPrograma, { signal: AbortSignal.timeout(8000) });
  if (!resposta.ok) throw new Error(`Programa: HTTP ${resposta.status}`);
  const { programa } = (await resposta.json()) as Resposta;
  if (!programa) return undefined;
  const [capa] = programa.capas ?? [];
  return {
    nome: programa.nome,
    locutor: programa.locutores,
    inicio: programa.hora_inicio,
    fim: programa.hora_fim,
    foto: capa && new URL(capa, radio.apiPrograma).href,
  };
}
