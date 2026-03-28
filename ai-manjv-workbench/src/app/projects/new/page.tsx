import { NewProjectForm } from "@/components/new-project-form";
import { Shell } from "@/components/shell";

export default function NewProjectPage() {
  return (
    <Shell title="新建项目" subtitle="先选内容入口，再决定时长、风格与改编策略。">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <NewProjectForm />
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">右侧建议</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              <li>抖音竖屏建议控制在 8~12 个镜头</li>
              <li>3 秒内要有强钩子</li>
              <li>先确认人物 / 场景 / 物品，再进入分镜</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-sky-400/20 bg-sky-500/10 p-5 text-sm leading-6 text-slate-300">
            这页现在已经不是纯展示了，能真实提交到 `/api/projects`，创建后会跳转到项目详情页。
          </div>
        </aside>
      </div>
    </Shell>
  );
}
