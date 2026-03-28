import { AssetPanel } from "@/components/asset-panel";
import { Shell } from "@/components/shell";
import { getProjectAssets, getProjectById } from "@/lib/project-store";

export default async function AssetsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return (
      <Shell title="资产中心" subtitle="未找到项目。">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          项目不存在，先创建一个项目。
        </div>
      </Shell>
    );
  }

  const assets = await getProjectAssets(projectId);

  return (
    <Shell title="资产中心" subtitle="人物、场景、物品三库已改为数据库读取。">
      <div className="grid gap-6">
        <AssetPanel title="角色资产库" items={assets.characters} />
        <AssetPanel title="场景资产库" items={assets.locations} />
        <AssetPanel title="物品资产库" items={assets.props} />
      </div>
    </Shell>
  );
}
