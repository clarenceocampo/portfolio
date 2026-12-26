import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CURRENT_FOCUS, EDUCATION_ITEMS } from "@/data/portfolio";

/** Education history paired with a short current focus summary. */
export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 max-w-6xl w-full mx-auto px-6 py-section-sm md:px-16 md:py-section border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12 lg:gap-12">
        <ScrollReveal className="flex flex-col gap-gutter-sm md:gap-gutter-md lg:col-span-4">
          <h2
            id="education-heading"
            className="font-headline text-headline-md md:text-headline-lg text-on-surface"
          >
            Education &amp; Background
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Computer Engineering studies, paired with self-directed full-stack practice.
          </p>

          <Card variant="elevated" className="card-hover mt-gutter-sm p-gutter-md md:p-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                Focus this year
              </span>
              <p className="font-body text-body-sm leading-relaxed text-on-surface text-pretty">
                {CURRENT_FOCUS.description}
              </p>
            </div>
          </Card>
        </ScrollReveal>

        <div className="lg:col-span-8">
          <ol className="relative ml-3 flex flex-col gap-gutter-md border-l border-outline-variant pl-gutter-lg">
            {EDUCATION_ITEMS.map((item, index) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-5 h-3 w-3 rounded-full ring-4 ring-surface ${
                    item.highlighted
                      ? "bg-primary"
                      : "border-2 border-primary bg-surface"
                  }`}
                />
                <ScrollReveal className="h-full" delay={index * 80}>
                <Card variant="elevated" className="card-hover p-gutter-md md:p-gutter-lg">
                  <article className="flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                          {item.periodLabel}
                        </span>
                        <Chip
                          variant={
                            item.statusTone === "in-progress"
                              ? "success"
                              : "neutral"
                          }
                        >
                          {item.statusLabel}
                        </Chip>
                      </div>
                      <h3 className="pt-gutter-xs font-title text-title-lg text-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
                        {item.organization}
                      </p>
                    </div>

                    {item.highlighted ? (
                      <div className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-md">
                        <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                          {item.detailsLabel}
                        </span>
                        <p className="font-body text-body-sm leading-relaxed text-on-surface text-pretty">
                          {item.details.join(" · ")}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-gutter-xs">
                        {item.details.map((detail) => (
                          <Chip key={detail}>{detail}</Chip>
                        ))}
                      </div>
                    )}
                  </article>
                </Card>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
