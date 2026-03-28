import { NextResponse } from "next/server";
import { getProjectById } from "@/lib/project-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ projectId: string }> },
) {
  const { projectId } = await context.params;
  const project = await getProjectById(projectId);

  if (!project) {
    return NextResponse.json({ message: "project not found" }, { status: 404 });
  }

  return NextResponse.json({ item: project });
}
