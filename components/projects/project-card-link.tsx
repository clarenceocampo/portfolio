"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface ProjectCardLinkProps {
  href: string;
  children: ReactNode;
  className: string;
  "aria-label": string;
}

/** Client navigation wrapper records that a project was opened from a card. */
export function ProjectCardLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
}: ProjectCardLinkProps) {
  const slug = href.split("/").at(-1)?.split(/[?#]/, 1)[0] ?? "";

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={className}
      onNavigate={() => {
        window.sessionStorage.setItem(`project-return:${slug}`, "1");
      }}
    >
      {children}
    </Link>
  );
}
