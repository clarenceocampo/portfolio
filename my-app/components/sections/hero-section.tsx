import { ActionLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { CURRENT_FOCUS, SITE_META } from "@/data/portfolio";

/**
 * Top introduction section with primary CTAs and current-focus status card.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="min-h-[calc(100svh-4rem)] max-w-5xl mx-auto px-page-margin py-section-sm lg:pt-section-lg lg:pb-section flex items-center border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <span className="font-label text-label-md text-primary">
            {SITE_META.roleLabel}
          </span>

          <h1
            id="intro-heading"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
          >
            {SITE_META.fullName}
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {SITE_META.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs">
            <ActionLink href="#projects" variant="primary">
              View projects
            </ActionLink>
            <ActionLink href="#contact" variant="secondary">
              Get in touch
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card variant="elevated" className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <aside aria-label="Current focus" className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-primary">
                  {CURRENT_FOCUS.eyebrow}
                </span>
                <Chip variant="accent">{CURRENT_FOCUS.badge}</Chip>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-lg text-on-surface">
                  {CURRENT_FOCUS.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {CURRENT_FOCUS.description}
                </p>
              </div>

              <div className="border-t border-outline-variant pt-gutter-sm md:pt-gutter-md flex flex-col gap-gutter-xs md:gap-gutter-sm">
                {CURRENT_FOCUS.details.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-gutter-sm"
                  >
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {row.label}
                    </span>
                    <span className="font-body text-body-sm text-on-surface">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </Card>
        </div>
      </div>
    </section>
  );
}
