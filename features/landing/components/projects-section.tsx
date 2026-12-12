import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

import { projects } from "../projects"
import { ProjectPreview } from "./project-preview"
import { SectionHeading } from "./section-heading"

export function ProjectsSection() {
  return (
    <section id="projetos" className="scroll-mt-20 bg-background px-6 py-24 text-foreground">
      <div className="mx-auto max-w-[88rem]">
        <SectionHeading eyebrow="Projetos" title="Rodando de verdade, com operação real." />

        <div className="flex flex-col gap-20 lg:gap-28">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1
            return (
              <article
                key={project.id}
                aria-labelledby={`${project.id}-title`}
                className={cn(
                  "grid items-center gap-8 lg:gap-14",
                  flipped ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]" : "lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]",
                )}
              >
                <Reveal className={cn(flipped && "lg:order-2")}>
                  <div className="rounded-3xl shadow-[0_40px_100px_-40px] shadow-navy/60">
                    <ProjectPreview
                      name={project.name}
                      webmSrc={project.media.webm}
                      mp4Src={project.media.mp4}
                      posterSrc={project.media.poster}
                      posterAvifSrc={project.media.posterAvif}
                    />
                  </div>
                </Reveal>

                <Reveal delay={120} className={cn(flipped && "lg:order-1")}>
                  <p className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                    {project.tagline}
                  </p>
                  <h3 id={`${project.id}-title`} className="mt-4 font-sans text-4xl font-black tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-8 text-muted-foreground">{project.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Button asChild size="lg" className="h-12 rounded-full px-6 font-bold">
                      <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Ver projeto ${project.name} (abre em nova aba)`}>
                        Ver projeto
                        <ArrowUpRight className="size-5" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-12 rounded-full border-2 border-foreground/15 px-6 font-bold"
                    >
                      <a
                        href={whatsappLink(project.whatsapp.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.whatsapp.label}: falar sobre o ${project.name} no WhatsApp`}
                      >
                        <WhatsAppIcon />
                        {project.whatsapp.label}
                      </a>
                    </Button>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
