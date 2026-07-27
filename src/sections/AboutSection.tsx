"use client";

import { Card } from "@/components/atoms/Card";
import { Container } from "@/components/atoms/Container";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { useTranslations } from "@/hooks/useTranslations";

export function AboutSection() {
  const t = useTranslations();

  return (
    <section id="about" className="section-padding" aria-labelledby="about-title">
      <Container>
        <SectionHeader id="about-title" title={t.about.title} subtitle={t.about.subtitle} />
        <div className="grid gap-8 mb-8">
          <Text variant="secondary">{t.about.bio}</Text>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.facts.map((fact) => (
            <Card key={fact.label}>
              <Text variant="muted" className="mb-1">
                {fact.label}
              </Text>
              <Text variant="body" className="font-medium">
                {fact.value}
              </Text>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
