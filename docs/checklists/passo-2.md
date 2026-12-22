# Passos 2 e 3: Ao vivo com dados e som de verdade

A tela mostra a Clube FM Brasília. Precisa de internet.

- [ ] Recarregar a extensão mostra "Clube FM (teste)", versão 0.3.0
- [ ] Tocar passa por "Conectando..." e o som da Clube sai
- [ ] O som continua ao fechar o painel, trocar de aba e fechar o site
- [ ] Reabrir o painel mostra "Tocando agora"
- [ ] Parar interrompe o som
- [ ] Volume e mudo mudam o som na hora e são lembrados
- [ ] O logo da Clube aparece
- [ ] O programa no ar é o mesmo do site https://www.clube.fm/brasilia
- [ ] A qualidade do áudio aparece no cartão ("AAC+ 128 kbps")
- [ ] Sem internet, tocar mostra "A rádio não respondeu"

## De onde vem cada dado

| Dado | Origem |
|---|---|
| Link e qualidade do áudio | Radio Browser, catálogo público |
| Texto do que está tocando | Dentro do próprio stream |
| Programa no ar e locutor | API do site da Clube FM |
| Nome, frequência, logo e cores | `src/radio.ts` |

A API do site não é documentada: pode mudar sem aviso, e usá-la num produto exige
autorização da rádio.
