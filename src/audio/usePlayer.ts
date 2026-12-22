import { useEffect, useState } from "react";
import type { Mensagem, Situacao } from "./mensagens";

export interface Player {
  situacao: Situacao;
  /** De 0 a 100. */
  volume: number;
  mudo: boolean;
  alternar(): void;
  mudarVolume(volume: number): void;
  alternarMudo(): void;
}

const enviar = (msg: Mensagem) => void chrome.runtime.sendMessage(msg);

/** O estado fica no storage porque o painel some ao fechar, mas o som continua. */
export function usePlayer(stream: string): Player {
  const [situacao, setSituacao] = useState<Situacao>("parado");
  const [volume, setVolume] = useState(76);
  const [mudo, setMudo] = useState(false);

  useEffect(() => {
    void chrome.storage.session.get<{ situacao?: Situacao }>("situacao").then((s) => {
      if (s.situacao) setSituacao(s.situacao);
    });
    void chrome.storage.local.get<{ volume?: number; mudo?: boolean }>(["volume", "mudo"]).then((s) => {
      if (s.volume !== undefined) setVolume(s.volume);
      if (s.mudo !== undefined) setMudo(s.mudo);
    });
    const aoMudar = (mudancas: Record<string, chrome.storage.StorageChange>) => {
      if (mudancas.situacao) setSituacao(mudancas.situacao.newValue as Situacao);
    };
    chrome.storage.session.onChanged.addListener(aoMudar);
    return () => chrome.storage.session.onChanged.removeListener(aoMudar);
  }, []);

  const ajustar = (novoVolume: number, novoMudo: boolean) => {
    setVolume(novoVolume);
    setMudo(novoMudo);
    void chrome.storage.local.set({ volume: novoVolume, mudo: novoMudo });
    enviar({ para: "background", tipo: "volume", volume: novoMudo ? 0 : novoVolume / 100 });
  };

  return {
    situacao,
    volume,
    mudo,
    alternar() {
      const ligado = situacao === "tocando" || situacao === "conectando";
      if (ligado) enviar({ para: "background", tipo: "parar" });
      else enviar({ para: "background", tipo: "tocar", stream, volume: mudo ? 0 : volume / 100 });
    },
    mudarVolume: (novo) => ajustar(novo, false),
    alternarMudo: () => ajustar(volume, !mudo),
  };
}
