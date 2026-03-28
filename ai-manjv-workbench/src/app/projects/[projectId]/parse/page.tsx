import { Badge } from "@/components/badge";
import { AssetPanel } from "@/components/asset-panel";
import { RunParseButton } from "@/components/run-parse-button";
import { Shell } from "@/components/shell";
import { getProjectById } from "@/lib/project-store";

export default async function ParsePage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return (
      <Shell title="解析预览" subtitle="未找到项目。">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          项目不存在，先回到新建项目页创建一个。
        </div>
      </Shell>
    );
  }

  const parseResult = project.parseResult;

  return (
    <Shell title="解析预览" subtitle="这页现在已经连接到 Prisma 持久化的项目数据。">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1.3fr_0.9fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm font-medium text-white">源内容摘要</p>
          <p className="mt-4 text-sm leading-7 text-slate-300">{parseResult?.summary ?? "还没有解析结果。"}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="blue">来源：{project.sourceType}</Badge>
            <Badge tone="green">时长：{project.duration}</Badge>
            <Badge tone="yellow">章节：{project.chapterRange || "未填写"}</Badge>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm leading-6 text-slate-400">
            {project.rawText?.slice(0, 220) || "暂无原始文本"}
          </div>
        </section>

        <section className="space-y-6">
          <AssetPanel title="人物抽取" items={parseResult?.characters ?? []} />
          <AssetPanel title="场景抽取" items={parseResult?.locations ?? []} />
          <AssetPanel title="物品抽取" items={parseResult?.props ?? []} />
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">风险提醒</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              {(parseResult?.risks ?? ["暂无风险数据"]).map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </div>
          <RunParseButton projectId={project.id} />
        </aside>
      </div>
    </Shell>
  );
}
