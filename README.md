# radio-extension

Extensão de Chrome para rádios. Hoje usa a Clube FM Brasília para teste local.

A rádio é definida em `src/radio.ts`; os dados ao vivo vêm das APIs em `src/apis`.

    npm install
    npm run build

Abra `chrome://extensions`, ligue o **Modo do desenvolvedor**, clique em **Carregar sem
compactação** e escolha a pasta `dist`. Depois de cada build, recarregue a extensão ali.

`npm run dev` recompila ao salvar. Para os testes, rode `npx playwright install chromium`
uma vez e depois `npm test`.

Os roteiros de teste manual ficam em `docs/checklists`.
