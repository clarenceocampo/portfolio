import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Chip } from "@/components/ui/chip";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: "h2" | "h3";
}

/**
 * Interactive project card matching the Stitch responsive spec:
 * compact horizontal row on mobile and vertical 16:9 card from md upward.
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
}: ProjectCardProps) {
  const HeadingTag = headingLevel;
  const visibleTags = project.technologies.slice(0, 2);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group h-full rounded-md border border-outline-variant bg-surface-container-low overflow-hidden flex flex-row md:flex-col items-stretch transition-transform duration-200 ease-card-hover motion-reduce:transition-none motion-reduce:transform-none hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <MediaPlaceholder variant="card" />

      <div className="flex-1 min-w-0 p-gutter-sm sm:p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-md justify-between">
        <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <div className="flex items-start justify-between gap-gutter-sm md:gap-gutter-md">
            <HeadingTag className="font-title text-title-md md:text-title-lg text-on-surface">
              {project.title}
            </HeadingTag>
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary shrink-0">
              <span className="hidden md:inline">View project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 ease-card-hover motion-reduce:transition-none group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <p className="font-body text-body-sm text-on-surface-variant line-clamp-2 md:line-clamp-none text-pretty">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
          {project.isTemplate && <Chip>Template entry</Chip>}
          {visibleTags.map((tech) => (
            <Chip key={tech.name}>{tech.name}</Chip>
          ))}
        </div>
      </div>
    </Link>
  );
}
