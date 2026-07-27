"use client";

import { Github } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Badge } from "@/components/atoms/Badge";
import { useTranslations } from "@/hooks/useTranslations";
import { SITE } from "@/lib/constants";

export function HeroSection() {
  const t = useTranslations();

  return (
    <section id="hero" className="section-padding pt-16 sm:pt-20 lg:pt-24" aria-labelledby="hero-heading">
      <Container>
        <Text variant="overline" className="mb-4">
          {t.hero.overline}
        </Text>
        <Heading level={1} id="hero-heading" className="mb-4 max-w-3xl">
          {SITE.name}
        </Heading>
        <Heading level={2} className="mb-6 max-w-3xl text-xl font-medium text-text-secondary sm:text-2xl">
          {t.hero.headline}
        </Heading>
        <Text variant="secondary" className="mb-8 max-w-2xl">
          {t.hero.subheadline}
        </Text>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button as="a" href="#projects">
            {t.hero.ctaProjects}
          </Button>
          <Button as="a" href={SITE.github} variant="secondary">
            <Github aria-hidden="true" className="h-4 w-4" />
            {t.hero.ctaGithub}
          </Button>
          <Button as="a" href="#contact" variant="secondary">
            {t.hero.ctaContact}
          </Button>
        </div>

        <Badge className="border-success/30 bg-success/10 text-success">{t.hero.availability}</Badge>
      </Container>
    </section>
  );
}
