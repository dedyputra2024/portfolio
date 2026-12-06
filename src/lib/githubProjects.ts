import { PROJECTS, type Project } from "@/data/portfolioData";

interface GitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  updated_at: string;
}

const GITHUB_USERNAME = process.env.GITHUB_USERNAME?.trim() || "dedyputra2024";
const PORTFOLIO_TOPIC = process.env.GITHUB_PORTFOLIO_TOPIC?.trim() || "portfolio";

function inferCategory(topics: string[], language: string | null): string {
  const lower = topics.map((t) => t.toLowerCase());
  if (lower.some((t) => ["ai", "rag", "graph-rag", "multi-agent", "llm", "langgraph"].includes(t))) {
    return "AI Systems";
  }
  if (lower.some((t) => ["data-lakehouse", "duckdb", "apache-parquet", "data-engineering"].includes(t))) {
    return "Data";
  }
  if (lower.some((t) => ["paper-notes", "reading-notes", "open-source"].includes(t))) {
    return "Open Source";
  }
  if (language === "Python") return "Data";
  return "Web Apps";
}

function formatRepoTitle(name: string): string {
  return name
    .split(/[-_]+/)
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

export async function getPortfolioProjects(): Promise<Project[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "dedy-portfolio-sync",
    };
    if (process.env.GITHUB_TOKEN?.trim()) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return PROJECTS;
    }

    const repos = (await res.json()) as GitHubRepo[];
    const tagged = repos.filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        Array.isArray(r.topics) &&
        r.topics.map((t) => t.toLowerCase()).includes(PORTFOLIO_TOPIC.toLowerCase())
    );

    if (tagged.length === 0) {
      return PROJECTS;
    }

    const staticByRepo = new Map<string, Project>();
    for (const p of PROJECTS) {
      if (p.githubUrl) {
        const repoSlug = p.githubUrl.split("/").pop()?.toLowerCase();
        if (repoSlug) staticByRepo.set(repoSlug, p);
      }
    }

    const syncedProjects: Project[] = tagged.map((repo) => {
      const existing = staticByRepo.get(repo.name.toLowerCase());
      const cleanTopics = (repo.topics || []).filter(
        (t) => t.toLowerCase() !== PORTFOLIO_TOPIC.toLowerCase()
      );
      const demoUrl = repo.homepage?.trim()
        ? repo.homepage.trim().startsWith("http")
          ? repo.homepage.trim()
          : `https://${repo.homepage.trim()}`
        : existing?.demoUrl;

      if (existing) {
        return {
          ...existing,
          description: repo.description?.trim() || existing.description,
          demoUrl,
        };
      }

      return {
        id: repo.name,
        title: formatRepoTitle(repo.name),
        category: inferCategory(cleanTopics, repo.language),
        description:
          repo.description?.trim() ||
          `Open-source project built with ${repo.language || "modern web technologies"}.`,
        technologies:
          cleanTopics.length > 0
            ? cleanTopics.slice(0, 4)
            : repo.language
              ? [repo.language]
              : ["GitHub"],
        githubUrl: repo.html_url,
        demoUrl,
        featured: true,
      };
    });

    // Keep static curated projects that aren't tagged yet so none disappear
    const syncedIds = new Set(syncedProjects.map((p) => p.id.toLowerCase()));
    const remainingStatic = PROJECTS.filter((p) => {
      const slug = p.githubUrl?.split("/").pop()?.toLowerCase() || p.id.toLowerCase();
      return !syncedIds.has(slug) && !syncedIds.has(p.id.toLowerCase());
    });

    return [...syncedProjects, ...remainingStatic];
  } catch {
    return PROJECTS;
  }
}
