import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";

interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-8 space-y-2 sm:mb-10">
      <Heading level={2} id={id}>
        {title}
      </Heading>
      {subtitle ? <Text variant="secondary">{subtitle}</Text> : null}
    </header>
  );
}
