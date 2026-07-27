import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { SkipLink } from "@/components/molecules/SkipLink";
import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { GitHubSection } from "@/sections/GitHubSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { TechStackSection } from "@/sections/TechStackSection";
import { SITE } from "@/lib/constants";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: SITE.brand,
  jobTitle: SITE.title,
  email: SITE.email,
  url: SITE.linkedin,
  sameAs: [SITE.github, SITE.linkedin],
};

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <GitHubSection />
        <TechStackSection />
        <ContactSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
