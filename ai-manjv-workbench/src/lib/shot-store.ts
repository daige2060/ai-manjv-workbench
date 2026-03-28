import { prisma } from "@/lib/prisma";
import { ShotItem } from "@/lib/types";

export async function updateShot(
  shotId: string,
  input: Partial<{
    title: string;
    durationMs: number;
    visual: string;
    dialogue: string;
    scene: string;
  }>,
) {
  const shot = await prisma.shot.findUnique({ where: { id: shotId } });
  if (!shot) return null;

  const updated = await prisma.shot.update({
    where: { id: shotId },
    data: {
      title: input.title ?? shot.title,
      durationMs: input.durationMs ?? shot.durationMs,
      visualDescription: input.visual ?? shot.visualDescription,
      dialogueText: input.dialogue ?? shot.dialogueText,
      sceneName: input.scene ?? shot.sceneName,
    },
  });

  return {
    id: updated.id,
    index: updated.shotIndex,
    title: updated.title,
    durationMs: updated.durationMs,
    visual: updated.visualDescription,
    dialogue: updated.dialogueText,
    scene: updated.sceneName,
    characters: JSON.parse(updated.characterNamesJson) as string[],
    props: JSON.parse(updated.propNamesJson) as string[],
    consistency: JSON.parse(updated.consistencyJson) as ShotItem["consistency"],
  };
}
