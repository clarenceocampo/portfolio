import { ContactMessageDialog } from "@/components/sections/contact-message-dialog";
import { ContactEmailCopy } from "@/components/sections/contact-email-copy";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CONTACT_CONTENT } from "@/data/portfolio";

/** Centered contact call to action and direct profile links. */
export function ContactSection() {
  const email = CONTACT_CONTENT.channels.find((channel) => channel.id === "email");
  const socialChannels = CONTACT_CONTENT.channels.filter(
    (channel) => channel.id !== "email",
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 flex min-h-[min(40rem,65svh)] w-full max-w-6xl flex-col justify-center mx-auto px-6 py-section-sm md:px-16 md:py-section"
    >
      <ScrollReveal className="mx-auto flex w-full max-w-4xl flex-col items-center gap-gutter-md text-center">
        <h2
          id="contact-heading"
          className="font-headline text-headline-md text-on-surface md:text-headline-lg"
        >
          Contact
        </h2>
        <span className="inline-flex items-center gap-gutter-sm rounded-full border border-emerald-500/25 bg-emerald-500/10 px-gutter-md py-gutter-xs font-label text-label-sm text-emerald-700 dark:text-emerald-400">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open to software development opportunities
        </span>
        <h3
          className="font-display text-display-lg-mobile text-on-surface text-balance md:text-display-lg"
        >
          Let&apos;s build something together.
        </h3>
        <p className="max-w-2xl font-body text-body-md text-on-surface-variant text-pretty">
          {CONTACT_CONTENT.description}
        </p>

        {email && (
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
            <ContactMessageDialog contactEmail={email.value} />
            <ContactEmailCopy email={email.value} />
          </div>
        )}
      </ScrollReveal>

      <div className="mt-gutter-xl grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
        {socialChannels.map((channel, index) => (
          <ScrollReveal key={channel.id} delay={index * 80}>
          <a
            href={channel.href}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noopener noreferrer" : undefined}
            className="group card-hover flex min-h-20 flex-col justify-center gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="font-title text-title-md text-on-surface">
              {channel.label} <span aria-hidden="true">↗</span>
            </span>
            <span className="truncate font-label text-label-sm text-on-surface-variant group-hover:text-primary">
              {channel.id === "github"
                ? "github.com/clarenceocampo"
                : "/in/clarence-ocampo"}
            </span>
          </a>
          </ScrollReveal>
        ))}

        <ScrollReveal delay={socialChannels.length * 80}>
        <a
          href="/resume.pdf"
          download="Clarence-Ocampo-Resume.pdf"
          className="card-hover flex min-h-20 flex-col justify-center gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="font-title text-title-md text-on-surface">
            Resume <span aria-hidden="true">↓</span>
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            Download PDF
          </span>
        </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
