-- AlterTable
ALTER TABLE "User"
ADD COLUMN "templateQuota" INTEGER,
ADD COLUMN "monthlyDocumentQuota" INTEGER,
ADD COLUMN "acceptedTermsAt" TIMESTAMP(3),
ADD COLUMN "acceptedTermsVersion" TEXT;

-- CreateTable
CREATE TABLE "UserMonthlyStat" (
    "id" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "period" TEXT NOT NULL,
    "documentCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserMonthlyStat_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserMonthlyStat_userId_idx" ON "UserMonthlyStat"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "UserMonthlyStat_userId_period_key" ON "UserMonthlyStat"("userId", "period");

-- AddForeignKey
ALTER TABLE "UserMonthlyStat" ADD CONSTRAINT "UserMonthlyStat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Backfill existing non-admin users with default quotas (10 templates, 100 documents/month)
UPDATE "User"
SET
    "templateQuota" = 10,
    "monthlyDocumentQuota" = 100
WHERE NOT ('ADMIN' = ANY("roles"))
  AND "templateQuota" IS NULL
  AND "monthlyDocumentQuota" IS NULL;
