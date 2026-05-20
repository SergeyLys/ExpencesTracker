/*
  Warnings:

  - You are about to drop the column `amount` on the `RecurringTransaction` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "RecurringPayment_dueDate_idx";

-- DropIndex
DROP INDEX "RecurringPayment_recurringId_idx";

-- DropIndex
DROP INDEX "RecurringPayment_status_idx";

-- DropIndex
DROP INDEX "RecurringPayment_year_month_idx";

-- AlterTable
ALTER TABLE "RecurringTransaction" DROP COLUMN "amount";
