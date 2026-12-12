const items = ["Fretes", "Financeiro", "Estoque", "Atendimento", "Equipe", "Relatórios", "Orçamentos", "Agenda"]

/** Faixa que corre com as áreas que a gente tira da planilha. */
export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-brand-yellow py-4 text-ink">
      <p className="sr-only">Áreas que saem da planilha: {items.join(", ")}.</p>
      <div aria-hidden="true" className="tm-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10 text-lg font-black uppercase tracking-wide">
            {item}
            <span className="size-2 rotate-45 bg-ink" />
          </span>
        ))}
      </div>
    </div>
  )
}
