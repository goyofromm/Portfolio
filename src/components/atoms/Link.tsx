import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function Link({ href, children, className, external, ariaLabel }: LinkProps) {
  const isExternal = external ?? href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-1.5 text-accent underline-offset-4 transition-colors duration-200 hover:text-accent-hover hover:underline focus-visible:outline-offset-2",
        className,
      )}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {isExternal ? <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /> : null}
    </a>
  );
}
