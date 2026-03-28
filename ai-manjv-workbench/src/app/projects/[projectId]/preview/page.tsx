import { Shell } from "@/components/shell";
import { getProjectById, getProjectShots } from "@/lib/project-store";

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return (
      <Shell title="预览导出" subtitle="未找到项目。">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          项目不存在，先创建一个项目。
        </div>
      </Shell>
    );
  }

  const shots = await getProjectShots(projectId);

  return (
    <Shell title="预览导出" subtitle="预览页已改为数据库读取镜头序列。">
      <div className="grid gap-6 xl:grid-cols-[320px_1fr_320px]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold text-white">镜头序列</h3>
          <div className="mt-4 space-y-3">
            {shots.map((shot) => (
              <div key={shot.id} className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <p className="text-sm font-medium text-white">镜头 {shot.index} · {shot.title}</p>
                <p className="mt-1 text-xs text-slate-400">{shot.scene}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <div className="mx-auto flex aspect-[9/16] max-w-[320px] items-center justify-center rounded-[36px] border border-white/10 bg-slate-950/80 p-6 text-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Mobile Preview</p>
              <h3 className="mt-3 text-xl font-semibold text-white">竖屏成片预览区</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">这里后续接 Remotion Player 或自定义预览播放器，加载数据库里的镜头、字幕和配音轨。</p>
            </div>
          </div>
        </section>

        <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold text-white">导出设置</h3>
          {[
            "分辨率：1080x1920",
            "编码：H.264 MP4",
            "字幕：烧录",
            "BGM：开启",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
              {item}
            </div>
          ))}
          <button className="w-full rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950">导出视频</button>
          <button className="w-full rounded-2xl border border-white/10 px-5 py-3 text-slate-200">导出无字幕版</button>
        </aside>
      </div>
    </Shell>
  );
}
