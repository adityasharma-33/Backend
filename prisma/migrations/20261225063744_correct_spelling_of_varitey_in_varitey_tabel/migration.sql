/*
  Warnings:

  - You are about to drop the column `varity_name` on the `Varitey` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[varitey_name]` on the table `Varitey` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `varitey_name` to the `Varitey` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Varitey_varity_name_key";

-- AlterTable
ALTER TABLE "Varitey" DROP COLUMN "varity_name",
ADD COLUMN     "varitey_name" VARCHAR(100) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Varitey_varitey_name_key" ON "Varitey"("varitey_name");
