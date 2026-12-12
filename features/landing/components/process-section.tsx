import { Reveal } from "@/components/shared/reveal"

import { SectionHeading } from "./section-heading"

const steps = [
  { title: "Conversa", text: "Você conta como é hoje. Sem compromisso." },
  { title: "Construção", text: "A gente monta o sistema em cima do seu processo." },
  { title: "No ar", text: "Sistema rodando e suporte direto com quem fez." },
]

export function ProcessSection() {
  return (
    <section id="diferenciais" className="scroll-mt-20 bg-muted/50 px-6 py-24 text-foreground">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Como funciona"
          title="Feito pra sua operação, não pra um catálogo."
          align="center"
        />

        <ol className="relative grid gap-6 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 bg-gradient-to-r from-brand-yellow via-brand-teal to-brand-pink md:block"
          />
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 140} className="relative text-center">
              <span className="relative mx-auto flex size-16 items-center justify-center rounded-full border-4 border-background bg-navy text-2xl font-black text-brand-yellow shadow-lg">
                {index + 1}
              </span>
              <h3 className="mt-6 text-2xl font-bold">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-base text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
