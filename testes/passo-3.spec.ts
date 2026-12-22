import { expect, test } from "./extensao";

test("toca, continua com o painel fechado e para", async ({ extensao }) => {
  let painel = await extensao.abrir();
  await expect(painel.getByText("AAC+ 128 kbps")).toBeVisible();
  await painel.getByRole("button", { name: "Tocar" }).click();
  await expect(painel.getByRole("status")).toHaveText("Tocando agora");

  await painel.close();
  painel = await extensao.abrir();
  await expect(painel.getByRole("status")).toHaveText("Tocando agora");
  await painel.getByRole("button", { name: "Parar" }).click();
  await expect(painel.getByRole("status")).toHaveText("Pronto para ouvir");
});

test("lembra o volume e o mudo", async ({ extensao }) => {
  let painel = await extensao.abrir();
  await painel.getByRole("slider", { name: "Volume" }).fill("40");
  await painel.getByRole("button", { name: "Silenciar" }).click();
  await painel.close();
  painel = await extensao.abrir();
  const controles = painel.getByRole("region", { name: "Controles" });
  await expect(controles).toContainText("0%");
  await painel.getByRole("button", { name: "Ativar som" }).click();
  await expect(controles).toContainText("40%");
});

test("avisa quando a rádio não responde e deixa tentar de novo", async ({ extensao }) => {
  extensao.apis.estacao = { url_resolved: "http://127.0.0.1:9/stream", codec: "MP3", bitrate: 0 };
  const painel = await extensao.abrir();
  await expect(painel.getByRole("region", { name: "Música atual" })).toContainText("MP3");
  await painel.getByRole("button", { name: "Tocar" }).click();
  await expect(painel.getByRole("alert")).toContainText("A rádio não respondeu");
  await expect(painel.getByRole("button", { name: "Tentar de novo" })).toBeVisible();
});
