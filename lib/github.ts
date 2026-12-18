import {
  detectTechnologies,
  summarizeReadme,
  type DetectedTechnology,
  type TechnologyFile,
} from "@/lib/technology-detector";

const GITHUB_API = "https://api.github.com";
const USERNAME_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const CACHE_SECONDS = 600;
const MAX_INSPECTED_FILES = 12;

interface GitHubRepositoryPayload {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: unknown;
  pushed_at: string | null;
  updated_at?: string | null;
  default_branch?: string;
  archived: boolean;
  fork: boolean;
}

interface GitHubContentEntry {
  name: string;
  type: "file" | "dir";
  size?: number;
}

export interface PublicRepository {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  topics: string[];
  lastUpdated: string | null;
  updatedAt: string | null;
  defaultBranch: string | null;
}

export interface EnrichedRepository extends PublicRepository {
  githubDescription: string | null;
  languages: string[];
  technologies: DetectedTechnology[];
  readmeSummary: string | null;
  monorepoDetected: boolean;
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
    (value.updated_at !== undefined &&
      typeof value.updated_at !== "string" &&
      value.updated_at !== null) ||
    (value.default_branch !== undefined &&
      typeof value.default_branch !== "string") ||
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

function getGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;

  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

function githubFetch(url: string) {
  return fetch(url, {
    headers: getGitHubHeaders(),
    next: { revalidate: CACHE_SECONDS },
  });
}

export async function getRepositories(): Promise<PublicRepository[]> {
  const username = process.env.GITHUB_USERNAME;

  if (!username || !USERNAME_PATTERN.test(username)) {
    throw new Error("A valid GITHUB_USERNAME is required.");
  }

  const url = new URL(
    `/users/${encodeURIComponent(username)}/repos`,
    GITHUB_API,
  );
  url.search = new URLSearchParams({
    sort: "pushed",
    direction: "desc",
    per_page: "100",
    type: "owner",
  }).toString();

  const response = await githubFetch(url.toString());
  if (!response.ok) {
    throw new Error(`GitHub API request failed with status ${response.status}.`);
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
      // Keep pushed_at as the activity/sorting date used by the existing UI.
      lastUpdated: repository.pushed_at,
      updatedAt: repository.updated_at ?? null,
      defaultBranch: repository.default_branch ?? null,
    }));
}

async function getOptionalJson(url: string): Promise<unknown | null> {
  try {
    const response = await githubFetch(url);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function parseContentEntries(value: unknown): GitHubContentEntry[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (
      !isRecord(entry) ||
      typeof entry.name !== "string" ||
      (entry.type !== "file" && entry.type !== "dir")
    ) {
      return [];
    }
    return [{
      name: entry.name,
      type: entry.type,
      size: typeof entry.size === "number" ? entry.size : undefined,
    }];
  });
}

const FILE_PRIORITY = [
  "package.json",
  "tsconfig.json",
  "readme.md",
  "requirements.txt",
  "pyproject.toml",
  "pipfile",
  "composer.json",
  "go.mod",
  "cargo.toml",
  "pubspec.yaml",
  "next.config.js",
  "next.config.mjs",
  "next.config.cjs",
  "next.config.ts",
  "vite.config.js",
  "vite.config.mjs",
  "vite.config.cjs",
  "vite.config.ts",
  "tailwind.config.js",
  "tailwind.config.mjs",
  "tailwind.config.cjs",
  "tailwind.config.ts",
  "dockerfile",
  "docker-compose.yml",
  "docker-compose.yaml",
  "compose.yaml",
  "compose.yml",
  "app.json",
  "app.config.js",
  "app.config.ts",
  "eas.json",
];

function selectInspectableFiles(entries: GitHubContentEntry[]) {
  const rootFiles = entries.filter((entry) => entry.type === "file");
  return FILE_PRIORITY.flatMap((priorityName) => {
    const match = rootFiles.find(
      (entry) => entry.name.toLowerCase() === priorityName,
    );
    return match ? [match] : [];
  }).slice(0, MAX_INSPECTED_FILES);
}

async function getFileContent(
  apiBase: string,
  branch: string | null,
  entry: GitHubContentEntry,
): Promise<TechnologyFile | null> {
  if (entry.size !== undefined && entry.size > 1_000_000) return null;

  const url = new URL(
    `${apiBase}/contents/${encodeURIComponent(entry.name)}`,
    GITHUB_API,
  );
  if (branch) url.searchParams.set("ref", branch);

  const payload = await getOptionalJson(url.toString());
  if (
    !isRecord(payload) ||
    payload.encoding !== "base64" ||
    typeof payload.content !== "string"
  ) {
    return null;
  }

  try {
    return {
      name: entry.name,
      content: Buffer.from(payload.content.replace(/\s/g, ""), "base64").toString("utf8"),
    };
  } catch {
    return null;
  }
}

function hasWorkspaceConfiguration(files: TechnologyFile[]) {
  const packageManifest = files.find(
    (file) => file.name.toLowerCase() === "package.json",
  );
  if (!packageManifest) return false;

  try {
    const manifest: unknown = JSON.parse(packageManifest.content);
    if (!isRecord(manifest)) return false;
    const workspaces = manifest.workspaces;
    return (
      Array.isArray(workspaces) ||
      (isRecord(workspaces) && Array.isArray(workspaces.packages))
    );
  } catch {
    return false;
  }
}

export async function enrichRepository(
  repository: PublicRepository,
): Promise<EnrichedRepository> {
  const fallbackLanguages = repository.language ? [repository.language] : [];
  const fallback: EnrichedRepository = {
    ...repository,
    githubDescription: repository.description,
    languages: fallbackLanguages,
    technologies: detectTechnologies({
      languages: fallbackLanguages,
      topics: repository.topics,
      files: [],
    }),
    readmeSummary: null,
    monorepoDetected: false,
  };

  try {
    const repositoryUrl = new URL(repository.url);
    const [owner, repoName] = repositoryUrl.pathname.split("/").filter(Boolean);
    if (!owner || !repoName) return fallback;

    const apiBase = `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`;
    const rootUrl = new URL(`${apiBase}/contents`, GITHUB_API);
    if (repository.defaultBranch) {
      rootUrl.searchParams.set("ref", repository.defaultBranch);
    }

    const [languagePayload, rootPayload] = await Promise.all([
      getOptionalJson(new URL(`${apiBase}/languages`, GITHUB_API).toString()),
      getOptionalJson(rootUrl.toString()),
    ]);

    const languageStats = isRecord(languagePayload) ? languagePayload : {};
    const languages = Object.entries(languageStats)
      .filter((entry): entry is [string, number] =>
        typeof entry[1] === "number" && Number.isFinite(entry[1]),
      )
      .sort((first, second) => second[1] - first[1])
      .map(([language]) => language);
    const resolvedLanguages = languages.length > 0 ? languages : fallbackLanguages;
    const rootEntries = parseContentEntries(rootPayload);
    const inspectedEntries = selectInspectableFiles(rootEntries);
    const files = (
      await Promise.all(
        inspectedEntries.map((entry) =>
          getFileContent(apiBase, repository.defaultBranch, entry),
        ),
      )
    ).filter((file): file is TechnologyFile => file !== null);

    const monorepoDetected =
      rootEntries.some(
        (entry) =>
          entry.type === "dir" && ["apps", "packages"].includes(entry.name.toLowerCase()),
      ) || hasWorkspaceConfiguration(files);
    const readme = files.find((file) => file.name.toLowerCase() === "readme.md");
    const readmeSummary = readme ? summarizeReadme(readme.content) : null;

    return {
      ...repository,
      description: readmeSummary ?? repository.description,
      githubDescription: repository.description,
      languages: resolvedLanguages,
      technologies: detectTechnologies({
        languages: resolvedLanguages,
        topics: repository.topics,
        files,
      }),
      readmeSummary,
      monorepoDetected,
    };
  } catch {
    // Supplementary metadata is optional; keep the repository card available.
    return fallback;
  }
}
