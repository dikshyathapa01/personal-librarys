/*
  Warnings:

  - You are about to drop the `Genre` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `genresId` to the `Books` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Books" ADD COLUMN     "genresId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "public"."Genre";

-- CreateTable
CREATE TABLE "public"."Genres" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Genres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BooksAuthors" (
    "id" SERIAL NOT NULL,
    "booksId" INTEGER NOT NULL,
    "authorsId" INTEGER NOT NULL,

    CONSTRAINT "BooksAuthors_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Books" ADD CONSTRAINT "Books_genresId_fkey" FOREIGN KEY ("genresId") REFERENCES "public"."Genres"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BooksAuthors" ADD CONSTRAINT "BooksAuthors_booksId_fkey" FOREIGN KEY ("booksId") REFERENCES "public"."Books"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BooksAuthors" ADD CONSTRAINT "BooksAuthors_authorsId_fkey" FOREIGN KEY ("authorsId") REFERENCES "public"."Authors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
