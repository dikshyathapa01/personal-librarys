/*
  Warnings:

  - You are about to drop the column `genresId` on the `Books` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Books" DROP CONSTRAINT "Books_genresId_fkey";

-- DropForeignKey
ALTER TABLE "public"."BooksAuthors" DROP CONSTRAINT "BooksAuthors_authorsId_fkey";

-- DropForeignKey
ALTER TABLE "public"."BooksAuthors" DROP CONSTRAINT "BooksAuthors_booksId_fkey";

-- AlterTable
ALTER TABLE "public"."Books" DROP COLUMN "genresId";
