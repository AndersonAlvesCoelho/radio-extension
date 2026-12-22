import { radio } from "../radio";

const SERVIDORES = ["de1", "fi1"].map((s) => `https://${s}.api.radio-browser.info`);

export interface Estacao {
  stream: string;
  /** Como "AAC+ 128 kbps". */
  qualidade: string;
}

export const ESTACAO_RESERVA: Estacao = { stream: radio.streamReserva, qualidade: "" };

/** Consulta o Radio Browser, um catálogo público de rádios. Tenta o segundo servidor se o primeiro falhar. */
export async function buscarEstacao(): Promise<Estacao> {
  for (const servidor of SERVIDORES) {
    try {
      const resposta = await fetch(`${servidor}/json/stations/byuuid?uuids=${radio.idRadioBrowser}`, {
        signal: AbortSignal.timeout(6000),
      });
      const [dados] = (await resposta.json()) as { url_resolved: string; codec: string; bitrate: number }[];
      if (!dados?.url_resolved) continue;
      return {
        stream: dados.url_resolved,
        qualidade: dados.bitrate ? `${dados.codec} ${dados.bitrate} kbps` : dados.codec,
      };
    } catch (erro) {
      console.warn("Radio Browser:", servidor, erro);
    }
  }
  return ESTACAO_RESERVA;
}
