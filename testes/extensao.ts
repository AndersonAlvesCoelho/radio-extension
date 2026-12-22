import path from "node:path";
import { chromium, test as base, type Page } from "@playwright/test";

/** Abre o painel da extensão gerada em dist, num Chromium de verdade. */
export const test = base.extend<{ painel: Page }>({
  painel: async ({}, usar) => {
    const dist = path.resolve("dist");
    const contexto = await chromium.launchPersistentContext("", {
      channel: "chromium",
      viewport: { width: 380, height: 580 },
      args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`],
    });
    const pagina = await contexto.newPage();
    await pagina.goto("chrome://extensions");
    const id = await pagina.locator("extensions-item").getAttribute("id");
    await pagina.goto(`chrome-extension://${id}/popup.html`);
    await usar(pagina);
    await contexto.close();
  },
});

export { expect } from "@playwright/test";
