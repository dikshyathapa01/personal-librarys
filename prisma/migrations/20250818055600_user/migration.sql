/*
  Warnings:

  - You are about to drop the column `profile_number` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "profile_number",
ADD COLUMN     "profile_picture" TEXT;

-- CreateTable
CREATE TABLE "public"."Books" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "pages" INTEGER NOT NULL,
    "published_date" TIMESTAMP(3) NOT NULL,
    "Blurb" TEXT NOT NULL,
    "cover_image" TEXT,

    CONSTRAINT "Books_pkey" PRIMARY KEY ("id")
);
