import { NextResponse } from "next/server";
import type { GitHubApiResponse, GitHubRepo } from "@/lib/types";
import { SITE } from "@/lib/constants";

export const revalidate = 3600;

interface GitHubPayload {
  profile: GitHubApiResponse;
  topLanguages: string[];
  featuredRepos: GitHubRepo[];
}

async function fetchGitHub<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "goyofromm-Portfolio",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function extractTopLanguages(repos: GitHubRepo[]): string[] {
  const counts = new Map<string, number>();

  repos.forEach((repo) => {
    if (!repo.language) {
      return;
    }

    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  });

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([language]) => language);
}

export async function GET() {
  const username = SITE.githubUsername;

  const [profile, repos] = await Promise.all([
    fetchGitHub<GitHubApiResponse>(`https://api.github.com/users/${username}`),
    fetchGitHub<GitHubRepo[]>(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
    ),
  ]);

  if (!profile) {
    return NextResponse.json({ error: "Unable to fetch GitHub profile" }, { status: 502 });
  }

  const payload: GitHubPayload = {
    profile,
    topLanguages: repos ? extractTopLanguages(repos) : [],
    featuredRepos: repos ?? [],
  };

  return NextResponse.json(payload);
}
