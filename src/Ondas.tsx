const BARRAS = 12;

/** Pontos parados que viram barras em movimento enquanto a rádio toca. */
export function Ondas({ ativas }: { ativas: boolean }) {
  return (
    <span aria-hidden="true" data-testid="ondas" data-ativas={ativas} className="flex h-5 items-end gap-1">
      {Array.from({ length: BARRAS }, (_, i) => (
        <span
          key={i}
          className={`w-[3px] origin-bottom rounded-full bg-realce ${ativas ? "onda h-full" : "h-[3px] opacity-50"}`}
          style={{ animationDelay: `${(i * 137) % 340}ms`, animationDuration: `${620 + ((i * 53) % 200)}ms` }}
        />
      ))}
    </span>
  );
}
