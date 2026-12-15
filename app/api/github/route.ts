import { getRepositories, enrichRepository } from "@/lib/github";
import { selectFeaturedProject } from "@/lib/projects";

export async function GET() {
  try {
    const repositories = await getRepositories();
    const selection = selectFeaturedProject(repositories);
    const project = selection.project
      ? await enrichRepository(selection.project)
      : null;

    return Response.json({
      success: true,
      ...selection,
      project,
    });
  } catch (error) {
    console.error(
      "GitHub integration error:",
      error instanceof Error ? error.name : "Unknown error",
    );

    return Response.json(
      {
        success: false,
        status: "error",
        project: null,
        message: "Unable to retrieve GitHub project information.",
      },
      { status: 503 },
    );
  }
}
