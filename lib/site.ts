export const siteUrl = "https://www.themonkeys.com.br"

/** WhatsApp oficial da The Monkeys (final 6802). */
export const whatsappNumber = "5551991336802"

/** Monta o link do WhatsApp oficial com a mensagem já preenchida. */
export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const whatsappHref = whatsappLink(
  "Olá, The Monkeys! Quero conversar sobre um sistema sob medida para a minha operação.",
)

export const contactEmail = "themonkeyssuporte@gmail.com"

export const instagramHref = "https://www.instagram.com/themonkeysco/"

export const lastUpdated = "9 de junho de 2026"

export const siteConfig = {
  name: "The Monkeys",
  slogan: "Sistemas sob medida para quem cansou de planilha.",
  description:
    "A The Monkeys constrói sistemas de gestão (SaaS) e automações sob medida para pequenas e médias empresas que ainda dependem de planilha, WhatsApp e controle manual para operar.",
}

export const navLinks = [
  { label: "Quem somos", href: "/#quem-somos" },
  { label: "Soluções", href: "/#solucoes" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Como funciona", href: "/#diferenciais" },
  { label: "Contato", href: "/#contato" },
]

export const legalLinks = [
  { label: "Privacidade", href: "/privacy" },
  { label: "Termos de uso", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
]

