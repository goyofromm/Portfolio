"use client";

import { Button } from "@/components/atoms/Button";
import { useLocale } from "@/providers/LocaleProvider";
import { useTranslations } from "@/hooks/useTranslations";
import { cn } from "@/lib/utils";

export function LangSwitcher() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();

  return (
    <div
      role="group"
      aria-label={t.lang.switch}
      className="inline-flex rounded-xl border border-border bg-bg-surface-elevated p-1"
    >
      {(["en", "es"] as const).map((code) => (
        <Button
          key={code}
          variant="ghost"
          ariaLabel={`${t.lang.switch}: ${code.toUpperCase()}`}
          onClick={() => setLocale(code)}
          className={cn(
            "min-h-9 min-w-11 rounded-lg px-3 py-1.5 text-xs font-semibold uppercase",
            locale === code && "bg-bg-surface text-accent shadow-sm",
          )}
        >
          {code}
        </Button>
      ))}
    </div>
  );
}
