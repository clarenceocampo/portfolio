import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { ProjectCard } from "@/components/projects/project-card";
import { getFeaturedProjects } from "@/data/portfolio";

/**
 * Featured projects showcase linking to individual detail pages and full archive.
 */
export function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section-sm md:py-section border-b border-outline-variant"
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
            Selected personal builds — view the full archive for more.
          </p>
        </div>

        <Link
          href="/projects#top"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary self-start sm:self-auto"
        >
          <span className="sm:hidden">View all</span>
          <span className="hidden sm:inline">View all projects</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} headingLevel="h3" />
        ))}
      </div>
    </section>
  );
}
