import {
  ArrowUpRight,
  FileText,
  GitHubIcon,
  LinkedInIcon,
  Mail,
} from "@/components/icons";
import { CONTACT_CONTENT, type ContactChannel } from "@/data/portfolio";

function ChannelIcon({ id }: { id: ContactChannel["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />;
    case "github":
      return <GitHubIcon className="w-5 h-5 text-primary shrink-0" />;
    case "linkedin":
      return <LinkedInIcon className="w-5 h-5 text-primary shrink-0" />;
  }
}

/**
 * Contact section with direct channels and a downloadable resume link.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 flex flex-col justify-center min-h-[min(40rem,65svh)] max-w-5xl mx-auto px-page-margin py-section-sm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-6 flex flex-col gap-gutter-sm md:gap-gutter-md">
          <h2
            id="contact-heading"
            className="font-headline text-headline-md md:text-headline-lg text-on-surface"
          >
            {CONTACT_CONTENT.heading}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
          {CONTACT_CONTENT.channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="flex items-center justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded-md border border-outline-variant bg-surface-container-low card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <ChannelIcon id={channel.id} />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-lg text-on-surface">
                    {channel.label}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant truncate">
                    {channel.value}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-on-surface-variant shrink-0"
                aria-hidden="true"
              />
            </a>
          ))}

          <a
            href="/resume.pdf"
            download="Clarence-Ocampo-Resume.pdf"
            aria-label="Download resume PDF"
            className="flex items-center justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded-md border border-outline-variant bg-surface-container text-left cursor-pointer card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <FileText
                className="w-5 h-5 text-primary shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-title text-title-lg text-on-surface">
                  {CONTACT_CONTENT.resumeSlot.label}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {CONTACT_CONTENT.resumeSlot.description}
                </span>
              </div>
            </div>
            <span className="font-label text-label-sm text-primary shrink-0">
              {CONTACT_CONTENT.resumeSlot.status}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
