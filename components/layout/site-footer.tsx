import { SITE_META } from "@/data/portfolio";

/**
 * Minimal footer shared across all portfolio pages.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-5xl mx-auto px-page-margin py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-xs sm:gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant">
          {SITE_META.monogram} · {SITE_META.fullName}
        </span>
        <span className="font-body text-body-sm text-on-surface-variant">
          {SITE_META.footerTagline}
        </span>
      </div>
    </footer>
  );
}
