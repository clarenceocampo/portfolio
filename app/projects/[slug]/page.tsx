import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "@/components/icons";
import { ActionLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { getProjectBySlug, PROJECTS } from "@/data/portfolio";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

const EMPTY_PROJECT_SLUG = "__empty_project_list__";

export function generateStaticParams() {
  // Cache Components needs a sample param at build time; this never resolves to a project.
  return PROJECTS.length > 0
    ? PROJECTS.map((project) => ({ slug: project.slug }))
    : [{ slug: EMPTY_PROJECT_SLUG }];
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found — Clarence Ocampo" };
  }

  return {
    title: `${project.title} — Clarence Ocampo`,
    description: project.mobileSummary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
      <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-150 ease-state-change rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to projects</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {project.eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {project.title}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0 pt-gutter-xs md:pt-0">
            <ActionLink href={project.liveDemoHref} variant="primary">
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Live demo</span>
            </ActionLink>
            <ActionLink href={project.sourceCodeHref} variant="secondary" external>
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>Source code</span>
            </ActionLink>
          </div>
        </div>
      </div>

      <MediaPlaceholder
        variant="hero"
        label="Project screenshot placeholder (16:9)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              What it does &amp; problem addressed
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              {project.problemStatement}
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              Main features &amp; implementation decisions
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant max-w-prose list-disc pl-gutter-lg">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <Card variant="elevated" className="p-gutter-md md:p-gutter-lg">
            <article className="flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  Technologies used
                </h3>
                <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
                  Listed only when used in this build
                </p>
              </header>
              <div className="flex flex-wrap gap-gutter-sm">
                {project.technologies.map((tech) => (
                  <Chip
                    key={tech.name}
                    variant={tech.primary ? "primary-tint" : "neutral"}
                  >
                    {tech.name}
                  </Chip>
                ))}
              </div>
            </article>
          </Card>
        </aside>
      </div>
    </div>
  );
}
