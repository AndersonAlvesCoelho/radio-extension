import { expect, test } from "./extensao";

test("mostra a música e o programa no ar", async ({ painel }) => {
  const musica = painel.getByRole("region", { name: "Música atual" });
  await expect(musica).toContainText("Trovão no Asfalto");
  await expect(musica).toContainText("Estação Zero");
  const programa = painel.getByRole("region", { name: "Programa no ar" });
  await expect(programa).toContainText("Manhã de Amplificador");
  await expect(programa).toContainText("Com Flávia Souza");
  await expect(programa).toContainText("09:00 – 12:00");
});

test("todas as imagens carregam", async ({ painel }) => {
  const quebradas = await painel
    .locator("img")
    .evaluateAll((imagens) => imagens.filter((i) => !(i as HTMLImageElement).naturalWidth).length);
  expect(quebradas).toBe(0);
});

test("tocar e parar mudam o botão, o texto e as ondas", async ({ painel }) => {
  const ondas = painel.getByTestId("ondas");
  await expect(painel.getByRole("status")).toHaveText("Pronto para ouvir");
  await painel.getByRole("button", { name: "Tocar" }).click();
  await expect(painel.getByRole("status")).toHaveText("Tocando agora");
  await expect(ondas).toHaveAttribute("data-ativas", "true");
  await painel.getByRole("button", { name: "Parar" }).click();
  await expect(ondas).toHaveAttribute("data-ativas", "false");
});

test("volume e mudo funcionam juntos", async ({ painel }) => {
  const controles = painel.getByRole("region", { name: "Controles" });
  await expect(controles).toContainText("76%");
  await painel.getByRole("button", { name: "Silenciar" }).click();
  await expect(controles).toContainText("0%");
  await painel.getByRole("button", { name: "Ativar som" }).click();
  await expect(controles).toContainText("76%");
  await painel.getByRole("button", { name: "Silenciar" }).click();
  await painel.getByRole("slider", { name: "Volume" }).fill("40");
  await expect(controles).toContainText("40%");
});

test("a barra de volume aparece preenchida até o nível", async ({ painel }) => {
  await expect(painel.getByRole("slider", { name: "Volume" })).toHaveCSS("background-image", /gradient.* 76%/);
});

test("tocar continua ligado ao trocar de tela", async ({ painel }) => {
  await painel.getByRole("button", { name: "Tocar" }).click();
  await painel.getByRole("button", { name: "Agenda" }).click();
  await painel.getByRole("button", { name: "Ao vivo" }).click();
  await expect(painel.getByRole("status")).toHaveText("Tocando agora");
});

test("a tela inteira cabe sem rolagem", async ({ painel }) => {
  const sobra = await painel.locator("main").evaluate((m) => m.scrollHeight - m.clientHeight);
  expect(sobra).toBe(0);
});
