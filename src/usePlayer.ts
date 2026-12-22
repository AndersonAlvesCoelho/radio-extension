import { useState } from "react";

export interface Player {
  tocando: boolean;
  /** De 0 a 100. */
  volume: number;
  mudo: boolean;
  alternar(): void;
  mudarVolume(volume: number): void;
  alternarMudo(): void;
}

/** Por enquanto só muda a tela. O áudio entra no passo 3. */
export function usePlayer(): Player {
  const [tocando, setTocando] = useState(false);
  const [volume, setVolume] = useState(76);
  const [mudo, setMudo] = useState(false);

  return {
    tocando,
    volume,
    mudo,
    alternar: () => setTocando(!tocando),
    mudarVolume(novo) {
      setVolume(novo);
      setMudo(false);
    },
    alternarMudo: () => setMudo(!mudo),
  };
}
