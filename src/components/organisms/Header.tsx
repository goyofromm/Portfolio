"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { LangSwitcher } from "@/components/molecules/LangSwitcher";
import { ThemeToggle } from "@/components/molecules/ThemeToggle";
import { useTranslations } from "@/hooks/useTranslations";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionElements = t.nav
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (sectionElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.4, 0.7],
      },
    );

    sectionElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [t.nav]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-surface/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#hero"
          className="text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
        >
          {SITE.brand}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-accent",
                activeSection === item.id && "text-accent underline decoration-accent underline-offset-8",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher />
          <ThemeToggle />
          <Button
            variant="ghost"
            ariaLabel={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="min-h-11 min-w-11 px-3 lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </Button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-border bg-bg-surface px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {t.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-text-secondary hover:bg-bg-surface-elevated hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
