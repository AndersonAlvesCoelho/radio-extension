import path from "node:path";
import { chromium, test as base, type BrowserContext, type Page } from "@playwright/test";
import { ligarRadio } from "./radio-falsa";

/** Respostas das APIs. `null` simula a API fora do ar. */
interface Apis {
  estacao: object | null;
  programa: object | null;
}

interface Extensao {
  contexto: BrowserContext;
  apis: Apis;
  /** Abre o painel numa aba nova. */
  abrir(): Promise<Page>;
}

/** A extensão gerada em dist, num Chromium de verdade, com APIs e rádio falsas. */
export const test = base.extend<{ extensao: Extensao; painel: Page }>({
  extensao: async ({}, usar) => {
    const dist = path.resolve("dist");
    const radio = await ligarRadio("Banda Teste - Canção d'Água");
    const contexto = await chromium.launchPersistentContext("", {
      channel: "chromium",
      viewport: { width: 380, height: 580 },
      args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`],
    });
    const apis: Apis = {
      estacao: { url_resolved: radio.stream, codec: "AAC+", bitrate: 128 },
      programa: { nome: "Numa Boa", locutores: "Cesinha", hora_inicio: "15:00", hora_fim: "16:00", capas: ["/capa.svg"] },
    };
    const responder = (url: string, corpo: () => object | null) =>
      contexto.route(url, (rota) => (corpo() ? rota.fulfill({ json: corpo() }) : rota.abort()));
    await responder("https://*.api.radio-browser.info/**", () => apis.estacao && [apis.estacao]);
    await responder("https://www.clube.fm/api/**", () => apis.programa && { programa: apis.programa });
    await contexto.route(/clube\.fm\/(favicon|capa)/, (rota) =>
      rota.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>' }),
    );

    const lista = await contexto.newPage();
    await lista.goto("chrome://extensions");
    const id = await lista.locator("extensions-item").getAttribute("id");
    const abrir = async () => {
      const pagina = await contexto.newPage();
      await pagina.goto(`chrome-extension://${id}/popup.html`);
      return pagina;
    };
    await usar({ contexto, apis, abrir });
    await contexto.close();
    radio.desligar();
  },
  painel: async ({ extensao }, usar) => usar(await extensao.abrir()),
});

export { expect } from "@playwright/test";
