import type { CSSProperties } from "react";
import Image from "next/image";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { CurrentFocusCard } from "@/components/sections/current-focus-card";
import { GetInTouchLink } from "@/components/sections/get-in-touch-link";
import { ActionLink } from "@/components/ui/button";
import { CONTACT_CONTENT, SITE_META } from "@/data/portfolio";

const revealDelay = (delay: string) =>
  ({ "--reveal-delay": delay }) as CSSProperties;

const SOCIAL_LINKS = CONTACT_CONTENT.channels.filter(
  (channel) => channel.id === "github" || channel.id === "linkedin",
);

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  return id === "github" ? (
    <GitHubIcon className="h-5 w-5" />
  ) : (
    <LinkedInIcon className="h-5 w-5" />
  );
}

/**
 * Top introduction section with primary CTAs and current-focus status card.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="hero-section relative isolate min-h-[min(56rem,calc(100svh-4rem))] max-w-6xl w-full mx-auto px-6 py-section-sm md:px-16 md:py-section flex items-center border-b border-outline-variant"
    >
      <div className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-gutter-xl lg:gap-12 items-center">
        <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="hero-reveal flex items-center gap-gutter-md" style={revealDelay("0ms")}>
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-secondary-container">
              <Image
                src="/images/clarence-ocampo.jpg"
                alt="Clarence Ocampo"
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-primary">{SITE_META.roleLabel}</span>
              <span className="flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Bulacan, PH <span aria-hidden="true">·</span> Open to opportunities
              </span>
            </div>
          </div>

          <h1
            id="intro-heading"
            className="hero-reveal font-display text-display-lg-mobile md:text-display-lg lg:text-[3.5rem] lg:leading-[1.08] text-on-surface text-balance"
            style={revealDelay("80ms")}
          >
            {SITE_META.fullName}
          </h1>

          <p
            className="hero-reveal font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty"
            style={revealDelay("160ms")}
          >
            {SITE_META.tagline}
          </p>

          <div className="flex flex-nowrap items-center gap-1 pt-gutter-xs sm:gap-gutter-md">
            <ActionLink
              href="/projects#top"
              variant="primary"
              className="hero-reveal whitespace-nowrap !min-h-9 !px-2 !py-1 !text-xs sm:!min-h-11 sm:!px-gutter-lg sm:!py-gutter-sm sm:!text-label-lg"
              style={revealDelay("240ms")}
            >
              View projects
            </ActionLink>
            <GetInTouchLink
              className="hero-reveal whitespace-nowrap !min-h-9 !px-2 !py-1 !text-xs sm:!min-h-11 sm:!px-gutter-lg sm:!py-gutter-sm sm:!text-label-lg"
              style={revealDelay("240ms")}
            />
            <span
              aria-hidden="true"
              className="mx-1 h-6 w-px shrink-0 bg-outline-variant sm:mx-gutter-xs sm:h-8"
            />
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${link.label}`}
                title={link.label}
                className="hero-reveal button-hover inline-flex !h-9 !w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-outline-variant bg-surface-container-low text-on-surface-variant transition-colors duration-150 ease-state-change hover:border-primary hover:text-primary motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:!h-11 sm:!w-11"
                style={revealDelay("300ms")}
              >
                <SocialIcon id={link.id} />
              </a>
            ))}

          </div>

          <div className="hero-reveal mt-gutter-xs flex flex-wrap gap-x-gutter-lg gap-y-gutter-sm border-t border-outline-variant pt-gutter-md" style={revealDelay("320ms")}>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface">Open source</span>
              <span className="font-label text-[10px] uppercase tracking-wide text-on-surface-variant">Code open for review</span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface">Web + Mobile</span>
              <span className="font-label text-[10px] uppercase tracking-wide text-on-surface-variant">Next.js · Expo</span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface">Full-stack</span>
              <span className="font-label text-[10px] uppercase tracking-wide text-on-surface-variant">Apps end to end</span>
            </div>
          </div>
        </div>

        <div>
          <CurrentFocusCard />
        </div>
      </div>
    </section>
  );
}
