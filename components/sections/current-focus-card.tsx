"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Code2 } from "@/components/icons";
import { TiltCard } from "@/components/TiltCard";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { CURRENT_FOCUS } from "@/data/portfolio";

type RemoteProjectStatus =
  | "active"
  | "completed"
  | "exploring"
  | "configuration-error"
  | "error";

type ProjectStatus = RemoteProjectStatus | "loading";

interface GitHubProject {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  topics: string[];
  lastUpdated: string | null;
}

interface GitHubProjectResponse {
  success: boolean;
  status: RemoteProjectStatus;
  project: GitHubProject | null;
  message: string | null;
}

const TECHNOLOGY_LABELS: Record<string, string> = {
  next: "Next.js",
  nextjs: "Next.js",
  react: "React",
  typescript: "TypeScript",
  ts: "TypeScript",
  javascript: "JavaScript",
  js: "JavaScript",
  postgresql: "PostgreSQL",
  postgres: "PostgreSQL",
  tailwind: "Tailwind CSS",
  tailwindcss: "Tailwind CSS",
  node: "Node.js",
  nodejs: "Node.js",
  express: "Express",
  expressjs: "Express",
  mongodb: "MongoDB",
  mongo: "MongoDB",
  prisma: "Prisma",
  docker: "Docker",
};

const PROJECT_STATUS_PRESENTATION: Record<
  ProjectStatus,
  { heading: string; badge: string }
> = {
  active: { heading: "Currently working on", badge: "In Development" },
  completed: { heading: "Recent project", badge: "Completed" },
  exploring: { heading: "Currently exploring", badge: "Exploring" },
  loading: { heading: "Loading project", badge: "Loading" },
  error: { heading: "Project status unavailable", badge: "Unavailable" },
  "configuration-error": {
    heading: "Project status unavailable",
    badge: "Unavailable",
  },
};

function normalizeTechnology(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getTechnologyLabels(project: GitHubProject) {
  const technologies: string[] = [];
  const seen = new Set<string>();

  const addTechnology = (value: string | null) => {
    if (!value) return;

    const normalizedValue = normalizeTechnology(value);
    const label = TECHNOLOGY_LABELS[normalizedValue] ?? value;
    const normalizedLabel = normalizeTechnology(label);

    if (seen.has(normalizedLabel)) return;

    seen.add(normalizedLabel);
    technologies.push(label);
  };

  addTechnology(project.language);

  for (const topic of project.topics) {
    const label = TECHNOLOGY_LABELS[normalizeTechnology(topic)];
    if (label) addTechnology(label);
  }

  return technologies.slice(0, 3);
}

function formatActivityDate(date: string | null) {
  if (!date) return "Not available";

  const activityDate = new Date(date);
  if (Number.isNaN(activityDate.getTime())) return "Not available";

  const elapsedDays = Math.floor(
    (Date.now() - activityDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (elapsedDays <= 0) return "Today";
  if (elapsedDays === 1) return "Yesterday";
  if (elapsedDays < 30) return `${elapsedDays} days ago`;

  return activityDate.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRemoteProjectStatus(value: unknown): value is RemoteProjectStatus {
  return (
    value === "active" ||
    value === "completed" ||
    value === "exploring" ||
    value === "configuration-error" ||
    value === "error"
  );
}

function parseProject(value: unknown): GitHubProject | null {
  if (!isRecord(value)) return null;
  if (typeof value.name !== "string" || typeof value.url !== "string") {
    return null;
  }

  return {
    name: value.name,
    description: typeof value.description === "string" ? value.description : null,
    url: value.url,
    language: typeof value.language === "string" ? value.language : null,
    topics: Array.isArray(value.topics)
      ? value.topics.filter((topic): topic is string => typeof topic === "string")
      : [],
    lastUpdated:
      typeof value.lastUpdated === "string" ? value.lastUpdated : null,
  };
}

function parseResponse(value: unknown): GitHubProjectResponse {
  if (!isRecord(value)) {
    return {
      success: false,
      status: "error",
      project: null,
      message: "Unexpected GitHub response.",
    };
  }

  const status = isRemoteProjectStatus(value.status) ? value.status : "error";
  const project =
    status === "active" || status === "completed"
      ? parseProject(value.project)
      : null;

  if ((status === "active" || status === "completed") && !project) {
    return {
      success: false,
      status: "error",
      project: null,
      message: "GitHub returned an invalid project.",
    };
  }

  return {
    success: value.success === true,
    status,
    project,
    message: typeof value.message === "string" ? value.message : null,
  };
}

export function CurrentFocusCard() {
  const [response, setResponse] = useState<GitHubProjectResponse | null>(null);

  useEffect(() => {
    let isCurrent = true;

    fetch("/api/github")
      .then(async (result) => {
        if (!result.ok) throw new Error("GitHub project request failed.");
        return parseResponse(await result.json());
      })
      .then((data) => {
        if (isCurrent) setResponse(data);
      })
      .catch(() => {
        if (isCurrent) {
          setResponse({
            success: false,
            status: "error",
            project: null,
            message: "Unable to retrieve GitHub project information.",
          });
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const status: ProjectStatus = response?.status ?? "loading";
  const project = response?.project;
  const presentation = PROJECT_STATUS_PRESENTATION[status];
  const isActive = status === "active";
  const isCompleted = status === "completed";
  const isUnavailable = status === "error" || status === "configuration-error";

  const title =
    project?.name ??
    (status === "loading"
      ? "Loading project"
      : status === "exploring"
        ? "Exploring new projects"
        : status === "configuration-error"
          ? "Project configuration needs attention"
          : CURRENT_FOCUS.title);

  const description =
    project?.description ??
    (status === "loading"
      ? "Checking GitHub for the current project."
      : status === "exploring"
        ? response?.message ?? "Currently exploring new ideas and projects."
        : status === "configuration-error"
          ? response?.message ??
            "Add exactly one portfolio-active or portfolio-completed repository topic."
          : CURRENT_FOCUS.description);

  const technologyLabels = project
    ? getTechnologyLabels(project)
    : status === "loading"
      ? ["Loading technology details"]
      : status === "configuration-error"
        ? ["Configuration required"]
        : isUnavailable
          ? [CURRENT_FOCUS.details[0].value]
          : ["No featured project selected"];

  const activityLabel = project
    ? formatActivityDate(project.lastUpdated)
    : status === "loading"
      ? "Checking GitHub"
      : "Not available";

  return (
    <Card
      variant="elevated"
      className="hero-reveal hero-reveal--right relative overflow-hidden border-primary/30 bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-lg"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-primary"
      />
      <TiltCard className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-start justify-between gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <Code2
              className="w-4 h-4 text-primary shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm md:text-label-md text-primary uppercase tracking-wider">
              {presentation.heading}
            </span>
          </div>
          <Chip
            variant={isActive ? "success" : "neutral"}
            className={`${isActive ? "gap-1.5" : ""} ${
              isCompleted
                ? "text-primary border-primary/30"
                : isUnavailable
                  ? "text-error border-error/30"
                  : ""
            }`}
          >
            {isActive && (
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-700/60 dark:bg-emerald-400/60 motion-reduce:hidden animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-700 dark:bg-emerald-400" />
              </span>
            )}
            {presentation.badge}
          </Chip>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-title-lg text-on-surface text-balance">
            {title}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {description}
          </p>
        </div>

        <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-md sm:flex-row sm:items-end sm:justify-between sm:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm min-w-0">
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">
              Technologies
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {technologyLabels.map((technology, index) => (
                <Chip
                  key={technology}
                  variant={index === 0 ? "primary-tint" : "neutral"}
                >
                  {technology}
                </Chip>
              ))}
            </div>
            <span className="font-body text-body-sm text-on-surface-variant">
              {isActive || isCompleted
                ? "Last activity"
                : status === "loading"
                  ? "Fetching activity"
                  : "Status detail"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-gutter-md shrink-0">
            <span className="font-label text-label-sm text-on-surface-variant">
              {activityLabel}
            </span>
            {project && (isActive || isCompleted) ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} on GitHub`}
                className="inline-flex items-center justify-center w-6 h-6 rounded text-on-surface-variant hover:text-primary transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </TiltCard>
    </Card>
  );
}
