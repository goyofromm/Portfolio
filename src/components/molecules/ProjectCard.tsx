import { Badge } from "@/components/atoms/Badge";
import { Card } from "@/components/atoms/Card";
import { Heading } from "@/components/atoms/Heading";
import { Link } from "@/components/atoms/Link";
import { Text } from "@/components/atoms/Text";
import type { ProjectItem } from "@/lib/types";

interface ProjectCardProps {
  project: ProjectItem;
  viewRepoLabel: string;
  viewLiveLabel: string;
}

export function ProjectCard({ project, viewRepoLabel, viewLiveLabel }: ProjectCardProps) {
  return (
    <Card hoverable className="flex h-full flex-col">
      <Heading level={3} className="mb-2">
        {project.title}
      </Heading>
      <Text variant="secondary" className="mb-4 flex-1">
        {project.description}
      </Text>
      <ul className="mb-5 flex flex-wrap gap-2" aria-label="Project stack">
        {project.stack.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-4">
        <Link href={project.repoUrl} ariaLabel={`${viewRepoLabel}: ${project.title}`}>
          {viewRepoLabel}
        </Link>
        {project.liveUrl ? (
          <Link href={project.liveUrl} ariaLabel={`${viewLiveLabel}: ${project.title}`}>
            {viewLiveLabel}
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
