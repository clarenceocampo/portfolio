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

interface GitHubTechnology {
  name: string;
  category: string;
  source: string;
}

interface GitHubProject {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  languages: string[];
  technologies: GitHubTechnology[];
  topics: string[];
  lastUpdated: string | null;
  updatedAt: string | null;
  defaultBranch: string | null;
  readmeSummary: string | null;
  monorepoDetected: boolean;
}

interface GitHubProjectResponse {
  success: boolean;
  status: RemoteProjectStatus;
  project: GitHubProject | null;
  message: string | null;
}

const PORTFOLIO_DESCRIPTION =
  "A responsive dark and light portfolio with project filtering and scroll-aware navigation.";
const PORTFOLIO_TECHNOLOGIES = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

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

  const technologies = Array.isArray(value.technologies)
    ? value.technologies.flatMap((technology): GitHubTechnology[] => {
        if (!isRecord(technology) || typeof technology.name !== "string") {
          return [];
        }
        return [{
          name: technology.name,
          category: typeof technology.category === "string" ? technology.category : "tools",
          source: typeof technology.source === "string" ? technology.source : "language",
        }];
      })
    : [];

  return {
    name: value.name.toLowerCase() === "portfolio" ? "Portfolio" : value.name,
    description: typeof value.description === "string" ? value.description : null,
    url: value.url,
    language: typeof value.language === "string" ? value.language : null,
    languages: Array.isArray(value.languages)
      ? value.languages.filter((language): language is string => typeof language === "string")
      : typeof value.language === "string" ? [value.language] : [],
    technologies,
    topics: Array.isArray(value.topics)
      ? value.topics.filter((topic): topic is string => typeof topic === "string")
      : [],
    lastUpdated:
      typeof value.lastUpdated === "string" ? value.lastUpdated : null,
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : null,
    defaultBranch:
      typeof value.defaultBranch === "string" ? value.defaultBranch : null,
    readmeSummary:
      typeof value.readmeSummary === "string" ? value.readmeSummary : null,
    monorepoDetected: value.monorepoDetected === true,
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
    project?.name === "Portfolio"
      ? PORTFOLIO_DESCRIPTION
      : project?.description?.trim() ||
        project?.readmeSummary ||
        (status === "loading"
          ? "Checking GitHub for the current project."
          : status === "exploring"
            ? response?.message ?? "Currently exploring new ideas and projects."
            : status === "configuration-error"
              ? response?.message ??
                "Add exactly one portfolio-active or portfolio-completed repository topic."
              : CURRENT_FOCUS.description);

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
        className="absolute inset-x-0 top-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-primary) 30%, var(--color-primary) 70%, transparent 100%)",
        }}
      />
      <TiltCard className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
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
            className={`${isActive ? "gap-1.5" : ""} whitespace-nowrap ${
              isCompleted
                ? "text-primary border-primary/30"
                : isUnavailable
                  ? "text-error border-error/30"
                  : ""
            }`}
          >
            {isActive && (
              <span aria-hidden="true" className="relative flex h-[7px] w-[7px]">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-700/60 dark:bg-emerald-400/60 motion-reduce:hidden animate-ping" />
                <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-emerald-700 dark:bg-emerald-400" />
              </span>
            )}
            {presentation.badge}
          </Chip>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-headline-md text-on-surface text-balance">
            {title}
          </h2>
          <p className="font-body text-body-sm leading-relaxed text-on-surface-variant text-pretty">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm min-w-0">
          <span className="font-label text-label-sm uppercase tracking-wider text-primary">
            Technologies
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {PORTFOLIO_TECHNOLOGIES.map((technology) => (
              <Chip
                key={technology}
                className="rounded-full border-outline-variant bg-surface-container-high px-2.5 py-0.5 text-label-sm"
              >
                {technology}
              </Chip>
            ))}
          </div>
        </div>

        {project && (isActive || isCompleted) ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} activity on GitHub`}
            className="group -mx-gutter-md -mb-gutter-md -mt-gutter-sm flex items-center gap-1.5 border-t border-outline-variant bg-surface-container px-gutter-md py-3 text-body-sm text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:-mx-gutter-lg md:-mb-gutter-lg md:px-gutter-lg"
          >
            <span>
              Last activity ·{" "}
              <span className="text-primary group-hover:underline group-focus-visible:underline">
                {activityLabel}
              </span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        ) : null}
      </TiltCard>
    </Card>
  );
}
