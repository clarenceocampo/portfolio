import { ActionLink } from "@/components/ui/button";
import { CurrentFocusCard } from "@/components/sections/current-focus-card";
import { SITE_META } from "@/data/portfolio";

/**
 * Top introduction section with primary CTAs and current-focus status card.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="min-h-[clamp(520px,calc(100svh-4rem),680px)] max-w-5xl mx-auto px-page-margin py-section-sm md:py-section flex items-center border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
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

        <div className="lg:col-span-6">
          <CurrentFocusCard />
        </div>
      </div>
    </section>
  );
}
