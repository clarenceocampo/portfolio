import type { Metadata } from "next";
import { ProjectArchive } from "@/components/projects/project-archive";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "All Projects — Clarence Ocampo",
  description:
    "Project portfolio of Clarence Ocampo.",
};

export default function ProjectsPage() {
  return (
    <div className="flex-1 max-w-6xl w-full mx-auto px-6 py-section-sm md:px-16 md:py-section">
      <ProjectArchive projects={PROJECTS} />
    </div>
  );
}
