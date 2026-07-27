"use client";

import { ExternalLink, Github, BarChart3 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";
import { Container } from "@/components/atoms/Container";
import { Link } from "@/components/atoms/Link";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { githubManualStats } from "@/content/translations";
import { useTranslations } from "@/hooks/useTranslations";
import { SITE } from "@/lib/constants";
import type { GitHubApiResponse, GitHubRepo } from "@/lib/types";

interface GitHubPayload {
  profile: GitHubApiResponse;
  topLanguages: string[];
  featuredRepos: GitHubRepo[];
}

interface StatCardProps {
  label: string;
  value: number | string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <Text variant="muted" className="mb-1">
        {label}
      </Text>
      <p className="text-2xl font-semibold text-text-primary">{value}</p>
    </Card>
  );
}

export function GitHubSection() {
  const t = useTranslations();
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showManual, setShowManual] = useState(false);

  const loadGitHubData = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch("/api/github");

      if (!response.ok) {
        throw new Error("GitHub API failed");
      }

      const payload = (await response.json()) as GitHubPayload;
      setData(payload);
      setShowManual(false);
    } catch {
      setError(true);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGitHubData();
  }, [loadGitHubData]);

  const profileUrl = data?.profile.html_url ?? SITE.github;
  const usingManual = showManual || error || !data;

  const stats = usingManual
    ? [
        { label: t.github.publicRepos, value: githubManualStats.repos },
        { label: "Stars", value: githubManualStats.stars },
        { label: "Contributions", value: githubManualStats.contributions },
      ]
    : [
        { label: t.github.publicRepos, value: data.profile.public_repos },
        { label: t.github.followers, value: data.profile.followers },
        { label: t.github.following, value: data.profile.following },
      ];

  return (
    <section id="github" className="section-padding" aria-labelledby="github-title">
      <Container>
        <SectionHeader id="github-title" title={t.github.title} subtitle={t.github.subtitle} />

        {loading ? (
          <Text variant="muted">{t.github.loading}</Text>
        ) : null}

        {error && !showManual ? (
          <Text variant="muted" className="mb-6">
            {t.github.apiError}
          </Text>
        ) : null}

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>

        {!usingManual && data.topLanguages.length > 0 ? (
          <div className="mb-8">
            <Text variant="label" className="mb-3">
              {t.github.topLanguages}
            </Text>
            <ul className="flex flex-wrap gap-2">
              {data.topLanguages.map((language) => (
                <li key={language}>
                  <Badge>{language}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {!usingManual && data.featuredRepos.length > 0 ? (
          <div className="mb-8 grid gap-4 md:grid-cols-2">
            {data.featuredRepos.slice(0, 4).map((repo) => (
              <Card key={repo.name} hoverable>
                <div className="mb-2 flex items-start justify-between gap-3">
                  <Link href={repo.html_url} ariaLabel={`Repository: ${repo.name}`}>
                    {repo.name}
                  </Link>
                  {repo.language ? <Badge>{repo.language}</Badge> : null}
                </div>
                <Text variant="secondary" className="line-clamp-2">
                  {repo.description ?? "—"}
                </Text>
              </Card>
            ))}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button as="a" href={profileUrl}>
            <Github aria-hidden="true" className="h-4 w-4" />
            {t.github.viewProfile}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
          <Button variant="secondary" onClick={() => setShowManual(true)}>
            <BarChart3 aria-hidden="true" className="h-4 w-4" />
            {t.github.manualStats}
          </Button>
          {showManual ? (
            <Button variant="ghost" onClick={() => void loadGitHubData()}>
            {t.github.reloadLive}
          </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
