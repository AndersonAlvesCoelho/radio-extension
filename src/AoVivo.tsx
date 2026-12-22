import { LoaderCircle, MessageSquare, Play, Radio, RotateCw, Square, Volume2, VolumeX } from "lucide-react";
import type { CSSProperties } from "react";
import type { Situacao } from "./audio/mensagens";
import type { Player } from "./audio/usePlayer";
import { Imagem } from "./Imagem";
import { Ondas } from "./Ondas";
import { radio } from "./radio";
import type { AoVivoDados } from "./useAoVivo";

const CARTAO = "flex items-center rounded-xl border border-borda bg-superficie";

const SITUACOES: Record<Situacao, { texto: string; botao: string; Icone: typeof Play; classe: string }> = {
  parado: { texto: "Pronto para ouvir", botao: "Tocar", Icone: Play, classe: "size-6 translate-x-px fill-current" },
  conectando: { texto: "Conectando...", botao: "Cancelar", Icone: LoaderCircle, classe: "size-6 animate-spin" },
  tocando: { texto: "Tocando agora", botao: "Parar", Icone: Square, classe: "size-5 fill-current" },
  erro: { texto: "Sem resposta", botao: "Tentar de novo", Icone: RotateCw, classe: "size-6" },
};

interface Props {
  dados: AoVivoDados;
  player: Player;
  pedirMusica(): void;
}

export function AoVivo({ dados, player, pedirMusica }: Props) {
  const { estacao, programa, tocando } = dados;
  const { situacao, mudo } = player;
  const { texto, botao, Icone, classe } = SITUACOES[situacao];
  const volume = mudo ? 0 : player.volume;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 rounded-md bg-destaque px-2.5 py-1 text-[11px] font-bold">
          <Radio className="size-3.5" />
          AO VIVO
        </h2>
        <span role="status" className="text-xs font-medium text-texto2">
          {texto}
        </span>
      </div>

      <section aria-label="Música atual" className={`${CARTAO} gap-3.5 p-3.5`}>
        <Imagem src={radio.logo} nome={radio.nome} className="size-20 rounded-lg text-2xl" />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15px] leading-snug font-bold">{tocando?.titulo ?? radio.nome}</h3>
          <p className="truncate text-[13px] font-medium">{tocando?.artista || "Ao vivo"}</p>
          <div className="mt-2 flex items-end justify-between">
            <Ondas ativas={situacao === "tocando"} />
            <span className="font-numero text-[11px] font-semibold text-texto2">{estacao.qualidade}</span>
          </div>
        </div>
      </section>

      <section aria-label="Controles" className={`${CARTAO} gap-4 px-4 py-3.5`}>
        <button
          type="button"
          aria-label={botao}
          onClick={player.alternar}
          className="grid size-14 shrink-0 place-items-center rounded-full bg-destaque transition-transform hover:scale-105 active:scale-95"
        >
          <Icone className={classe} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex justify-between text-xs">
            <span className="font-semibold">Volume</span>
            <span className="font-numero text-texto2">{volume}%</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={mudo ? "Ativar som" : "Silenciar"}
              onClick={player.alternarMudo}
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-superficie2"
            >
              {volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <input
              type="range"
              aria-label="Volume"
              value={volume}
              onChange={(e) => player.mudarVolume(Number(e.target.value))}
              className="volume min-w-0 flex-1"
              style={{ "--nivel": `${volume}%` } as CSSProperties}
            />
          </div>
        </div>
      </section>

      {situacao === "erro" && (
        <p role="alert" className="rounded-xl border border-realce px-3.5 py-2.5 text-xs">
          <strong className="block text-realce">A rádio não respondeu.</strong>
          Confira a internet e tente de novo.
        </p>
      )}

      {programa && (
        <section aria-label="Programa no ar" className={`${CARTAO} gap-3 p-3`}>
          <Imagem src={programa.foto} nome={programa.locutor || programa.nome} className="size-11 rounded-full text-xs" />
          <div className="min-w-0 flex-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-semibold text-realce">Programa no ar</span>
              <span className="font-numero text-texto2">
                {programa.inicio} – {programa.fim}
              </span>
            </div>
            <h3 className="truncate text-sm font-bold">{programa.nome}</h3>
            {programa.locutor && <p className="truncate text-xs">Com {programa.locutor}</p>}
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={pedirMusica}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-borda bg-principal text-sm font-semibold hover:bg-superficie2"
      >
        <MessageSquare className="size-4" />
        Pedir música
      </button>
    </div>
  );
}
