import {
  AboutSection,
  CtaSection,
  Hero,
  Marquee,
  ProcessSection,
  ProjectsSection,
  SolutionsSection,
} from "@/features/landing"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <AboutSection />
      <SolutionsSection />
      <ProjectsSection />
      <ProcessSection />
      <CtaSection />
    </main>
  )
}
