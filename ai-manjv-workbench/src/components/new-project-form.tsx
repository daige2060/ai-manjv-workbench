"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const sourceOptions = [
  { value: "idea", label: "从创意开始" },
  { value: "novel", label: "导入小说" },
  { value: "script", label: "导入剧本" },
] as const;

export function NewProjectForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [sourceType, setSourceType] = useState<(typeof sourceOptions)[number]["value"]>("novel");
  const [duration, setDuration] = useState("60 秒");
  const [style, setStyle] = useState("国漫爽文");
  const [chapterRange, setChapterRange] = useState("第1章-第3章");
  const [rawText, setRawText] = useState("林晚被全班嘲笑那天，她捏着发白的旧书包站在教室最后一排。没有人知道，她昨晚刚熬夜把最后一套模拟卷做完。班主任拿着成绩单走进来，周雯还在笑：就她，也配第一？下一秒，全班安静了。");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, sourceType, duration, style, rawText, chapterRange }),
    });

    const data = (await response.json()) as { item?: { id: string }; message?: string };

    if (!response.ok || !data.item) {
      setMessage(data.message ?? "创建失败");
      setLoading(false);
      return;
    }

    router.push(`/projects/${data.item.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm font-medium text-white">Step 1 · 选择来源</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {sourceOptions.map((item) => {
            const active = sourceType === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSourceType(item.value)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-sky-400/50 bg-sky-500/10"
                    : "border-white/10 bg-slate-950/60"
                }`}
              >
                <h3 className="font-medium text-white">{item.label}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.value === "idea" ? "一句话进入" : item.value === "novel" ? "上传或粘贴小说内容" : "已有剧本直接结构化"}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm font-medium text-white">Step 2 · 基础配置</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            项目名
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none" placeholder="比如：被看不起的穷学生逆袭" required />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            时长
            <select value={duration} onChange={(e) => setDuration(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              <option>30 秒</option>
              <option>60 秒</option>
              <option>90 秒</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
            风格
            <input value={style} onChange={(e) => setStyle(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none" placeholder="国漫 / 轻小说 / 青春校园 / 悬疑" />
          </label>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm font-medium text-white">Step 3 · 内容输入</p>
        <div className="mt-4 grid gap-4">
          <label className="grid gap-2 text-sm text-slate-300">
            章节范围（小说模式可用）
            <input value={chapterRange} onChange={(e) => setChapterRange(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none" placeholder="第1章-第3章" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            原始文本
            <textarea value={rawText} onChange={(e) => setRawText(e.target.value)} className="min-h-48 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none" placeholder="粘贴小说、剧本或创意内容" />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button disabled={loading} className="rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950 disabled:opacity-60">
          {loading ? "创建中..." : "创建项目"}
        </button>
        {message ? <span className="text-sm text-rose-300">{message}</span> : null}
      </div>
    </form>
  );
}
