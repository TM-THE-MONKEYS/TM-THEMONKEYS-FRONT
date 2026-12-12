import { Globe, LayoutDashboard, Link2, Workflow, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"

import { SectionHeading } from "./section-heading"

type Solution = { title: string; text: string; icon: LucideIcon; tone: string }

const solutions: Solution[] = [
  { title: "Sistemas de gestão", text: "Seu processo num painel só.", icon: LayoutDashboard, tone: "bg-brand-teal/15 text-primary" },
  { title: "Automação", text: "O repetitivo roda sozinho.", icon: Workflow, tone: "bg-brand-yellow/25 text-ink dark:text-brand-yellow" },
  { title: "Integrações", text: "Suas ferramentas conversando.", icon: Link2, tone: "bg-brand-pink/12 text-brand-pink" },
  { title: "Sites", text: "Vitrine que leva ao WhatsApp.", icon: Globe, tone: "bg-navy/10 text-navy dark:bg-white/10 dark:text-white" },
]

export function SolutionsSection() {
  return (
    <section id="solucoes" className="scroll-mt-20 bg-muted/50 px-6 py-24 text-foreground">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Soluções" title="O que a gente constrói." />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <Reveal key={solution.title} delay={index * 90}>
                <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px] hover:shadow-primary/40">
                  <span className={`flex size-12 items-center justify-center rounded-2xl ${solution.tone} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{solution.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{solution.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
