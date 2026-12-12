import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  subtitle?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left", className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-14 max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
      <h2 className="text-balance font-sans text-4xl font-black tracking-tight sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-5 text-lg leading-8 text-muted-foreground">{subtitle}</p> : null}
    </Reveal>
  )
}
