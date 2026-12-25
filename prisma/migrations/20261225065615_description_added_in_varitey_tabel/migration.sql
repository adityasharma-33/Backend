/*
  Warnings:

  - Added the required column `description` to the `Varitey` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Varitey" ADD COLUMN     "description" VARCHAR(200) NOT NULL;
