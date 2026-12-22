export type Situacao = "parado" | "conectando" | "tocando" | "erro";

/** `para` diz quem deve tratar a mensagem, já que todas as páginas da extensão a recebem. */
export type Mensagem =
  | { para: "background"; tipo: "tocar"; stream: string; volume: number }
  | { para: "background"; tipo: "parar" }
  | { para: "background"; tipo: "volume"; volume: number }
  | { para: "background"; tipo: "situacao"; situacao: Situacao }
  | { para: "offscreen"; tipo: "tocar"; stream: string; volume: number }
  | { para: "offscreen"; tipo: "parar" }
  | { para: "offscreen"; tipo: "volume"; volume: number };
