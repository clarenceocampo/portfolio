
const GITHUB_API = "https://api.github.com";

interface GitHubRepository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  pushed_at: string | null;
  private: boolean;
  archived: boolean;
  fork: boolean;
}

export async function getRepositories() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    throw new Error("GITHUB_TOKEN is missing from environment variables.");
  }

  const response = await fetch(
    `${GITHUB_API}/user/repos?sort=pushed&direction=desc&per_page=100&type=owner`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: {
        revalidate: 1800,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const repositories: GitHubRepository[] = await response.json();

  return repositories
    .filter((repo) => !repo.private && !repo.archived && !repo.fork)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      topics: repo.topics ?? [],
      lastUpdated: repo.pushed_at,
    }));
}
