-- CreateTable
CREATE TABLE "Shot" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "shotIndex" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "durationMs" INTEGER NOT NULL,
    "visualDescription" TEXT NOT NULL,
    "dialogueText" TEXT NOT NULL,
    "sceneName" TEXT NOT NULL,
    "characterNamesJson" TEXT NOT NULL,
    "propNamesJson" TEXT NOT NULL,
    "consistencyJson" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Shot_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Shot_projectId_shotIndex_key" ON "Shot"("projectId", "shotIndex");
