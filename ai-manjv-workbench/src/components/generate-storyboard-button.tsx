"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function GenerateStoryboardButton({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleClick() {
    setLoading(true);
    setMessage("");

    const response = await fetch(`/api/projects/${projectId}/storyboard/generate`, {
      method: "POST",
    });

    if (!response.ok) {
      const data = (await response.json()) as { message?: string };
      setMessage(data.message ?? "生成分镜失败");
      setLoading(false);
      return;
    }

    router.refresh();
    setLoading(false);
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950 disabled:opacity-60"
      >
        {loading ? "生成中..." : "重新生成分镜"}
      </button>
      {message ? <p className="text-sm text-rose-300">{message}</p> : null}
    </div>
  );
}
