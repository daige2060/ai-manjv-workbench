import { NextResponse } from "next/server";
import { createProject, listProjects } from "@/lib/project-store";

export async function GET() {
  return NextResponse.json({ items: await listProjects() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    title?: string;
    sourceType?: "idea" | "novel" | "script";
    duration?: string;
    style?: string;
    rawText?: string;
    chapterRange?: string;
  };

  if (!body.title || !body.sourceType) {
    return NextResponse.json(
      { message: "title 和 sourceType 必填" },
      { status: 400 },
    );
  }

  const project = await createProject({
    title: body.title,
    sourceType: body.sourceType,
    duration: body.duration ?? "60 秒",
    style: body.style ?? "国漫",
    rawText: body.rawText,
    chapterRange: body.chapterRange,
  });

  return NextResponse.json({ item: project }, { status: 201 });
}
