import { Check, X } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"

import { SectionHeading } from "./section-heading"

const before = ["Planilha solta em cada computador", "Informação perdida no WhatsApp", "Retrabalho todo santo dia"]
const after = ["Um sistema feito pra sua operação", "Tudo num lugar só", "Os números na hora que você precisa"]

export function AboutSection() {
  return (
    <section id="quem-somos" className="scroll-mt-20 bg-background px-6 py-24 text-foreground">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Quem somos"
          title="A gente tira sua empresa do controle manual."
          subtitle="Entendemos como sua operação roda hoje e construímos o sistema que faz o trabalho chato por você."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-border bg-card p-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">Hoje</p>
            <ul className="mt-6 space-y-5">
              {before.map((item) => (
                <li key={item} className="flex items-center gap-4 text-lg font-semibold text-muted-foreground">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-pink/12 text-brand-pink">
                    <X className="size-4" aria-hidden="true" />
                  </span>
                  <span className="tm-strike-text">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150} className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white">
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-brand-teal/25 blur-3xl" />
            <p className="relative text-sm font-bold uppercase tracking-[0.14em] text-brand-teal">Com a The Monkeys</p>
            <ul className="relative mt-6 space-y-5">
              {after.map((item) => (
                <li key={item} className="flex items-center gap-4 text-lg font-semibold">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-teal text-navy">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
