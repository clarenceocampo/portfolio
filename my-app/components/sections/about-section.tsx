import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ABOUT_CONTENT } from "@/data/portfolio";

/**
 * Bio summary paired with the planned learning stack card.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section-sm md:py-section border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2
            id="about-heading"
            className="font-headline text-headline-md md:text-headline-lg text-on-surface"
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
        </div>

        <div className="lg:col-span-5">
          <Card variant="elevated" className="p-gutter-md md:p-gutter-lg">
            <article className="flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  {ABOUT_CONTENT.learningStackHeading}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {ABOUT_CONTENT.learningStackSubheading}
                </p>
              </header>

              <div className="flex flex-wrap gap-gutter-sm">
                {ABOUT_CONTENT.learningStack.map((item) => (
                  <Chip
                    key={item.name}
                    variant={item.primary ? "primary-tint" : "neutral"}
                  >
                    {item.name}
                  </Chip>
                ))}
              </div>
            </article>
          </Card>
        </div>
      </div>
    </section>
  );
}
