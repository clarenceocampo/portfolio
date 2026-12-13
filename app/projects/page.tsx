import type { Metadata } from "next";
import { ProjectArchive } from "@/components/projects/project-archive";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "All Projects — Clarence Ocampo",
  description:
    "Complete archive of personal full-stack and frontend software builds, filterable by focus area.",
};

export default function ProjectsPage() {
  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-page-margin py-section-sm md:py-section">
      <ProjectArchive projects={PROJECTS} />
    </div>
  );
}
