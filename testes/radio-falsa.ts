import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

const TAXA = 8000;
/** Um segundo de tom. */
const TOM = Buffer.from(
  Array.from({ length: TAXA }, (_, i) => 128 + Math.round(40 * Math.sin((i * 440 * 2 * Math.PI) / TAXA))),
);

function cabecalhoWav(): Buffer {
  const b = Buffer.alloc(44);
  b.write("RIFF", 0);
  b.writeUInt32LE(0x7fffffff, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(TAXA, 24);
  b.writeUInt32LE(TAXA, 28);
  b.writeUInt16LE(1, 32);
  b.writeUInt16LE(8, 34);
  b.write("data", 36);
  b.writeUInt32LE(0x7fffffdb, 40);
  return b;
}

function blocoDeTexto(titulo: string): Buffer {
  const texto = Buffer.from(`StreamTitle='${titulo}';`);
  const bloco = Buffer.alloc(1 + Math.ceil(texto.length / 16) * 16);
  bloco[0] = (bloco.length - 1) / 16;
  texto.copy(bloco, 1);
  return bloco;
}

/** Uma rádio que nunca termina e, quando pedido, manda o nome da música dentro do áudio. */
export async function ligarRadio(titulo: string): Promise<{ stream: string; desligar(): void }> {
  const servidor: Server = createServer((req, res) => {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Icy-MetaData",
      "Access-Control-Expose-Headers": "icy-metaint",
    };
    if (req.method === "OPTIONS") return void res.writeHead(204, cors).end();
    if (req.url !== "/stream") return void res.writeHead(404, cors).end();
    if (req.headers["icy-metadata"]) {
      res.writeHead(200, { ...cors, "Content-Type": "audio/aac", "icy-metaint": String(TAXA) });
      // Partes cortadas no meio do texto, como acontece na internet.
      const tudo = Buffer.concat([TOM, blocoDeTexto(titulo), TOM]);
      res.write(tudo.subarray(0, TAXA + 10));
      setTimeout(() => res.write(tudo.subarray(TAXA + 10)), 100);
      return;
    }
    res.writeHead(200, { ...cors, "Content-Type": "audio/wav" });
    res.write(cabecalhoWav());
    // O navegador só começa a tocar com bastante áudio na fila.
    for (let i = 0; i < 60; i++) res.write(TOM);
    const envio = setInterval(() => res.write(TOM), 1000);
    res.on("close", () => clearInterval(envio));
  });
  await new Promise<void>((ok) => servidor.listen(0, "127.0.0.1", ok));
  return {
    stream: `http://127.0.0.1:${(servidor.address() as AddressInfo).port}/stream`,
    desligar() {
      servidor.closeAllConnections();
      servidor.close();
    },
  };
}
