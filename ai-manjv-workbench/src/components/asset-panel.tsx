import { Badge } from "@/components/badge";
import { AssetItem } from "@/lib/types";

export function AssetPanel({
  title,
  items,
}: {
  title: string;
  items: AssetItem[];
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <Badge tone="blue">{items.length} 项</Badge>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="mt-1 text-xs text-sky-300">{item.type}</p>
              </div>
              <div className="flex gap-2">
                {item.locked ? <Badge tone="green">已锁定</Badge> : null}
                {item.isKey ? <Badge tone="yellow">关键</Badge> : null}
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.desc}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
              {item.usageCount ? <span>引用镜头 {item.usageCount}</span> : null}
              {item.owner ? <span>所属角色：{item.owner}</span> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
