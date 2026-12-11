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
  /** Sem link público ainda: o card leva ao WhatsApp para pedir uma demo. */
  href?: string
  domain: string
  media: ProjectMedia
}
