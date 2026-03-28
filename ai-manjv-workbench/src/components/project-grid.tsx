import { Badge } from "@/components/badge";
import { ProjectCard } from "@/lib/types";

export function ProjectGrid({ projects }: { projects: ProjectCard[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <div key={project.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{project.sourceType}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
            </div>
            <Badge tone={project.status === "正常" ? "green" : project.status === "生成中" ? "blue" : "yellow"}>
              {project.status}
            </Badge>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
            <div>
              <p className="text-slate-500">当前阶段</p>
              <p className="mt-1 font-medium text-white">{project.stage}</p>
            </div>
            <div>
              <p className="text-slate-500">时长</p>
              <p className="mt-1 font-medium text-white">{project.duration}</p>
            </div>
            <div>
              <p className="text-slate-500">风格</p>
              <p className="mt-1 font-medium text-white">{project.style}</p>
            </div>
            <div>
              <p className="text-slate-500">更新</p>
              <p className="mt-1 font-medium text-white">{project.updatedAt}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
