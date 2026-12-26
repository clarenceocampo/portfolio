import Link from "next/link";
import { CurrentYear } from "@/components/layout/current-year";
import { SITE_META } from "@/data/portfolio";

/** Minimal portfolio footer shared across all pages. */
export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto w-full max-w-6xl px-6 py-gutter-lg md:px-16">
        <Link
          href="/"
          aria-label={`${SITE_META.handle}, return to home`}
          className="inline-flex rounded font-label text-title-lg text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {SITE_META.handle}
          <span className="text-primary">_</span>
        </Link>

        <div aria-hidden="true" className="my-gutter-md border-t border-outline-variant" />

        <div className="flex flex-col gap-gutter-xs font-label text-label-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:gap-gutter-md">
          <span>
            &copy; <CurrentYear /> {SITE_META.fullName}. All rights reserved.
          </span>
          <span>Built with Next.js &middot; Tailwind &middot; Vercel</span>
        </div>
      </div>
    </footer>
  );
}
