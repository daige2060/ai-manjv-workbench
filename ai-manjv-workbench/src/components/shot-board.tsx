"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/badge";
import { ShotItem } from "@/lib/types";

function toneLabel(value: "green" | "yellow" | "red") {
  return value === "green" ? "green" : value === "yellow" ? "yellow" : "red";
}

function ShotEditor({ shot }: { shot: ShotItem }) {
  const router = useRouter();
  const [title, setTitle] = useState(shot.title);
  const [visual, setVisual] = useState(shot.visual);
  const [dialogue, setDialogue] = useState(shot.dialogue);
  const [scene, setScene] = useState(shot.scene);
  const [durationMs, setDurationMs] = useState(String(shot.durationMs));
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function save() {
    setLoading(true);
    await fetch(`/api/shots/${shot.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        visual,
        dialogue,
        scene,
        durationMs: Number(durationMs),
      }),
    });
    setLoading(false);
    setOpen(false);
    router.refresh();
  }

  return (
    <div className="mt-4 space-y-2 text-sm text-slate-300">
      <button className="w-full rounded-2xl bg-sky-500 px-4 py-2 font-medium text-slate-950">单镜头重生成</button>
      <button onClick={() => setOpen((v) => !v)} className="w-full rounded-2xl border border-white/10 px-4 py-2">
        {open ? "收起编辑器" : "编辑镜头属性"}
      </button>
      {open ? (
        <div className="space-y-3 rounded-2xl border border-white/10 bg-black/20 p-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 outline-none" />
          <input value={scene} onChange={(e) => setScene(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 outline-none" />
          <input value={durationMs} onChange={(e) => setDurationMs(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 outline-none" />
          <textarea value={visual} onChange={(e) => setVisual(e.target.value)} className="min-h-24 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 outline-none" />
          <textarea value={dialogue} onChange={(e) => setDialogue(e.target.value)} className="min-h-20 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 outline-none" />
          <button onClick={save} disabled={loading} className="w-full rounded-xl bg-emerald-500 px-3 py-2 font-medium text-slate-950 disabled:opacity-60">
            {loading ? "保存中..." : "保存镜头"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function ShotBoard({ shots }: { shots: ShotItem[] }) {
  return (
    <div className="space-y-4">
      {shots.map((shot) => (
        <div key={shot.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <Badge tone="blue">镜头 {shot.index}</Badge>
                <h3 className="text-lg font-semibold text-white">{shot.title}</h3>
                <span className="text-sm text-slate-400">{(shot.durationMs / 1000).toFixed(1)}s</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{shot.visual}</p>
              <p className="mt-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm text-slate-200">
                台词：{shot.dialogue}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                <span>场景：{shot.scene}</span>
                <span>角色：{shot.characters.join(" / ") || "未绑定"}</span>
                <span>物品：{shot.props.join(" / ") || "未绑定"}</span>
              </div>
            </div>
            <div className="min-w-72 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm font-medium text-white">一致性状态</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone={toneLabel(shot.consistency.character)}>人物</Badge>
                <Badge tone={toneLabel(shot.consistency.scene)}>场景</Badge>
                <Badge tone={toneLabel(shot.consistency.prop)}>物品</Badge>
              </div>
              <ShotEditor shot={shot} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
