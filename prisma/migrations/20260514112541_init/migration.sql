/*
  Warnings:

  - You are about to drop the column `transactionId` on the `RecurringPayment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[recurringPaymentId]` on the table `Transaction` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "RecurringPayment" DROP CONSTRAINT "RecurringPayment_transactionId_fkey";

-- DropIndex
DROP INDEX "RecurringPayment_transactionId_key";

-- AlterTable
ALTER TABLE "RecurringPayment" DROP COLUMN "transactionId";

-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "recurringPaymentId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Transaction_recurringPaymentId_key" ON "Transaction"("recurringPaymentId");

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_recurringPaymentId_fkey" FOREIGN KEY ("recurringPaymentId") REFERENCES "RecurringPayment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
