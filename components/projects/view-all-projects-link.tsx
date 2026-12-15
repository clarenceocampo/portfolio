"use client";

import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { saveHomeScrollPosition } from "@/lib/home-scroll-restoration";

export function ViewAllProjectsLink() {
  return (
    <Link
      href="/projects#top"
      onNavigate={() => saveHomeScrollPosition(window.scrollY)}
      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary self-start sm:self-auto"
    >
      <span className="sm:hidden">View all</span>
      <span className="hidden sm:inline">View all projects</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
  );
}