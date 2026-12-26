import { ProjectCard } from "@/components/projects/project-card";
import { ViewAllProjectsLink } from "@/components/projects/view-all-projects-link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PROJECTS } from "@/data/portfolio";

/**
 * Featured projects showcase linking to individual detail pages and full archive.
 */
export function FeaturedProjectsSection() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 max-w-6xl w-full mx-auto px-6 py-section-sm md:px-16 md:py-section border-b border-outline-variant"
    >
      <ScrollReveal className="mb-gutter-lg flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-end sm:gap-gutter-md md:mb-gutter-xl">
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
      </ScrollReveal>

      {featuredProjects.length > 0 && (
        <div className="flex flex-col gap-gutter-md">
          {featuredProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} headingLevel="h3" variant="row" />
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  );
}
