"use client";

import { Container } from "@/components/atoms/Container";
import { TechGroupBlock } from "@/components/molecules/TechGroupBlock";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { useTranslations } from "@/hooks/useTranslations";

export function TechStackSection() {
  const t = useTranslations();

  return (
    <section id="tech" className="section-padding bg-bg-surface/40" aria-labelledby="tech-title">
      <Container>
        <SectionHeader id="tech-title" title={t.tech.title} subtitle={t.tech.subtitle} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.tech.groups.map((group) => (
            <TechGroupBlock key={group.category} group={group} />
          ))}
        </div>
      </Container>
    </section>
  );
}
