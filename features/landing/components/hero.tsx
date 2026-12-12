import { ArrowDown } from "lucide-react"

import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { whatsappHref } from "@/lib/site"

import { HeroVisual } from "./hero-visual"

const promises = ["Sob medida", "No ar rápido", "Suporte com quem fez"]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="tm-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-brand-teal/25 blur-[110px]" />
      <div aria-hidden="true" className="absolute -bottom-56 -left-40 -z-10 size-[520px] rounded-full bg-brand-yellow/15 blur-[110px]" />

      <div className="mx-auto grid min-h-svh max-w-7xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
            <span className="tm-live-dot size-2 rounded-full bg-brand-teal" aria-hidden="true" />
            Tirar empresas do controle manual.
          </p>

          <h1 className="mt-7 text-balance font-sans text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Você não dá conta sozinho.
            <span className="mt-3 block text-brand-yellow">Mas também não precisa de mais um funcionário.</span>
          </h1>

          <p className="mt-7 max-w-xl text-xl leading-8 text-white/80">
            <strong className="font-bold text-white">A The Monkeys trabalha por você.</strong> Sistemas e automações
            sob medida que tiram sua operação da planilha.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-14 rounded-full bg-brand-yellow px-8 text-lg font-bold text-ink shadow-[0_10px_40px_-10px] shadow-brand-yellow/60 transition-transform hover:-translate-y-0.5 hover:bg-brand-yellow/90"
            >
              <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp com a The Monkeys">
                <WhatsAppIcon />
                Falar no WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 rounded-full border-white/25 bg-transparent px-7 text-lg font-bold text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#projetos">
                Ver projetos
                <ArrowDown className="size-5" />
              </a>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/70">
            {promises.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-brand-pink" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
