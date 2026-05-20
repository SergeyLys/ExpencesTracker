/*
  Warnings:

  - You are about to drop the column `salaryTransactionId` on the `BudgetPeriod` table. All the data in the column will be lost.
  - You are about to drop the column `recurringId` on the `Transaction` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "RecurringPaymentStatus" AS ENUM ('unpaid', 'paid', 'skipped');

-- DropForeignKey
ALTER TABLE "BudgetPeriod" DROP CONSTRAINT "BudgetPeriod_salaryTransactionId_fkey";

-- DropForeignKey
ALTER TABLE "Transaction" DROP CONSTRAINT "Transaction_recurringId_fkey";

-- DropIndex
DROP INDEX "BudgetPeriod_salaryTransactionId_key";

-- DropIndex
DROP INDEX "Transaction_recurringId_idx";

-- AlterTable
ALTER TABLE "BudgetPeriod" DROP COLUMN "salaryTransactionId";

-- AlterTable
ALTER TABLE "RecurringTransaction" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Transaction" DROP COLUMN "recurringId";

-- CreateTable
CREATE TABLE "RecurringPayment" (
    "id" TEXT NOT NULL,
    "recurringId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "status" "RecurringPaymentStatus" NOT NULL DEFAULT 'unpaid',
    "transactionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RecurringPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RecurringPayment_transactionId_key" ON "RecurringPayment"("transactionId");

-- CreateIndex
CREATE INDEX "RecurringPayment_year_month_idx" ON "RecurringPayment"("year", "month");

-- CreateIndex
CREATE INDEX "RecurringPayment_status_idx" ON "RecurringPayment"("status");

-- CreateIndex
CREATE INDEX "RecurringPayment_dueDate_idx" ON "RecurringPayment"("dueDate");

-- CreateIndex
CREATE INDEX "RecurringPayment_recurringId_idx" ON "RecurringPayment"("recurringId");

-- CreateIndex
CREATE UNIQUE INDEX "RecurringPayment_recurringId_year_month_key" ON "RecurringPayment"("recurringId", "year", "month");

-- CreateIndex
CREATE INDEX "BudgetPeriod_startsAt_idx" ON "BudgetPeriod"("startsAt");

-- CreateIndex
CREATE INDEX "BudgetPeriod_endsAt_idx" ON "BudgetPeriod"("endsAt");

-- CreateIndex
CREATE INDEX "RecurringTransaction_isActive_idx" ON "RecurringTransaction"("isActive");

-- CreateIndex
CREATE INDEX "RecurringTransaction_categoryId_idx" ON "RecurringTransaction"("categoryId");

-- CreateIndex
CREATE INDEX "Transaction_periodId_idx" ON "Transaction"("periodId");

-- CreateIndex
CREATE INDEX "Transaction_categoryId_idx" ON "Transaction"("categoryId");

-- AddForeignKey
ALTER TABLE "RecurringPayment" ADD CONSTRAINT "RecurringPayment_recurringId_fkey" FOREIGN KEY ("recurringId") REFERENCES "RecurringTransaction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RecurringPayment" ADD CONSTRAINT "RecurringPayment_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;
