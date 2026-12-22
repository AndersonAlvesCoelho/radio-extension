import { expect, test } from "./extensao";

test("abre com a marca da rádio e na tela Ao vivo", async ({ painel }) => {
  await expect(painel.getByRole("heading", { name: "Clube FM Brasília", level: 1 })).toBeVisible();
  await expect(painel.getByRole("banner").getByText("105.5 FM")).toBeVisible();
  await expect(painel.getByRole("button", { name: "Ao vivo" })).toHaveAttribute("aria-current", "page");
});

test("o menu troca entre as quatro telas", async ({ painel }) => {
  for (const tela of ["Programação", "Participar", "Agenda"]) {
    await painel.getByRole("button", { name: tela }).click();
    await expect(painel.getByRole("heading", { level: 2 })).toHaveText(tela);
    await expect(painel.locator("[aria-current=page]")).toHaveText(tela);
  }
  await painel.getByRole("button", { name: "Ao vivo" }).click();
  await expect(painel.getByRole("heading", { level: 2 })).toHaveText("AO VIVO");
});

test("o painel cabe em 380x580 sem rolagem por fora", async ({ painel }) => {
  const tamanho = await painel.evaluate(() => {
    const { scrollWidth, scrollHeight } = document.documentElement;
    return [scrollWidth, scrollHeight];
  });
  expect(tamanho).toEqual([380, 580]);
});
