import {
  AboutSection,
  CtaSection,
  Hero,
  Marquee,
  ProcessSection,
  ProjectsSection,
  SolutionsSection,
  WelcomePopup,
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
      <WelcomePopup />
    </main>
  )
}
