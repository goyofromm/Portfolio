"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { useTheme } from "@/providers/ThemeProvider";
import { useTranslations } from "@/hooks/useTranslations";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations();

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      ariaLabel={t.theme.toggle}
      onClick={toggleTheme}
      className="min-h-11 min-w-11 px-3"
    >
      {isDark ? (
        <Sun aria-hidden="true" className="h-5 w-5" />
      ) : (
        <Moon aria-hidden="true" className="h-5 w-5" />
      )}
      <span className="sr-only">{t.theme.toggle}</span>
    </Button>
  );
}
