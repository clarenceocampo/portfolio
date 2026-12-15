import { ProjectCard } from "@/components/projects/project-card";
import { ViewAllProjectsLink } from "@/components/projects/view-all-projects-link";
import { getFeaturedProjects, PROJECTS } from "@/data/portfolio";

/**
 * Featured projects showcase linking to individual detail pages and full archive.
 */
export function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 max-w-5xl w-full mx-auto px-page-margin py-section-sm md:py-section border-b border-outline-variant"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm sm:gap-gutter-md mb-gutter-lg md:mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="projects-heading"
            className="font-headline text-headline-md md:text-headline-lg text-on-surface"
          >
            Featured Projects
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
            {featuredProjects.length > 0
              ? "Selected personal builds. View the full archive for more."
              : "No projects to display yet."}
          </p>
        </div>

        {PROJECTS.length > 0 && <ViewAllProjectsLink />}
      </div>

      {featuredProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h3" />
          ))}
        </div>
      )}
    </section>
  );
}