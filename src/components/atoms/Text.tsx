import { cn } from "@/lib/utils";

type TextVariant = "body" | "secondary" | "muted" | "label" | "overline";

interface TextProps {
  variant?: TextVariant;
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "div";
}

const variants: Record<TextVariant, string> = {
  body: "text-base leading-relaxed text-text-primary",
  secondary: "text-base leading-relaxed text-text-secondary",
  muted: "text-sm leading-relaxed text-text-muted",
  label: "text-sm font-medium text-text-secondary",
  overline: "text-xs font-semibold uppercase tracking-widest text-accent",
};

export function Text({
  variant = "body",
  children,
  className,
  as: Tag = "p",
}: TextProps) {
  return <Tag className={cn(variants[variant], className)}>{children}</Tag>;
}
