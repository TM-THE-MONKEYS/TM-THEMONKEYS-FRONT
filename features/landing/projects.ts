import type { Project } from "./types"

export const projects: Project[] = [
  {
    id: "no-trecho",
    name: "No Trecho",
    tagline: "Sistema para transportadoras",
    description: "Frota, fretes e financeiro num painel só. Você vê quem está rodando, quem parou e quanto sobrou de cada viagem.",
    highlights: ["Caminhões agora", "Margem por frete", "Financeiro do mês"],
    href: "https://tm-transportadora.vercel.app/",
    whatsapp: {
      label: "Quero ver uma demo",
      message: "Olá, The Monkeys! Vi o No Trecho no site e quero ver uma demonstração para a minha transportadora.",
    },
    media: {
      webm: "/projects/no-trecho.webm",
      mp4: "/projects/no-trecho.mp4",
      poster: "/projects/no-trecho.webp",
      posterAvif: "/projects/no-trecho.avif",
    },
  },
  {
    id: "majestade",
    name: "Majestade Personalizados",
    tagline: "Site de brindes corporativos",
    description: "Catálogo em foto, cara da marca e caminho curto até o orçamento.",
    highlights: ["Catálogo visual", "Orçamento no WhatsApp", "Feito sob medida"],
    href: "https://majestadepersonalizados.com.br",
    whatsapp: {
      label: "Quero um site assim",
      message: "Olá, The Monkeys! Vi o site da Majestade Personalizados e quero um site assim para a minha empresa.",
    },
    media: {
      webm: "/projects/majestade.webm",
      mp4: "/projects/majestade.mp4",
      poster: "/projects/majestade.webp",
      posterAvif: "/projects/majestade.avif",
    },
  },
]
