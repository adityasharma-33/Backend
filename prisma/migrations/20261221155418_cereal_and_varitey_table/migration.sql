/*
  Warnings:

  - Added the required column `DeltedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "DeltedAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "Cereal" (
    "id" TEXT NOT NULL,
    "cereal_name" VARCHAR(100) NOT NULL,
    "image_url" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cereal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Varitey" (
    "id" TEXT NOT NULL,
    "varity_name" VARCHAR(100) NOT NULL,
    "image_url" TEXT,
    "quantity" DECIMAL(10,3) NOT NULL,
    "cerealId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL
);

-- CreateIndex
CREATE INDEX "Varitey_cerealId_idx" ON "Varitey"("cerealId");

-- CreateIndex
CREATE UNIQUE INDEX "Varitey_varity_name_key" ON "Varitey"("varity_name");

-- AddForeignKey
ALTER TABLE "Varitey" ADD CONSTRAINT "Varitey_cerealId_fkey" FOREIGN KEY ("cerealId") REFERENCES "Cereal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
