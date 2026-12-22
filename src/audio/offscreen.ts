import type { Mensagem, Situacao } from "./mensagens";

const LIMITE_CONEXAO_MS = 20_000;

const audio = new Audio();
let ligada = false;
let limite: ReturnType<typeof setTimeout> | undefined;

function avisar(situacao: Situacao): void {
  void chrome.runtime.sendMessage({ para: "background", tipo: "situacao", situacao } satisfies Mensagem);
}

function encerrar(situacao: "parado" | "erro"): void {
  clearTimeout(limite);
  ligada = false;
  avisar(situacao);
  // Solta a conexão: ao tocar de novo, volta para o ponto ao vivo.
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}

function conectando(): void {
  avisar("conectando");
  clearTimeout(limite);
  limite = setTimeout(() => encerrar("erro"), LIMITE_CONEXAO_MS);
}

function tocar(stream: string, volume: number): void {
  ligada = true;
  audio.volume = volume;
  audio.src = stream;
  conectando();
  // Falhas chegam pelo evento "error"; aqui só se evita a rejeição solta.
  audio.play().catch((erro) => console.warn("play:", erro));
}

audio.addEventListener("playing", () => {
  if (!ligada) return;
  clearTimeout(limite);
  avisar("tocando");
});
audio.addEventListener("waiting", () => ligada && conectando());
audio.addEventListener("error", () => ligada && encerrar("erro"));
audio.addEventListener("ended", () => ligada && encerrar("erro"));

chrome.runtime.onMessage.addListener((msg: Mensagem) => {
  if (msg.para !== "offscreen") return;
  if (msg.tipo === "tocar") tocar(msg.stream, msg.volume);
  else if (msg.tipo === "parar") encerrar("parado");
  else audio.volume = msg.volume;
});
