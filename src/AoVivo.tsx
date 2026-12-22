import { MessageSquare, Play, Radio, Square, Volume2, VolumeX } from "lucide-react";
import type { CSSProperties } from "react";
import { musicaAtual, programaNoAr, radio } from "./mock";
import { Ondas } from "./Ondas";
import type { Player } from "./usePlayer";

const CARTAO = "flex items-center rounded-xl border border-borda bg-superficie";

export function AoVivo({ player, pedirMusica }: { player: Player; pedirMusica(): void }) {
  const { tocando, mudo } = player;
  const volume = mudo ? 0 : player.volume;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 rounded-md bg-destaque px-2.5 py-1 text-[11px] font-bold">
          <Radio className="size-3.5" />
          AO VIVO
        </h2>
        <span role="status" className="text-xs font-medium text-texto2">
          {tocando ? "Tocando agora" : "Pronto para ouvir"}
        </span>
      </div>

      <section aria-label="Música atual" className={`${CARTAO} gap-3.5 p-3.5`}>
        <img src={musicaAtual.capa} alt="" className="size-20 rounded-lg object-cover" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-bold">{musicaAtual.titulo}</h3>
          <p className="truncate text-[13px] font-medium">{musicaAtual.artista}</p>
          <div className="mt-2 flex items-end justify-between">
            <Ondas ativas={tocando} />
            <span className="font-numero text-[11px] font-semibold text-texto2">{radio.frequencia}</span>
          </div>
        </div>
      </section>

      <section aria-label="Controles" className={`${CARTAO} gap-4 px-4 py-3.5`}>
        <button
          type="button"
          aria-label={tocando ? "Parar" : "Tocar"}
          onClick={player.alternar}
          className="grid size-14 shrink-0 place-items-center rounded-full bg-destaque transition-transform hover:scale-105 active:scale-95"
        >
          {tocando ? (
            <Square className="size-5 fill-current" />
          ) : (
            <Play className="size-6 translate-x-px fill-current" />
          )}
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

      <section aria-label="Programa no ar" className={`${CARTAO} gap-3 p-3`}>
        <img src={programaNoAr.foto} alt="" className="size-11 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex justify-between text-[11px]">
            <span className="font-semibold text-realce">Programa no ar</span>
            <span className="font-numero text-texto2">
              {programaNoAr.inicio} – {programaNoAr.fim}
            </span>
          </div>
          <h3 className="truncate text-sm font-bold">{programaNoAr.nome}</h3>
          <p className="truncate text-xs">Com {programaNoAr.locutor}</p>
        </div>
      </section>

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
