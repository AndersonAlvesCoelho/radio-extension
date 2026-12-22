/** O que identifica a rádio. O resto vem das APIs, em src/apis. */
export const radio = {
  nome: "Clube FM Brasília",
  frequencia: "105.5 FM",
  logo: "https://www.clube.fm/favicon/apple-touch-icon.png",
  cores: { principal: "#1848a8", destaque: "#e01b30", fundo: "#18181b" },

  /** Cadastro da rádio no Radio Browser, de onde vem o link do áudio. */
  idRadioBrowser: "0cec73fd-1690-42ad-9269-0c2d6b390820",
  /** Usado se o Radio Browser estiver fora do ar. */
  streamReserva: "https://8157.brasilstream.com.br/stream",
  /** API do site da rádio que informa o programa no ar. */
  apiPrograma: "https://www.clube.fm/api/programa-atual?afiliada=brasilia",
};
