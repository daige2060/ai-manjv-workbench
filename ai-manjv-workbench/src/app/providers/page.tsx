import { Shell } from "@/components/shell";

const providers = [
  {
    name: "Primary OpenAI Gateway",
    type: "openai_compatible",
    baseUrl: "https://api.example.com/v1",
    status: "已连接",
  },
  {
    name: "Image Provider",
    type: "openai_compatible",
    baseUrl: "https://image.example.com/v1",
    status: "待测试",
  },
];

export default function ProvidersPage() {
  return (
    <Shell title="模型设置" subtitle="按任务绑定不同模型：解析、剧本、分镜、图像、配音各走各的。">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold text-white">Provider 列表</h3>
          {providers.map((provider) => (
            <div key={provider.name} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-white">{provider.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{provider.type}</p>
                </div>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-xs text-sky-300">{provider.status}</span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{provider.baseUrl}</p>
            </div>
          ))}
        </section>

        <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold text-white">任务绑定</h3>
          {[
            "解析 → gpt-4.1",
            "剧本 → gpt-4.1",
            "分镜 → gpt-4.1-mini",
            "图像 → gpt-image-1",
            "配音 → tts-1",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
              {item}
            </div>
          ))}
          <button className="w-full rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950">新增 Provider</button>
        </aside>
      </div>
    </Shell>
  );
}
