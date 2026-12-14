const GITHUB_API = "https://api.github.com";
const USERNAME_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

interface GitHubRepositoryPayload {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: unknown;
  pushed_at: string | null;
  archived: boolean;
  fork: boolean;
}

export interface PublicRepository {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  topics: string[];
  lastUpdated: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isGitHubRepository(value: unknown): value is GitHubRepositoryPayload {
  if (
    !isRecord(value) ||
    typeof value.name !== "string" ||
    typeof value.html_url !== "string" ||
    (typeof value.description !== "string" && value.description !== null) ||
    (typeof value.language !== "string" && value.language !== null) ||
    (typeof value.pushed_at !== "string" && value.pushed_at !== null) ||
    typeof value.archived !== "boolean" ||
    typeof value.fork !== "boolean"
  ) {
    return false;
  }

  try {
    const url = new URL(value.html_url);
    return url.protocol === "https:" && url.hostname === "github.com";
  } catch {
    return false;
  }
}

export async function getRepositories(): Promise<PublicRepository[]> {
  const username = process.env.GITHUB_USERNAME;

  if (!username || !USERNAME_PATTERN.test(username)) {
    throw new Error("A valid GITHUB_USERNAME is required.");
  }

  const url = new URL(
    "/users/" + encodeURIComponent(username) + "/repos",
    GITHUB_API,
  );
  url.search = new URLSearchParams({
    sort: "pushed",
    direction: "desc",
    per_page: "100",
    type: "owner",
  }).toString();

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  const response = await fetch(url, {
    headers,
    next: { revalidate: 1800 },
  });

  if (!response.ok) {
    throw new Error(
      "GitHub API request failed with status " + response.status + ".",
    );
  }

  const payload: unknown = await response.json();

  if (!Array.isArray(payload)) {
    throw new Error("GitHub returned an invalid repository list.");
  }

  return payload
    .filter(isGitHubRepository)
    .filter((repository) => !repository.archived && !repository.fork)
    .map((repository) => ({
      name: repository.name,
      description: repository.description,
      url: repository.html_url,
      language: repository.language,
      topics: Array.isArray(repository.topics)
        ? repository.topics.filter(
            (topic): topic is string => typeof topic === "string",
          )
        : [],
      lastUpdated: repository.pushed_at,
    }));
}
