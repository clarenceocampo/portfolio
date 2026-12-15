import { SITE_META } from "@/data/portfolio";
import { CurrentYear } from "@/components/layout/current-year";

/**
 * Minimal footer shared across all portfolio pages.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-5xl mx-auto px-page-margin py-gutter-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-xs sm:gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface">
            {SITE_META.monogram} &middot; {SITE_META.fullName}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            {SITE_META.footerTagline}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="my-gutter-md border-t border-outline-variant"
        />

        <div>
          <span className="font-label text-label-sm text-on-surface-variant">
            &copy; <CurrentYear initialYear={new Date().getFullYear()} /> {SITE_META.fullName}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
