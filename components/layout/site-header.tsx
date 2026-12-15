"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { MouseEvent } from "react";
import { FileText, Menu, Moon, Sun, X } from "@/components/icons";
import { usePortfolioTheme } from "@/components/theme/use-portfolio-theme";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/data/portfolio";

/**
 * Sticky top navigation bar with route awareness, theme toggle, pending resume slot,
 * and an accessible mobile drawer.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { isDark, toggleTheme } = usePortfolioTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileNavId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const activeSectionRef = useRef<string | null>(null);

  const isProjectsSection = pathname.startsWith("/projects");

  const handleSectionNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMenuOpen(false);
    if (pathname !== "/" || !href.startsWith("/#")) return;

    const section = document.getElementById(href.slice(2));
    if (!section) return;

    event.preventDefault();
    window.history.replaceState(window.history.state, "", href);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;

    event.preventDefault();
    setMenuOpen(false);
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (pathname !== "/") {
      if (activeSectionRef.current !== null) {
        activeSectionRef.current = null;
        setActiveSection(null);
      }
      return;
    }

    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.href.slice(item.href.indexOf("#") + 1)),
    ).filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    let observer: IntersectionObserver | null = null;

    const observeReadingLine = () => {
      observer?.disconnect();

      const viewportHeight = window.innerHeight;
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 64;
      const bandHeight = 2;
      const readingLine = Math.min(
        viewportHeight - bandHeight,
        Math.round(headerBottom + (viewportHeight - headerBottom) * 0.3),
      );
      const bottomInset = Math.max(0, viewportHeight - readingLine - bandHeight);
      const readingPosition = readingLine + bandHeight / 2;

      observer = new IntersectionObserver(
        () => {
          const nextActiveSection =
            sections.find((section) => {
              const bounds = section.getBoundingClientRect();
              return bounds.top <= readingPosition && bounds.bottom > readingPosition;
            })?.id ?? null;

          if (activeSectionRef.current === nextActiveSection) return;
          activeSectionRef.current = nextActiveSection;
          setActiveSection(nextActiveSection);
        },
        {
          rootMargin: `-${readingLine}px 0px -${bottomInset}px 0px`,
          threshold: 0,
        },
      );

      sections.forEach((section) => observer?.observe(section));
    };

    observeReadingLine();
    window.addEventListener("resize", observeReadingLine, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeReadingLine);
    };
  }, [pathname]);

  // Reset transient drawer state when Next.js <Activity> hides a route.
  useLayoutEffect(() => {
    return () => setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-outline-variant bg-surface"
    >
      <div className="max-w-5xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          onClick={handleBrandClick}
          className="inline-flex items-center gap-gutter-sm rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Image
            src="/brand/clarence-logo-light.svg"
            alt="clarence"
            width={187}
            height={32}
            priority
            sizes="(min-width: 640px) 187px, 164px"
            className="hidden h-[21px] w-auto dark:hidden sm:block sm:h-6"
          />
          <Image
            src="/brand/clarence-logo-dark.svg"
            alt=""
            aria-hidden="true"
            width={187}
            height={32}
            priority
            sizes="(min-width: 640px) 187px, 164px"
            className="hidden h-[21px] w-auto sm:dark:block sm:h-6"
          />
          <Image
            src="/brand/clarence-icon-light.svg"
            alt="clarence"
            width={32}
            height={32}
            priority
            className="block h-7 w-7 dark:hidden sm:hidden"
          />
          <Image
            src="/brand/clarence-icon-dark.svg"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            priority
            className="hidden h-7 w-7 dark:block sm:dark:hidden"
          />
        </Link>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((item) => {
              const sectionId = item.href.slice(item.href.indexOf("#") + 1);
              const isActive =
                activeSection === sectionId ||
                (item.href === "/#projects" && isProjectsSection);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleSectionNavigation(event, item.href)}
                  className={`whitespace-nowrap font-body text-label-lg relative rounded px-gutter-xs py-gutter-xs transition-colors duration-150 ease-state-change after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary after:transition-opacity after:duration-150 after:ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive
                      ? "text-primary after:opacity-100"
                      : "text-on-surface-variant hover:text-primary after:opacity-0"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            title="Open resume in a new tab"
            className="hidden lg:inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap px-gutter-md py-gutter-xs rounded border border-outline-variant bg-surface-container-low text-on-surface-variant font-label text-label-md transition-colors duration-150 ease-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <Button
            variant="icon"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            suppressHydrationWarning
          >
            <Sun className="hidden dark:block w-5 h-5" aria-hidden="true" />
            <Moon className="block dark:hidden w-5 h-5" aria-hidden="true" />
          </Button>

          <Button
            ref={menuButtonRef}
            variant="icon"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls={mobileNavId}
            className="lg:hidden"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={mobileNavId}
          aria-label="Mobile primary"
          className="lg:hidden absolute top-full left-0 right-0 z-50 border-t border-b border-outline-variant bg-surface-container-low shadow-lg"
        >
          <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex flex-col gap-gutter-xs">
            {NAV_LINKS.map((item) => {
              const sectionId = item.href.slice(item.href.indexOf("#") + 1);
              const isActive =
                activeSection === sectionId ||
                (item.href === "/#projects" && isProjectsSection);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleSectionNavigation(event, item.href)}
                  className={`font-body text-title-md hover:bg-surface-container relative rounded px-gutter-sm py-gutter-sm transition-colors duration-150 ease-state-change after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-primary after:transition-opacity after:duration-150 after:ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive
                      ? "text-primary after:opacity-100"
                      : "text-on-surface hover:text-primary after:opacity-0"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Open resume in a new tab"
              onClick={() => setMenuOpen(false)}
              className="mt-gutter-xs inline-flex items-center justify-between px-gutter-sm py-gutter-sm rounded border border-outline-variant bg-surface-container text-on-surface-variant font-label text-label-md cursor-pointer transition-colors duration-150 ease-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="inline-flex items-center gap-gutter-xs">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </span>
              <span className="text-label-sm">Open PDF</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
