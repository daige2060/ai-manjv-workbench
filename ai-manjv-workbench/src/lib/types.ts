export type SourceType = "idea" | "novel" | "script";
export type Stage =
  | "导入内容"
  | "解析预览"
  | "剧本"
  | "资产中心"
  | "分镜"
  | "配音字幕"
  | "预览导出";

export interface ProjectCard {
  id: string;
  title: string;
  sourceType: SourceType;
  stage: Stage;
  updatedAt: string;
  duration: string;
  style: string;
  status: "正常" | "生成中" | "有风险";
}

export interface AssetItem {
  id: string;
  name: string;
  type: string;
  desc: string;
  locked?: boolean;
  usageCount?: number;
  owner?: string;
  isKey?: boolean;
}

export interface ShotItem {
  id: string;
  index: number;
  title: string;
  durationMs: number;
  visual: string;
  dialogue: string;
  scene: string;
  characters: string[];
  props: string[];
  consistency: {
    character: "green" | "yellow" | "red";
    scene: "green" | "yellow" | "red";
    prop: "green" | "yellow" | "red";
  };
}

export interface ProjectRecord extends ProjectCard {
  rawText?: string;
  chapterRange?: string;
  parseResult?: {
    summary: string;
    risks: string[];
    characters: AssetItem[];
    locations: AssetItem[];
    props: AssetItem[];
  };
}
