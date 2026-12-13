
import { NextResponse } from "next/server";
import { getFeaturedProject } from "@/lib/projects";

export async function GET() {
  try {
    const featuredProject = await getFeaturedProject();

    return NextResponse.json({
      success: true,
      ...featuredProject,
    });
  } catch (error) {
    console.error("GitHub integration error:", error);

    return NextResponse.json(
      {
        success: false,
        status: "error",
        project: null,
        message: "Unable to retrieve GitHub project information.",
      },
      { status: 500 }
    );
  }
}
