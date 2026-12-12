import Image from "next/image"
import { Instagram } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { instagramHref, whatsappHref } from "@/lib/site"

export function CtaSection() {
  return (
    <section id="contato" className="scroll-mt-20 bg-background px-6 py-24 text-foreground">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-navy px-8 py-14 text-white sm:px-14">
        <div aria-hidden="true" className="tm-grid absolute inset-0" />
        <div aria-hidden="true" className="absolute -bottom-24 -right-10 size-72 rounded-full bg-brand-pink/30 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-balance text-4xl font-black tracking-tight sm:text-5xl">
              Bora tirar sua empresa do <span className="text-brand-yellow">controle manual</span>?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/75">Conta pra gente como é hoje. Sem compromisso.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-full bg-brand-yellow px-8 text-lg font-bold text-ink hover:bg-brand-yellow/90"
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
                className="h-14 rounded-full border-white/25 bg-transparent px-8 text-lg font-bold text-white hover:bg-white/10 hover:text-white"
              >
                <a href={instagramHref} target="_blank" rel="noreferrer" aria-label="Seguir a The Monkeys no Instagram">
                  <Instagram className="size-5" />
                  Instagram
                </a>
              </Button>
            </div>
          </div>

          <div className="tm-float relative mx-auto size-56 sm:size-64">
            <Image src="/cacaco.webp" alt="Cacaco, o mascote da The Monkeys" fill sizes="256px" className="object-contain" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
