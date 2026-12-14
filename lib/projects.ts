import type { PublicRepository } from "@/lib/github";

export function selectFeaturedProject(repositories: PublicRepository[]) {
  const activeProjects = repositories.filter((repository) =>
    repository.topics.includes("portfolio-active"),
  );

  if (activeProjects.length > 1) {
    return {
      status: "configuration-error" as const,
      project: null,
      message: "Multiple active projects found.",
    };
  }

  if (activeProjects.length === 1) {
    return {
      status: "active" as const,
      project: activeProjects[0],
      message: null,
    };
  }

  const completedProjects = repositories
    .filter((repository) =>
      repository.topics.includes("portfolio-completed"),
    )
    .sort((first, second) => {
      const firstDate = first.lastUpdated
        ? new Date(first.lastUpdated).getTime()
        : 0;
      const secondDate = second.lastUpdated
        ? new Date(second.lastUpdated).getTime()
        : 0;

      return secondDate - firstDate;
    });

  if (completedProjects.length > 0) {
    return {
      status: "completed" as const,
      project: completedProjects[0],
      message: null,
    };
  }

  return {
    status: "exploring" as const,
    project: null,
    message: "Currently exploring new ideas and projects.",
  };
}
