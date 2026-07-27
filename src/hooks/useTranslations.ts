"use client";

import { translations } from "@/content/translations";
import { useLocale } from "@/providers/LocaleProvider";
import type { Translations } from "@/lib/types";

export function useTranslations(): Translations {
  const { locale } = useLocale();
  return translations[locale];
}
