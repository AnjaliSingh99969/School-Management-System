/*
  Warnings:

  - You are about to drop the column `class_name` on the `students` table. All the data in the column will be lost.
  - Added the required column `class` to the `students` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "students" DROP COLUMN "class_name",
ADD COLUMN     "class" TEXT NOT NULL,
ADD COLUMN     "section" TEXT;
