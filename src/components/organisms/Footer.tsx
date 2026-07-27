"use client";

import { ArrowUp } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { Link } from "@/components/atoms/Link";
import { Text } from "@/components/atoms/Text";
import { useTranslations } from "@/hooks/useTranslations";
import { SITE } from "@/lib/constants";

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-surface section-padding">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <Text variant="muted" as="p">
          © {year} {SITE.name} · {SITE.brand}
        </Text>
        <Text variant="muted" as="p">
          {t.footer.builtWith}
        </Text>
        <Link href="#hero" ariaLabel={t.footer.backToTop}>
          <ArrowUp aria-hidden="true" className="h-4 w-4" />
          {t.footer.backToTop}
        </Link>
      </Container>
    </footer>
  );
}
