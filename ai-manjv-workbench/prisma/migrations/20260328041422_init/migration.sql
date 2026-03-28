-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "sourceType" TEXT NOT NULL,
    "targetPlatform" TEXT NOT NULL DEFAULT 'douyin',
    "aspectRatio" TEXT NOT NULL DEFAULT '9:16',
    "targetDurationSec" INTEGER NOT NULL,
    "stylePreset" TEXT,
    "language" TEXT DEFAULT 'zh-CN',
    "adaptationStrategy" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "chapterRange" TEXT,
    "rawText" TEXT,
    "parseSummary" TEXT,
    "parseRisksJson" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
