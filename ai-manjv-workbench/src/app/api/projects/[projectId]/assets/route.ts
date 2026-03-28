import { NextResponse } from "next/server";
import { getProjectAssets } from "@/lib/project-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ projectId: string }> },
) {
  const { projectId } = await context.params;
  const assets = await getProjectAssets(projectId);
  return NextResponse.json({ item: assets });
}
