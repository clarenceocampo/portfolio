"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "@/components/icons";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import Link from "next/link";
import { requestHomeScrollRestore } from "@/lib/home-scroll-restoration";

type FilterValue = "all" | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "full-stack", label: "Full-Stack" },
  { value: "frontend", label: "Frontend" },
];

const BATCH_SIZE = 4;

interface ProjectArchiveProps {
  projects: ProjectItem[];
}

/**
 * Client-side filterable and progressively paginated project archive.
 */
export function ProjectArchive({ projects }: ProjectArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [visibleLimit, setVisibleLimit] = useState(BATCH_SIZE);
  const router = useRouter();

  const matchingProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const shouldPaginate = matchingProjects.length >= 6;
  const visibleProjects = shouldPaginate
    ? matchingProjects.slice(0, visibleLimit)
    : matchingProjects;
  const hasMore = shouldPaginate && visibleProjects.length < matchingProjects.length;

  const handleHomeNavigation = (event: { preventDefault: () => void }) => {
    if (!requestHomeScrollRestore()) return;
    event.preventDefault();
    router.push("/", { scroll: false });
  };

  const handleFilterChange = (nextFilter: FilterValue) => {
    setActiveFilter(nextFilter);
    setVisibleLimit(BATCH_SIZE);
  };

  return (
    <>
      <div className="flex flex-col gap-gutter-md md:gap-gutter-lg mb-gutter-lg md:mb-gutter-xl">
        <div>
          <Link
            href="/"
            onNavigate={handleHomeNavigation}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline transition-colors duration-150 ease-state-change rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              All Projects
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              {projects.length > 0
                ? "Complete archive of personal full-stack and frontend software builds, filterable by focus area."
                : "No projects have been added yet."}
            </p>
          </div>
          {projects.length > 0 && (
            <span
              aria-live="polite"
              className="font-label text-label-sm text-on-surface-variant shrink-0"
            >
              Showing {visibleProjects.length} of {matchingProjects.length} projects
            </span>
          )}
        </div>

        {projects.length > 0 && (
          <div
            className="flex flex-nowrap overflow-x-auto pb-1 items-center gap-gutter-xs"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(option.value)}
                  className={`shrink-0 inline-flex items-center px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? "bg-secondary-container text-on-secondary-container"
                      : "border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {visibleProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h2" />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-gutter-lg md:mt-gutter-xl flex justify-center">
          <Button
            variant="secondary"
            onClick={() => setVisibleLimit((limit) => limit + BATCH_SIZE)}
            className="w-full sm:w-auto"
          >
            Load more projects
          </Button>
        </div>
      )}
    </>
  );
}