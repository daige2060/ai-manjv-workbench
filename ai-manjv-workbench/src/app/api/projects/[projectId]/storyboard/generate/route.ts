import { NextResponse } from "next/server";
import { generateStoryboard } from "@/lib/project-store";

export async function POST(
  _request: Request,
  context: { params: Promise<{ projectId: string }> },
) {
  const { projectId } = await context.params;
  const shots = await generateStoryboard(projectId);

  if (!shots) {
    return NextResponse.json({ message: "project not found" }, { status: 404 });
  }

  return NextResponse.json({ items: shots });
}
