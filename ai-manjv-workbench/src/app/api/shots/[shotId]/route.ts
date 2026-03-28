import { NextResponse } from "next/server";
import { updateShot } from "@/lib/shot-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ shotId: string }> },
) {
  const { shotId } = await context.params;
  const body = (await request.json()) as {
    title?: string;
    durationMs?: number;
    visual?: string;
    dialogue?: string;
    scene?: string;
  };

  const shot = await updateShot(shotId, body);
  if (!shot) {
    return NextResponse.json({ message: "shot not found" }, { status: 404 });
  }

  return NextResponse.json({ item: shot });
}
