import { GenerateStoryboardButton } from "@/components/generate-storyboard-button";
import { ShotBoard } from "@/components/shot-board";
import { Shell } from "@/components/shell";
import { getProjectById, getProjectShots } from "@/lib/project-store";

export default async function StoryboardPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return (
      <Shell title="分镜工作区" subtitle="未找到项目。">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          项目不存在，先创建一个项目。
        </div>
      </Shell>
    );
  }

  const shots = await getProjectShots(projectId);
  const totalMs = shots.reduce((sum, shot) => sum + shot.durationMs, 0);
  const riskCount = shots.filter(
    (shot) =>
      shot.consistency.character !== "green" ||
      shot.consistency.scene !== "green" ||
      shot.consistency.prop !== "green",
  ).length;

  return (
    <Shell title="分镜工作区" subtitle="镜头已经改成数据库驱动，可重新生成并持久化。">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="grid flex-1 gap-4 md:grid-cols-4">
          {[
            ["当前版本", "v0.1"],
            ["总镜头数", String(shots.length)],
            ["建议片长", `${(totalMs / 1000).toFixed(1)} 秒`],
            ["一致性风险", `${riskCount} 个`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
              <p className="mt-2 text-lg font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
        <GenerateStoryboardButton projectId={project.id} />
      </div>
      <ShotBoard shots={shots} />
    </Shell>
  );
}
