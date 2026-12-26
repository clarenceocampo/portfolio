"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "@/components/icons";

interface ProjectBackLinkProps {
  slug: string;
}

/** Returns to the page that opened this project, or the archive on direct visits. */
export function ProjectBackLink({ slug }: ProjectBackLinkProps) {
  const router = useRouter();

  const handleBack = () => {
    const returnKey = `project-return:${slug}`;
    const cameFromPortfolioCard = window.sessionStorage.getItem(returnKey) === "1";
    window.sessionStorage.removeItem(returnKey);

    if (cameFromPortfolioCard) {
      router.back();
      return;
    }

    router.push("/projects");
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex w-fit items-center gap-gutter-xs rounded font-label text-label-md text-on-surface-variant transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>Back to projects</span>
    </button>
  );
}
