import { Badge } from "@/components/atoms/Badge";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import type { ExperienceItem } from "@/lib/types";

interface TimelineItemProps {
  item: ExperienceItem;
}

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <article className="relative border-l border-border pl-6 pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg-primary"
      />
      <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <Heading level={3}>{item.role}</Heading>
        <Text variant="muted" as="span">
          {item.period}
        </Text>
      </div>
      <Text variant="label" className="mb-2">
        {item.company}
      </Text>
      <Text variant="secondary" className="mb-4">
        {item.description}
      </Text>
      <ul className="mb-4 list-disc space-y-2 pl-5 text-text-secondary">
        {item.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2" aria-label="Role stack">
        {item.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
