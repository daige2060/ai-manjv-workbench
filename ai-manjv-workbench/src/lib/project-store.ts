import { ProjectSourceType, ProjectStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AssetItem, ProjectRecord, ShotItem, SourceType } from "@/lib/types";
import { characters, locations, props, shots as mockShots } from "@/lib/mock-data";

function cloneAssets(items: AssetItem[]) {
  return items.map((item) => ({ ...item }));
}

function buildParseResult(rawText: string | null | undefined, sourceType: SourceType) {
  const text = rawText?.trim() || "未提供正文，当前为演示解析结果。";
  const short = text.length > 120 ? `${text.slice(0, 120)}...` : text;

  return {
    summary:
      sourceType === "novel"
        ? `已按小说入口解析：${short}`
        : sourceType === "script"
          ? `已按剧本入口解析：${short}`
          : `已按创意入口解析：${short}`,
    risks: [
      "部分代词指代可能有歧义，需要人工确认角色归属",
      "场景名称可能存在合并空间，建议确认是否同一地点",
      "关键物品出现顺序需要结合最终 60 秒节奏再裁剪",
    ],
    characters: cloneAssets(characters),
    locations: cloneAssets(locations),
    props: cloneAssets(props),
  };
}

function buildStoryboard(_rawText: string | null | undefined, _sourceType: SourceType): ShotItem[] {
  return mockShots.map((shot) => ({ ...shot }));
}

function mapDuration(value: string) {
  const num = Number.parseInt(value, 10);
  return Number.isNaN(num) ? 60 : num;
}

function mapAsset(record: {
  id: string;
  name: string;
  type: string;
  desc: string;
  locked: boolean;
  usageCount: number;
  owner: string | null;
  isKey: boolean;
}): AssetItem {
  return {
    id: record.id,
    name: record.name,
    type: record.type,
    desc: record.desc,
    locked: record.locked,
    usageCount: record.usageCount,
    owner: record.owner ?? undefined,
    isKey: record.isKey,
  };
}

function mapShot(record: {
  id: string;
  shotIndex: number;
  title: string;
  durationMs: number;
  visualDescription: string;
  dialogueText: string;
  sceneName: string;
  characterNamesJson: string;
  propNamesJson: string;
  consistencyJson: string;
}): ShotItem {
  return {
    id: record.id,
    index: record.shotIndex,
    title: record.title,
    durationMs: record.durationMs,
    visual: record.visualDescription,
    dialogue: record.dialogueText,
    scene: record.sceneName,
    characters: JSON.parse(record.characterNamesJson) as string[],
    props: JSON.parse(record.propNamesJson) as string[],
    consistency: JSON.parse(record.consistencyJson) as ShotItem["consistency"],
  };
}

function mapProject(record: {
  id: string;
  title: string;
  sourceType: ProjectSourceType;
  targetDurationSec: number;
  stylePreset: string | null;
  status: ProjectStatus;
  chapterRange: string | null;
  rawText: string | null;
  parseSummary: string | null;
  parseRisksJson: string | null;
  createdAt: Date;
  updatedAt: Date;
  characters?: Array<{
    id: string;
    name: string;
    type: string;
    desc: string;
    locked: boolean;
    usageCount: number;
    owner: string | null;
    isKey: boolean;
  }>;
  locations?: Array<{
    id: string;
    name: string;
    type: string;
    desc: string;
    locked: boolean;
    usageCount: number;
    owner: string | null;
    isKey: boolean;
  }>;
  props?: Array<{
    id: string;
    name: string;
    type: string;
    desc: string;
    locked: boolean;
    usageCount: number;
    owner: string | null;
    isKey: boolean;
  }>;
}): ProjectRecord {
  const sourceType = record.sourceType as SourceType;
  const risks = record.parseRisksJson ? (JSON.parse(record.parseRisksJson) as string[]) : [];
  const parseResult = record.parseSummary
    ? {
        summary: record.parseSummary,
        risks,
        characters: (record.characters ?? []).map(mapAsset),
        locations: (record.locations ?? []).map(mapAsset),
        props: (record.props ?? []).map(mapAsset),
      }
    : undefined;

  return {
    id: record.id,
    title: record.title,
    sourceType,
    stage: "解析预览",
    updatedAt: record.updatedAt.toLocaleString("zh-CN"),
    duration: `${record.targetDurationSec} 秒`,
    style: record.stylePreset ?? "未设定",
    status: record.status === "failed" ? "有风险" : record.status === "generating" ? "生成中" : "正常",
    chapterRange: record.chapterRange ?? undefined,
    rawText: record.rawText ?? undefined,
    parseResult,
  };
}

async function replaceAssets(projectId: string, parseResult: ReturnType<typeof buildParseResult>) {
  await prisma.character.deleteMany({ where: { projectId } });
  await prisma.locationAsset.deleteMany({ where: { projectId } });
  await prisma.prop.deleteMany({ where: { projectId } });

  await prisma.character.createMany({
    data: parseResult.characters.map((item) => ({
      projectId,
      name: item.name,
      type: item.type,
      desc: item.desc,
      locked: Boolean(item.locked),
      usageCount: item.usageCount ?? 0,
      owner: item.owner ?? null,
      isKey: Boolean(item.isKey),
    })),
  });

  await prisma.locationAsset.createMany({
    data: parseResult.locations.map((item) => ({
      projectId,
      name: item.name,
      type: item.type,
      desc: item.desc,
      locked: Boolean(item.locked),
      usageCount: item.usageCount ?? 0,
      owner: item.owner ?? null,
      isKey: Boolean(item.isKey),
    })),
  });

  await prisma.prop.createMany({
    data: parseResult.props.map((item) => ({
      projectId,
      name: item.name,
      type: item.type,
      desc: item.desc,
      locked: Boolean(item.locked),
      usageCount: item.usageCount ?? 0,
      owner: item.owner ?? null,
      isKey: Boolean(item.isKey),
    })),
  });
}

async function replaceShots(projectId: string, shotItems: ShotItem[]) {
  await prisma.shot.deleteMany({ where: { projectId } });
  await prisma.shot.createMany({
    data: shotItems.map((shot) => ({
      projectId,
      shotIndex: shot.index,
      title: shot.title,
      durationMs: shot.durationMs,
      visualDescription: shot.visual,
      dialogueText: shot.dialogue,
      sceneName: shot.scene,
      characterNamesJson: JSON.stringify(shot.characters),
      propNamesJson: JSON.stringify(shot.props),
      consistencyJson: JSON.stringify(shot.consistency),
    })),
  });
}

export async function listProjects() {
  const rows = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map(mapProject);
}

export async function getProjectById(id: string) {
  const row = await prisma.project.findUnique({
    where: { id },
    include: {
      characters: true,
      locations: true,
      props: true,
    },
  });
  return row ? mapProject(row) : null;
}

export async function getProjectAssets(projectId: string) {
  const [characterRows, locationRows, propRows] = await Promise.all([
    prisma.character.findMany({ where: { projectId }, orderBy: { createdAt: "asc" } }),
    prisma.locationAsset.findMany({ where: { projectId }, orderBy: { createdAt: "asc" } }),
    prisma.prop.findMany({ where: { projectId }, orderBy: { createdAt: "asc" } }),
  ]);

  return {
    characters: characterRows.map(mapAsset),
    locations: locationRows.map(mapAsset),
    props: propRows.map(mapAsset),
  };
}

export async function getProjectShots(projectId: string) {
  const rows = await prisma.shot.findMany({ where: { projectId }, orderBy: { shotIndex: "asc" } });
  return rows.map(mapShot);
}

export async function createProject(input: {
  title: string;
  sourceType: SourceType;
  duration: string;
  style: string;
  rawText?: string;
  chapterRange?: string;
}) {
  const parseResult = buildParseResult(input.rawText, input.sourceType);
  const shotItems = buildStoryboard(input.rawText, input.sourceType);
  const row = await prisma.project.create({
    data: {
      title: input.title,
      sourceType: input.sourceType,
      targetDurationSec: mapDuration(input.duration),
      stylePreset: input.style,
      status: "generating",
      chapterRange: input.chapterRange,
      rawText: input.rawText,
      parseSummary: parseResult.summary,
      parseRisksJson: JSON.stringify(parseResult.risks),
    },
  });

  await replaceAssets(row.id, parseResult);
  await replaceShots(row.id, shotItems);
  const full = await getProjectById(row.id);
  return full!;
}

export async function runParse(projectId: string) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return null;

  const parseResult = buildParseResult(project.rawText, project.sourceType as SourceType);
  const shotItems = buildStoryboard(project.rawText, project.sourceType as SourceType);

  await prisma.project.update({
    where: { id: projectId },
    data: {
      parseSummary: parseResult.summary,
      parseRisksJson: JSON.stringify(parseResult.risks),
      status: "ready",
    },
  });

  await replaceAssets(projectId, parseResult);
  await replaceShots(projectId, shotItems);
  return parseResult;
}

export async function generateStoryboard(projectId: string) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return null;
  const shotItems = buildStoryboard(project.rawText, project.sourceType as SourceType);
  await replaceShots(projectId, shotItems);
  return shotItems;
}
