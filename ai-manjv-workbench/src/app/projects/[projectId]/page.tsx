import Link from "next/link";
import { Badge } from "@/components/badge";
import { Shell } from "@/components/shell";
import { getProjectById } from "@/lib/project-store";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return (
      <Shell title="项目不存在" subtitle="这个项目 ID 还没有被创建。">
        <Link href="/projects/new" className="inline-flex rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950">
          去创建项目
        </Link>
      </Shell>
    );
  }

  return (
    <Shell title={project.title} subtitle="项目详情页现在已经连接到 Prisma 持久化数据。">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap gap-3">
            <Badge tone="blue">来源：{project.sourceType}</Badge>
            <Badge tone="green">阶段：{project.stage}</Badge>
            <Badge tone={project.status === "有风险" ? "yellow" : project.status === "生成中" ? "blue" : "green"}>
              状态：{project.status}
            </Badge>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-400">目标时长</p>
              <p className="mt-2 text-lg font-semibold text-white">{project.duration}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-400">风格</p>
              <p className="mt-2 text-lg font-semibold text-white">{project.style}</p>
            </div>
          </div>
        </section>

        <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">下一步</h3>
          <Link href={`/projects/${project.id}/parse`} className="block rounded-2xl bg-sky-500 px-5 py-3 text-center font-medium text-slate-950">
            去解析预览
          </Link>
          <Link href={`/projects/${project.id}/assets`} className="block rounded-2xl border border-white/10 px-5 py-3 text-center text-slate-200">
            去资产中心
          </Link>
          <Link href={`/projects/${project.id}/storyboard`} className="block rounded-2xl border border-white/10 px-5 py-3 text-center text-slate-200">
            去分镜工作区
          </Link>
        </aside>
      </div>
    </Shell>
  );
}
