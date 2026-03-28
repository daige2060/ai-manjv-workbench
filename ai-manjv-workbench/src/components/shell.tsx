import Link from "next/link";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "项目" },
  { href: "/projects/new", label: "新建项目" },
  { href: "/providers", label: "模型设置" },
  { href: "/renders", label: "导出记录" },
];

export function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300">AI 剧作</p>
            <h1 className="mt-2 text-xl font-semibold">漫剧工作台</h1>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl border border-sky-400/20 bg-sky-500/10 p-4 text-sm text-slate-200">
            <p className="font-medium text-sky-300">当前产品重点</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
              <li>支持创意 / 小说 / 剧本导入</li>
              <li>角色、场景、物品三类资产一致性</li>
              <li>OpenAI-compatible 模型自由接入</li>
            </ul>
          </div>
        </aside>

        <main className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 backdrop-blur">
          <header className="mb-6 flex flex-col gap-2 border-b border-white/10 pb-5">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            {subtitle ? <p className="text-sm text-slate-400">{subtitle}</p> : null}
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
