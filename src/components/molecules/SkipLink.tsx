"use client";

import { useTranslations } from "@/hooks/useTranslations";

export function SkipLink() {
  const t = useTranslations();

  return (
    <a
      href="#hero"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
    >
      {t.skipLink}
    </a>
  );
}
