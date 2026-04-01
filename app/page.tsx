import { AchievementSection } from "@/components/achievement-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { PageShell } from "@/components/page-shell";
import { ProjectsSection } from "@/components/projects-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SkillsSection } from "@/components/skills-section";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <PageShell>
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <HeroSection />

          <div className="mt-12 space-y-10 pb-12 sm:mt-16 sm:space-y-12">
            <ScrollReveal id="experience">
              <ExperienceTimeline />
            </ScrollReveal>

            <ScrollReveal id="skills">
              <SkillsSection />
            </ScrollReveal>

            <ScrollReveal id="projects">
              <ProjectsSection />
            </ScrollReveal>

            <ScrollReveal id="achievement">
              <AchievementSection />
            </ScrollReveal>

            <ScrollReveal id="education">
              <EducationSection />
            </ScrollReveal>

            <ScrollReveal id="contact">
              <ContactSection />
            </ScrollReveal>
          </div>
          <Footer />
        </main>
      </PageShell>
    </>
  );
}
