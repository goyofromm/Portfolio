export type Locale = "en" | "es";

export interface NavItem {
  id: string;
  label: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface GitHubManualStats {
  repos: number;
  stars: number;
  contributions: string;
}

export interface Translations {
  nav: NavItem[];
  hero: {
    overline: string;
    headline: string;
    subheadline: string;
    ctaProjects: string;
    ctaGithub: string;
    ctaContact: string;
    availability: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    facts: AboutFact[];
  };
  experience: {
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  projects: {
    title: string;
    subtitle: string;
    viewRepo: string;
    viewLive: string;
    items: ProjectItem[];
  };
  github: {
    title: string;
    subtitle: string;
    repos: string;
    followers: string;
    following: string;
    publicRepos: string;
    topLanguages: string;
    viewProfile: string;
    manualStats: string;
    reloadLive: string;
    apiError: string;
    loading: string;
  };
  tech: {
    title: string;
    subtitle: string;
    groups: TechGroup[];
  };
  contact: {
    title: string;
    subtitle: string;
    linkedin: string;
    whatsapp: string;
    email: string;
    github: string;
    priorityNote: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  lang: {
    switch: string;
  };
  skipLink: string;
}

export interface GitHubApiResponse {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}

export interface GitHubRepo {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  description: string | null;
}
