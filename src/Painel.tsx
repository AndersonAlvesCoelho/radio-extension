import { Calendar, Clock, Radio, Trophy, X, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { AoVivo } from "./AoVivo";
import { usePlayer } from "./audio/usePlayer";
import { Imagem } from "./Imagem";
import { radio } from "./radio";
import { useAoVivo } from "./useAoVivo";

interface Tela {
  nome: string;
  Icone: LucideIcon;
  /** Passo em que a tela fica pronta. */
  passo?: number;
}

const TELAS: [Tela, ...Tela[]] = [
  { nome: "Ao vivo", Icone: Radio },
  { nome: "Programação", Icone: Clock, passo: 4 },
  { nome: "Participar", Icone: Trophy, passo: 5 },
  { nome: "Agenda", Icone: Calendar, passo: 6 },
];

const PEDIR_MUSICA: Tela = { nome: "Pedir música", Icone: Radio, passo: 7 };

export function Painel() {
  const [tela, setTela] = useState(TELAS[0]);
  const dados = useAoVivo();
  const player = usePlayer(dados.estacao.stream);

  return (
    <div className="flex h-[580px] w-[380px] flex-col bg-fundo font-sans text-texto">
      <header className="flex h-[62px] shrink-0 items-center gap-3 bg-principal px-4">
        <Imagem src={radio.logo} nome={radio.nome} className="size-9 rounded-lg text-sm" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] leading-tight font-bold">{radio.nome}</h1>
          <p className="font-numero text-xs font-semibold">{radio.frequencia}</p>
        </div>
        <button
          type="button"
          aria-label="Fechar"
          onClick={() => window.close()}
          className="grid size-8 place-items-center rounded-lg hover:bg-white/15"
        >
          <X className="size-4" />
        </button>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto p-4">
        {tela.nome === "Ao vivo" ? (
          <AoVivo dados={dados} player={player} pedirMusica={() => setTela(PEDIR_MUSICA)} />
        ) : (
          <>
            <h2 className="font-bold">{tela.nome}</h2>
            <p className="mt-1 text-sm text-texto2">Esta tela chega no passo {tela.passo}.</p>
          </>
        )}
      </main>

      <nav className="grid h-[62px] shrink-0 grid-cols-4 items-center border-t border-borda bg-superficie px-2">
        {TELAS.map((item) => {
          const ativa = item === tela;
          return (
            <button
              key={item.nome}
              type="button"
              aria-current={ativa ? "page" : undefined}
              onClick={() => setTela(item)}
              className={`flex h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold ${
                ativa ? "bg-superficie2 text-texto" : "text-texto2 hover:text-texto"
              }`}
            >
              <item.Icone className={`size-[18px] ${ativa ? "text-realce" : ""}`} />
              {item.nome}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
