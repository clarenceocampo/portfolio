import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { Chip } from "@/components/ui/chip";
import { ProjectCardLink } from "@/components/projects/project-card-link";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: "h2" | "h3";
  variant?: "row" | "featured" | "grid";
}

export function ProjectCard({
  project,
  headingLevel = "h3",
  variant = "grid",
}: ProjectCardProps) {
  const HeadingTag = headingLevel;
  const isGrid = variant === "grid";
  const statusLabel =
    project.statusLabel ?? (project.isTemplate ? "Template entry" : "In Development");
  const categoryLabel =
    project.category === "mobile"
      ? "Mobile · Cross-platform"
      : project.category === "full-stack"
        ? "Full-stack · Web"
        : "Frontend · Web";
  const imageSizes = isGrid
    ? "(max-width: 767px) 100vw, (max-width: 1152px) 50vw, 576px"
    : "(max-width: 767px) 100vw, (max-width: 1152px) 42vw, 484px";

  return (
    <ProjectCardLink
      href={`/projects/${project.slug}#top`}
      aria-label={`View ${project.title} project`}
      className={`group card-hover h-full overflow-hidden rounded-md border border-outline-variant bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isGrid
          ? "flex flex-col"
          : "flex flex-col md:min-h-[11.5rem] md:flex-row"
      }`}
    >
      <div
        className={`relative aspect-video w-full shrink-0 overflow-hidden bg-surface-container ${
          isGrid ? "md:w-full" : "md:w-[32%]"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-surface-container px-gutter-md text-center font-label text-label-sm text-on-surface-variant"
            aria-hidden="true"
          >
            {project.title} screenshot
          </div>
        )}
      </div>

      <div
        className={`flex min-w-0 flex-1 flex-col justify-center gap-gutter-sm ${
          variant === "featured"
            ? "p-gutter-lg md:p-6"
            : variant === "row"
              ? "p-gutter-md md:p-gutter-lg"
              : "p-gutter-md md:p-gutter-lg"
        }`}
      >
        <div className="flex min-w-0 flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <ProjectStatusBadge label={statusLabel} isTemplate={project.isTemplate} />
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">
              {categoryLabel}
            </span>
          </div>

          <div className="flex min-w-0 items-center justify-between gap-gutter-md">
            <HeadingTag
              className={`min-w-0 font-title text-on-surface text-balance ${
                variant === "featured"
                  ? "text-headline-md"
                  : "text-title-lg"
              }`}
            >
              {project.title}
            </HeadingTag>
            <span className="inline-flex shrink-0 items-center gap-1 font-label text-label-sm text-primary transition-colors group-hover:text-on-surface">
              <span>View project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-card-hover motion-reduce:transition-none group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <p className="font-body text-body-sm leading-relaxed text-on-surface-variant line-clamp-2 text-pretty">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-gutter-xs">
          {project.technologies.map((technology) => (
            <Chip key={technology.name}>{technology.name}</Chip>
          ))}
        </div>
      </div>
    </ProjectCardLink>
  );
}
