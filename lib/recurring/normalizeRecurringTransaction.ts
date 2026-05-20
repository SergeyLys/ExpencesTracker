// import { Prisma } from "@/app/generated/prisma/browser";
// import { budgetInclude } from "@/lib/budget/actions/get-budget-by-id";
// import { BudgetTransaction } from "./transactions.types";



// export function normalizeRecurringTransaction(
//   tx: Prisma.BudgetPeriodGetPayload<{
//   include: typeof budgetInclude;
// }>["transactions"][number]
// ): BudgetTransaction {
//   return {
//     id: tx.id,

//     amount: tx.amount.toNumber(),

//     type: tx.type,

//     date: tx.date,

//     note: tx.note,

//     periodId: tx.periodId,

//     recurringPaymentId: tx.recurringPaymentId,

//     category: tx.category
//       ? {
//           id: tx.category.id,
//           name: tx.category.name,
//         }
//       : null,
//   };
// }