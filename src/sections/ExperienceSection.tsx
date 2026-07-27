"use client";

import { Container } from "@/components/atoms/Container";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { TimelineItem } from "@/components/molecules/TimelineItem";
import { useTranslations } from "@/hooks/useTranslations";

export function ExperienceSection() {
  const t = useTranslations();

  return (
    <section id="experience" className="section-padding bg-bg-surface/40" aria-labelledby="experience-title">
      <Container>
        <SectionHeader
          id="experience-title"
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />
        <div>
          {t.experience.items.map((item) => (
            <TimelineItem key={`${item.company}-${item.period}`} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
