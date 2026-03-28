import { NextResponse } from "next/server";
import { runParse } from "@/lib/project-store";

export async function POST(
  _request: Request,
  context: { params: Promise<{ projectId: string }> },
) {
  const { projectId } = await context.params;
  const parseResult = await runParse(projectId);

  if (!parseResult) {
    return NextResponse.json({ message: "project not found" }, { status: 404 });
  }

  return NextResponse.json({ item: parseResult });
}
