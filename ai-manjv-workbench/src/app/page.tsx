import Link from "next/link";
import { ProjectGrid } from "@/components/project-grid";
import { Shell } from "@/components/shell";
import { listProjects } from "@/lib/project-store";

export default async function Home() {
  const projectCards = await listProjects();

  return (
    <Shell
      title="AI 漫剧工作台"
      subtitle="面向抖音创作者的 Web 工作台：支持创意 / 小说 / 剧本导入，统一管理人物、场景、物品一致性。"
    >
      <section className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-300">MVP 主链路</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">内容导入 → 解析预览 → 资产确认 → 分镜 → 配音字幕 → 导出</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            这个版本已经按你的产品方向搭好骨架：支持从小说和剧本进入，场景与物品和人物同等重要，后续直接接 OpenAI-compatible 模型即可往里填能力。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/projects/new" className="rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950">
              新建项目
            </Link>
            <Link href="/projects" className="rounded-2xl border border-white/10 px-5 py-3 text-slate-200">
              查看项目
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          {[
            ["项目总数", String(projectCards.length)],
            ["进行中任务", String(projectCards.filter((x) => x.status === "生成中").length)],
            ["关键资产", "8"],
            ["一致性风险", String(projectCards.filter((x) => x.status === "有风险").length)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold">最近项目</h3>
          <Link href="/projects" className="text-sm text-sky-300">查看全部</Link>
        </div>
        <ProjectGrid projects={projectCards} />
      </section>
    </Shell>
  );
}
