"use client";

import type { ReactNode } from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";
import { Container } from "@/components/atoms/Container";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { useTranslations } from "@/hooks/useTranslations";
import { SITE } from "@/lib/constants";

interface ContactLinkProps {
  href: string;
  label: string;
  description: string;
  icon: ReactNode;
  primary?: boolean;
}

function ContactLink({ href, label, description, icon, primary = false }: ContactLinkProps) {
  return (
    <Card hoverable className={primary ? "border-accent/30" : undefined}>
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bg-surface-elevated text-accent">
          {icon}
        </span>
        <div>
          <Text variant="body" className="font-semibold">
            {label}
          </Text>
          <Text variant="muted">{description}</Text>
        </div>
      </div>
      <Button as="a" href={href} variant={primary ? "primary" : "secondary"} className="w-full sm:w-auto">
        {label}
      </Button>
    </Card>
  );
}

export function ContactSection() {
  const t = useTranslations();

  return (
    <section id="contact" className="section-padding" aria-labelledby="contact-title">
      <Container>
        <SectionHeader id="contact-title" title={t.contact.title} subtitle={t.contact.subtitle} />
        <Text variant="secondary" className="mb-8 max-w-2xl">
          {t.contact.priorityNote}
        </Text>

        <div className="grid gap-4 md:grid-cols-2">
          <ContactLink
            href={SITE.linkedin}
            label={t.contact.linkedin}
            description="Professional network"
            icon={<Linkedin aria-hidden="true" className="h-5 w-5" />}
            primary
          />
          <ContactLink
            href={SITE.whatsapp}
            label={t.contact.whatsapp}
            description="Direct message"
            icon={<MessageCircle aria-hidden="true" className="h-5 w-5" />}
            primary
          />
          <ContactLink
            href={`mailto:${SITE.email}`}
            label={t.contact.email}
            description={SITE.email}
            icon={<Mail aria-hidden="true" className="h-5 w-5" />}
          />
          <ContactLink
            href={SITE.github}
            label={t.contact.github}
            description="Open source work"
            icon={<Github aria-hidden="true" className="h-5 w-5" />}
          />
        </div>
      </Container>
    </section>
  );
}
