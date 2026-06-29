/*
  Warnings:

  - You are about to drop the column `anoPublicação` on the `livros` table. All the data in the column will be lost.
  - Added the required column `anoPublicacao` to the `livros` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "livros" DROP COLUMN "anoPublicação",
ADD COLUMN     "anoPublicacao" INTEGER NOT NULL;
