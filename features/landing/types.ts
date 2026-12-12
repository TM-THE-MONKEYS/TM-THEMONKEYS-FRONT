export type ProjectMedia = {
  webm: string
  mp4: string
  poster: string
  posterAvif?: string
}

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  highlights: string[]
  /** Link do sistema ou site no ar (botão "Ver projeto"). */
  href: string
  /** Botão de WhatsApp do card: texto do botão e mensagem pré-preenchida. */
  whatsapp: { label: string; message: string }
  media: ProjectMedia
}
