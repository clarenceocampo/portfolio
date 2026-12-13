
import { getRepositories } from "@/lib/github";

export async function getFeaturedProject() {
  const repositories = await getRepositories();

  const activeProjects = repositories.filter((repo) =>
    repo.topics.includes("portfolio-active")
  );

  // Only one active project is allowed.
  if (activeProjects.length > 1) {
    return {
      status: "configuration-error" as const,
      project: null,
      message: "Multiple active projects found.",
    };
  }

  // Display the active project first.
  if (activeProjects.length === 1) {
    return {
      status: "active" as const,
      project: activeProjects[0],
      message: null,
    };
  }

  // If no active project exists, find completed projects.
  const completedProjects = repositories
    .filter((repo) =>
      repo.topics.includes("portfolio-completed")
    )
    .sort((a, b) => {
      const dateA = a.lastUpdated
        ? new Date(a.lastUpdated).getTime()
        : 0;

      const dateB = b.lastUpdated
        ? new Date(b.lastUpdated).getTime()
        : 0;

      return dateB - dateA;
    });

  if (completedProjects.length > 0) {
    return {
      status: "completed" as const,
      project: completedProjects[0],
      message: null,
    };
  }

  // Default state.
  return {
    status: "exploring" as const,
    project: null,
    message: "Currently exploring new ideas and projects.",
  };
}
