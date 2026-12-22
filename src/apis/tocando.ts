export interface Tocando {
  titulo: string;
  artista: string;
}

/** Lê o texto que a rádio manda dentro do áudio, no padrão "Artista - Música". */
export function lerTitulo(bloco: Uint8Array): Tocando | undefined {
  let texto = new TextDecoder().decode(bloco);
  if (texto.includes("\uFFFD")) texto = new TextDecoder("windows-1252").decode(bloco);
  const titulo = /StreamTitle='(.*?)';/s.exec(texto)?.[1]?.trim();
  if (!titulo) return undefined;
  const [artista = "", ...resto] = titulo.split(" - ");
  return resto.length ? { artista, titulo: resto.join(" - ") } : { artista: "", titulo };
}

/**
 * Abre o áudio só até o primeiro texto (poucos segundos) e desliga, para não contar como
 * mais um ouvinte na rádio. O elemento <audio> não dá acesso a esse texto.
 */
export async function buscarTocando(stream: string): Promise<Tocando | undefined> {
  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), 15_000);
  try {
    const resposta = await fetch(stream, { headers: { "Icy-MetaData": "1" }, signal: controle.signal });
    const intervalo = Number(resposta.headers.get("icy-metaint"));
    if (!intervalo || !resposta.body) return undefined;

    let dados = new Uint8Array(0);
    for await (const parte of resposta.body as unknown as AsyncIterable<Uint8Array>) {
      const juntos = new Uint8Array(dados.length + parte.length);
      juntos.set(dados);
      juntos.set(parte, dados.length);
      dados = juntos;
      // Depois do áudio vem um byte com o tamanho do texto, em blocos de 16.
      const fim = intervalo + 1 + (dados[intervalo] ?? Infinity) * 16;
      if (dados.length >= fim) return lerTitulo(dados.subarray(intervalo + 1, fim));
    }
    return undefined;
  } finally {
    clearTimeout(limite);
    controle.abort();
  }
}
