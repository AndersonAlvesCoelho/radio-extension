import { useEffect, useState } from "react";
import { buscarEstacao, ESTACAO_RESERVA, type Estacao } from "./apis/estacao";
import { buscarPrograma, type Programa } from "./apis/programa";
import { buscarTocando, type Tocando } from "./apis/tocando";

const A_CADA_PROGRAMA = 60_000;
const A_CADA_TOCANDO = 30_000;

/** Busca agora e de tempos em tempos. Se uma busca falhar, mantém o último dado. */
function useRepetindo<T>(buscar: () => Promise<T | undefined>, intervalo: number, chave = ""): T | undefined {
  const [dado, setDado] = useState<T>();
  useEffect(() => {
    let ativo = true;
    const atualizar = () =>
      buscar().then(
        (novo) => ativo && setDado(novo),
        (erro) => console.warn(erro),
      );
    void atualizar();
    const relogio = setInterval(atualizar, intervalo);
    return () => {
      ativo = false;
      clearInterval(relogio);
    };
    // `buscar` muda a cada desenho; quem diz se a busca é outra é a `chave`.
  }, [chave, intervalo]);
  return dado;
}

export interface AoVivoDados {
  estacao: Estacao;
  programa?: Programa;
  tocando?: Tocando;
}

/** Tudo o que a tela Ao vivo mostra e que vem de fora. */
export function useAoVivo(): AoVivoDados {
  const [estacao, setEstacao] = useState<Estacao>();

  useEffect(() => {
    void chrome.storage.local.get<{ estacao?: Estacao }>("estacao").then(async ({ estacao: guardada }) => {
      if (guardada) setEstacao(guardada);
      const nova = await buscarEstacao();
      // Com o catálogo fora do ar, o último link que funcionou vale mais que o de reserva.
      if (nova === ESTACAO_RESERVA && guardada) return;
      setEstacao(nova);
      if (nova !== ESTACAO_RESERVA) await chrome.storage.local.set({ estacao: nova });
    });
  }, []);

  const programa = useRepetindo(buscarPrograma, A_CADA_PROGRAMA);
  const stream = estacao?.stream;
  const tocando = useRepetindo(
    async () => (stream ? buscarTocando(stream) : undefined),
    A_CADA_TOCANDO,
    stream,
  );
  return { estacao: estacao ?? ESTACAO_RESERVA, programa, tocando };
}
