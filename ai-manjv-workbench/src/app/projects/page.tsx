import { ProjectGrid } from "@/components/project-grid";
import { Shell } from "@/components/shell";
import { listProjects } from "@/lib/project-store";

export default async function ProjectsPage() {
  const projectCards = await listProjects();

  return (
    <Shell title="项目列表" subtitle="按来源、阶段和风格管理你的漫剧项目。">
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          ["来源", "创意 / 小说 / 剧本"],
          ["目标平台", "抖音 9:16"],
          ["筛选重点", "优先看有风险项目"],
          ["工作方式", "局部修改，不全量重做"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
            <p className="mt-2 text-sm text-slate-200">{value}</p>
          </div>
        ))}
      </div>
      <ProjectGrid projects={projectCards} />
    </Shell>
  );
}
