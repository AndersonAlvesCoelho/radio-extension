import type { Mensagem } from "./mensagens";

let criando: Promise<void> | undefined;

async function audioAberto(): Promise<boolean> {
  const contextos = await chrome.runtime.getContexts({
    contextTypes: [chrome.runtime.ContextType.OFFSCREEN_DOCUMENT],
  });
  return contextos.length > 0;
}

/** A página invisível mantém o som quando o painel fecha. */
async function abrirAudio(): Promise<void> {
  if (await audioAberto()) return;
  criando ??= chrome.offscreen
    .createDocument({
      url: "offscreen.html",
      reasons: [chrome.offscreen.Reason.AUDIO_PLAYBACK],
      justification: "Manter a rádio tocando com o painel fechado.",
    })
    .finally(() => (criando = undefined));
  await criando;
}

async function tratar(msg: Mensagem): Promise<void> {
  if (msg.para !== "background") return;
  if (msg.tipo === "situacao") return chrome.storage.session.set({ situacao: msg.situacao });
  if (msg.tipo === "tocar") await abrirAudio();
  else if (!(await audioAberto())) return chrome.storage.session.set({ situacao: "parado" });
  await chrome.runtime.sendMessage({ ...msg, para: "offscreen" });
}

chrome.runtime.onMessage.addListener((msg: Mensagem) => {
  tratar(msg).catch(console.error);
});
