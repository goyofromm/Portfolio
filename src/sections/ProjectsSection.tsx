"use client";

import { Container } from "@/components/atoms/Container";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { useTranslations } from "@/hooks/useTranslations";

export function ProjectsSection() {
  const t = useTranslations();

  return (
    <section id="projects" className="section-padding" aria-labelledby="projects-title">
      <Container>
        <SectionHeader id="projects-title" title={t.projects.title} subtitle={t.projects.subtitle} />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {t.projects.items.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              viewRepoLabel={t.projects.viewRepo}
              viewLiveLabel={t.projects.viewLive}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
