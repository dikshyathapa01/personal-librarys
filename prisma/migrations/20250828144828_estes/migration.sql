/*
  Warnings:

  - Added the required column `genresId` to the `Books` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Books" ADD COLUMN     "genresId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "public"."UserRead" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "bookId" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "review" TEXT,
    "favorites" TEXT NOT NULL,
    "summary" TEXT,
    "current_page" INTEGER NOT NULL,
    "reading_goal" TIMESTAMP(3) NOT NULL,
    "rating" INTEGER,

    CONSTRAINT "UserRead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Note" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Note_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Books" ADD CONSTRAINT "Books_genresId_fkey" FOREIGN KEY ("genresId") REFERENCES "public"."Genres"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BooksAuthors" ADD CONSTRAINT "BooksAuthors_booksId_fkey" FOREIGN KEY ("booksId") REFERENCES "public"."Books"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BooksAuthors" ADD CONSTRAINT "BooksAuthors_authorsId_fkey" FOREIGN KEY ("authorsId") REFERENCES "public"."Authors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UserRead" ADD CONSTRAINT "UserRead_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UserRead" ADD CONSTRAINT "UserRead_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "public"."Books"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Note" ADD CONSTRAINT "Note_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
