"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowDown, X } from "lucide-react"

import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { whatsappLink } from "@/lib/site"

const STORAGE_KEY = "tm-welcome-seen"
const OPEN_DELAY_MS = 1500

const welcomeWhatsapp = whatsappLink(
  "Olá, The Monkeys! Entrei no site e quero entender como vocês podem tirar o trabalho manual da minha operação.",
)

function alreadySeen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1"
  } catch {
    // Navegação privada ou storage bloqueado: mostra só nesta carga.
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1")
  } catch {
    /* sem storage, segue sem lembrar */
  }
}

/**
 * Boas-vindas com o Cacaco: abre uma vez por visita (sessionStorage), 1,5 s depois da carga.
 * Só existe no cliente e depois do primeiro paint, então não entra no HTML nem no LCP.
 */
export function WelcomePopup() {
  const [open, setOpen] = useState(false)
  const [goToSolutions, setGoToSolutions] = useState(false)

  useEffect(() => {
    if (alreadySeen()) return
    const timer = window.setTimeout(() => {
      // Quem chegou por um link interno (ex.: /#contato) já sabe o que quer.
      if (window.location.hash) return
      markSeen()
      setOpen(true)
    }, OPEN_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        aria-modal="true"
        onOpenAutoFocus={(event) => {
          // Foco no próprio diálogo (sem anel no X); Tab segue preso dentro dele.
          event.preventDefault()
          ;(event.currentTarget as HTMLElement | null)?.focus()
        }}
        onCloseAutoFocus={(event) => {
          if (!goToSolutions) return
          event.preventDefault()
          const target = document.getElementById("solucoes")
          if (!target) return
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
          target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
          target.setAttribute("tabindex", "-1")
          target.focus({ preventScroll: true })
          setGoToSolutions(false)
        }}
        className="overflow-hidden rounded-[1.75rem] outline-none sm:rounded-[2rem] border-0 bg-navy p-0 text-white shadow-[0_40px_120px_-30px] shadow-black/70 motion-reduce:animate-none max-sm:max-w-[calc(100%-1.5rem)] sm:max-w-xl"
      >
        <div aria-hidden="true" className="tm-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 size-56 rounded-full bg-brand-pink/30 blur-3xl"
        />

        <DialogClose
          className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow motion-reduce:transition-none"
          aria-label="Fechar"
        >
          <X className="size-5" />
        </DialogClose>

        <div className="relative grid items-center gap-3 p-5 pr-12 pt-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8 sm:pr-12">
          <div className="relative mx-auto size-16 shrink-0 sm:size-36">
            <Image src="/cacaco.webp" alt="" fill sizes="144px" className="object-contain" />
          </div>

          <div className="text-center sm:text-left">
            <p className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-ink">
              Oi, eu sou o Cacaco
            </p>
            <DialogTitle className="mt-3 text-balance text-xl font-black leading-tight tracking-tight sm:text-3xl">
              Você não dá conta sozinho.{" "}
              <span className="text-brand-yellow">Mas também não precisa de mais um funcionário.</span>
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm text-white/75 sm:text-base">
              A gente cria o sistema que faz o trabalho repetitivo por você.
            </DialogDescription>
          </div>
        </div>

        <div className="relative flex flex-col gap-2.5 px-5 pb-5 sm:flex-row sm:gap-3 sm:px-8 sm:pb-8">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full sm:flex-1 bg-brand-yellow px-6 font-bold text-ink hover:bg-brand-yellow/90"
          >
            <a href={welcomeWhatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <WhatsAppIcon />
              Falar no WhatsApp
            </a>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            className="h-12 rounded-full sm:flex-1 border-white/25 bg-transparent px-6 font-bold text-white hover:bg-white/10 hover:text-white"
            onClick={() => {
              setGoToSolutions(true)
              setOpen(false)
            }}
          >
            Ver soluções
            <ArrowDown className="size-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
