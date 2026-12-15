import { Chip } from "@/components/ui/chip";
import { ABOUT_CONTENT } from "@/data/portfolio";

/**
 * Bio summary paired with the personal stack and project approach.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 max-w-5xl w-full mx-auto px-page-margin py-section-sm md:py-section border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md lg:col-span-7">
          <h2
            id="about-heading"
            className="font-headline text-headline-md text-on-surface md:text-headline-lg"
          >
            {ABOUT_CONTENT.heading}
          </h2>
          {ABOUT_CONTENT.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
            >
              {paragraph}
            </p>
          ))}
          <blockquote className="border-l-2 border-primary pl-gutter-md font-body text-body-md text-on-surface-variant text-pretty">
            {ABOUT_CONTENT.projectStatement}
          </blockquote>
        </div>

        <aside className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container p-gutter-md md:p-gutter-lg lg:col-span-5">
          <header className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-lg text-on-surface">
              {ABOUT_CONTENT.learningStackHeading}
            </h3>
            <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
              {ABOUT_CONTENT.learningStackSubheading}
            </p>
          </header>

          {ABOUT_CONTENT.stackGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-gutter-xs">
              <h4 className="font-label text-label-sm uppercase text-primary">
                {group.label}
              </h4>
              <div className="flex flex-wrap gap-gutter-xs">
                {group.items.map((item) => (
                  <Chip key={item} variant="neutral">
                    {item}
                  </Chip>
                ))}
              </div>
            </div>
          ))}

          <dl className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-md">
            {ABOUT_CONTENT.details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-start justify-between gap-gutter-sm"
              >
                <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                  {detail.label}
                </dt>
                <dd className="text-right font-body text-body-sm text-on-surface">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
