import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Code2, ExternalLink } from "@/components/icons";
import { ActionLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ProjectBackLink } from "@/components/projects/project-back-link";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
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
    <div id="top" className="flex-1 max-w-6xl w-full mx-auto px-6 py-gutter-xl md:px-16 md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
      <ScrollReveal className="flex flex-col gap-gutter-md">
        <ProjectBackLink slug={project.slug} />

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <ProjectStatusBadge
            label={project.isTemplate ? "Template preview" : "In Development"}
            isTemplate={project.isTemplate}
          />
          <span className="font-label text-label-sm uppercase tracking-wider text-primary">
            {project.category === "mobile" ? "Mobile · Cross-platform" : project.category === "full-stack" ? "Full-stack · Web" : "Frontend · Web"}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div className="flex max-w-3xl flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {project.title}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <ActionLink
              href={project.sourceCodeHref ?? "#"}
              variant="primary"
              external
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>View source</span>
            </ActionLink>
            <ActionLink
              href={project.demo?.href ?? "#"}
              variant="secondary"
              external
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>
                {project.demo?.type === "video" ||
                (!project.demo && project.category === "mobile")
                  ? "Watch demo"
                  : "Live demo"}
              </span>
            </ActionLink>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <ScrollReveal>
            <MediaPlaceholder variant="hero" label="Project screenshot (16:9)" />
          </ScrollReveal>
          <ScrollReveal>
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">What it does &amp; problem addressed</h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">{project.problemStatement}</p>
          </section>
          </ScrollReveal>
          <ScrollReveal delay={80}>
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">Main features &amp; implementation decisions</h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant max-w-prose list-disc pl-gutter-lg">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
          </ScrollReveal>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
          <ScrollReveal>
          <Card variant="elevated" className="card-hover p-gutter-md md:p-gutter-lg">
            <article className="flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-lg text-on-surface">Technologies used</h2>
                <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">Only what this build uses</p>
              </header>
              <div className="flex flex-wrap gap-gutter-xs">
                {project.technologies.map((tech) => <Chip key={tech.name} variant={tech.primary ? "primary-tint" : "neutral"}>{tech.name}</Chip>)}
              </div>
            </article>
          </Card>
          </ScrollReveal>

          <ScrollReveal delay={80}>
          <Card variant="elevated" className="card-hover p-gutter-md md:p-gutter-lg">
            <article className="flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-on-surface">Project facts</h2>
              <dl className="flex flex-col gap-gutter-sm font-label text-label-sm">
                <div className="flex justify-between gap-gutter-md"><dt className="text-on-surface-variant">Type</dt><dd className="text-right text-on-surface">{project.category === "mobile" ? "Cross-platform app" : project.category === "full-stack" ? "Full-stack app" : "Web app"}</dd></div>
                <div className="flex justify-between gap-gutter-md"><dt className="text-on-surface-variant">Status</dt><dd className="text-right text-on-surface">{project.isTemplate ? "Template preview" : "In development"}</dd></div>
                <div className="flex justify-between gap-gutter-md"><dt className="text-on-surface-variant">Activity</dt><dd className="text-right text-on-surface">{project.isTemplate ? "Sample entry" : "Recent"}</dd></div>
                <div className="flex justify-between gap-gutter-md"><dt className="text-on-surface-variant">Source</dt><dd className="text-right text-on-surface">{project.sourceCodeHref ? "Open for review" : "Link coming soon"}</dd></div>
              </dl>
            </article>
          </Card>
          </ScrollReveal>
        </aside>
      </div>
    </div>
  );
}
