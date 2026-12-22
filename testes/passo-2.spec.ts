import { lerTitulo } from "../src/apis/tocando";
import { expect, test } from "./extensao";

test("mostra o que veio das APIs e do áudio", async ({ painel }) => {
  const musica = painel.getByRole("region", { name: "Música atual" });
  await expect(musica).toContainText("Canção d'Água");
  await expect(musica).toContainText("Banda Teste");
  await expect(musica).toContainText("AAC+ 128 kbps");
  const programa = painel.getByRole("region", { name: "Programa no ar" });
  await expect(programa).toContainText("Numa Boa");
  await expect(programa).toContainText("Com Cesinha");
  await expect(programa).toContainText("15:00 – 16:00");
});

test("sem as APIs, continua mostrando a rádio", async ({ extensao }) => {
  extensao.apis.estacao = null;
  extensao.apis.programa = null;
  await extensao.contexto.route("https://8157.brasilstream.com.br/**", (rota) => rota.abort());
  const painel = await extensao.abrir();
  await expect(painel.getByRole("region", { name: "Música atual" })).toContainText("Clube FM Brasília");
  await expect(painel.getByRole("button", { name: "Tocar" })).toBeVisible();
  await expect(painel.getByRole("region", { name: "Programa no ar" })).toHaveCount(0);
});

test("com o catálogo fora do ar, toca pelo último link que funcionou", async ({ extensao }) => {
  const primeira = await extensao.abrir();
  await expect(primeira.getByText("AAC+ 128 kbps")).toBeVisible();
  await primeira.close();
  extensao.apis.estacao = null;
  const painel = await extensao.abrir();
  await expect(painel.getByText("AAC+ 128 kbps")).toBeVisible();
  await painel.getByRole("button", { name: "Tocar" }).click();
  await expect(painel.getByRole("status")).toHaveText("Tocando agora");
});

test("a barra de volume aparece preenchida até o nível", async ({ painel }) => {
  await expect(painel.getByRole("slider", { name: "Volume" })).toHaveCSS("background-image", /gradient.* 76%/);
});

test("a tela inteira cabe sem rolagem", async ({ painel }) => {
  await expect(painel.getByRole("region", { name: "Programa no ar" })).toBeVisible();
  const sobra = await painel.locator("main").evaluate((m) => m.scrollHeight - m.clientHeight);
  expect(sobra).toBe(0);
});

test.describe("texto do stream", () => {
  const ler = (texto: string) => lerTitulo(new TextEncoder().encode(texto));

  test("separa artista e música", () => {
    expect(ler("StreamTitle='Ana - Amor - Ao Vivo';StreamUrl='';\0\0")).toEqual({ artista: "Ana", titulo: "Amor - Ao Vivo" });
    expect(ler("StreamTitle='Só o título';")).toEqual({ artista: "", titulo: "Só o título" });
    expect(ler("StreamTitle='';")).toBeUndefined();
  });

  test("entende acentos no formato antigo", () => {
    const antigo = Uint8Array.from("StreamTitle='Zé - São João';", (c) => c.charCodeAt(0));
    expect(lerTitulo(antigo)).toEqual({ artista: "Zé", titulo: "São João" });
  });
});
