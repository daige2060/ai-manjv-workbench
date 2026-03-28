import { Shell } from "@/components/shell";

export default function RendersPage() {
  return (
    <Shell title="导出记录" subtitle="这里会显示渲染任务、失败原因和最终成片。">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm leading-7 text-slate-300">
        当前先放占位页。后续接 render_jobs、最终 media_assets 和下载链接。
      </div>
    </Shell>
  );
}
