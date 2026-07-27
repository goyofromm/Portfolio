import { Badge } from "@/components/atoms/Badge";
import { Heading } from "@/components/atoms/Heading";
import type { TechGroup } from "@/lib/types";

interface TechGroupBlockProps {
  group: TechGroup;
}

export function TechGroupBlock({ group }: TechGroupBlockProps) {
  return (
    <div>
      <Heading level={4} className="mb-3 text-text-secondary">
        {group.category}
      </Heading>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
