import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { EDUCATION_ITEMS } from "@/data/portfolio";

/**
 * Vertical timeline section for academic degrees and completed technical coursework.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 max-w-5xl w-full mx-auto px-page-margin py-section-sm md:py-section border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm md:gap-gutter-md">
          <h2
            id="education-heading"
            className="font-headline text-headline-md md:text-headline-lg text-on-surface"
          >
            Education &amp; Background
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Timeline slots ready for academic background, relevant coursework,
            and completed technical certificates.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative border-l border-outline-variant pl-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
            {EDUCATION_ITEMS.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-1.5 w-3 h-3 rounded-full ring-4 ring-surface ${
                    item.highlighted
                      ? "bg-primary"
                      : "border-2 border-primary bg-surface"
                  }`}
                />
                <Card variant="elevated" className="p-gutter-md md:p-gutter-lg">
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
                      <h3 className="font-title text-title-lg text-on-surface pt-gutter-xs">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
                        {item.organization}
                      </p>
                    </div>

                    <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                        {item.detailsLabel}
                      </span>
                      <p className="font-body text-body-sm leading-relaxed text-on-surface-variant text-pretty">
                        {item.details.join(" · ")}
                      </p>
                    </div>
                  </article>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
