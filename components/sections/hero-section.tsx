import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { CurrentFocusCard } from "@/components/sections/current-focus-card";
import { ActionLink } from "@/components/ui/button";
import { CONTACT_CONTENT, SITE_META } from "@/data/portfolio";

const SOCIAL_LINKS = CONTACT_CONTENT.channels.filter(
  (channel) => channel.id === "github" || channel.id === "linkedin",
);

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  if (id === "github") {
    return <GitHubIcon className="h-5 w-5" />;
  }

  return <LinkedInIcon className="h-5 w-5" />;
}

/**
 * Top introduction section with primary CTAs and current-focus status card.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="min-h-[clamp(480px,calc(100svh-4rem),600px)] max-w-5xl mx-auto px-page-margin py-section-sm flex items-center border-b border-outline-variant"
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

            <span
              aria-hidden="true"
              className="mx-gutter-xs hidden h-8 w-px bg-outline-variant sm:block"
            />

            <div className="flex items-center gap-gutter-sm">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${link.label}`}
                  title={link.label}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-outline-variant bg-surface-container-low text-on-surface-variant transition-colors duration-150 ease-state-change hover:border-primary hover:text-primary motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <SocialIcon id={link.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <CurrentFocusCard />
        </div>
      </div>
    </section>
  );
}
