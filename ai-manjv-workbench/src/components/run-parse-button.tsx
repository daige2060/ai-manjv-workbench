"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function RunParseButton({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleClick() {
    setLoading(true);
    setMessage("");
    const response = await fetch(`/api/projects/${projectId}/parse`, {
      method: "POST",
    });

    if (!response.ok) {
      const data = (await response.json()) as { message?: string };
      setMessage(data.message ?? "解析失败");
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
        className="w-full rounded-2xl bg-sky-500 px-5 py-3 font-medium text-slate-950 disabled:opacity-60"
      >
        {loading ? "解析中..." : "重新运行解析"}
      </button>
      {message ? <p className="text-sm text-rose-300">{message}</p> : null}
    </div>
  );
}
