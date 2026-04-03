-- CreateTable
CREATE TABLE "public"."Authors" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "bio" TEXT,

    CONSTRAINT "Authors_pkey" PRIMARY KEY ("id")
);
