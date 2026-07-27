import type { ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3 | 4;

interface HeadingProps {
  level: HeadingLevel;
  children: ReactNode;
  className?: string;
  id?: string;
}

const styles: Record<HeadingLevel, string> = {
  1: "text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
  2: "text-2xl font-semibold tracking-tight sm:text-3xl",
  3: "text-lg font-semibold",
  4: "text-base font-semibold",
};

const tags: Record<HeadingLevel, "h1" | "h2" | "h3" | "h4"> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
};

export function Heading({ level, children, className, id }: HeadingProps) {
  const Tag = tags[level];
  const style = `${styles[level]} text-text-primary${className ? ` ${className}` : ""}`;

  return (
    <Tag id={id} className={style}>
      {children}
    </Tag>
  );
}
