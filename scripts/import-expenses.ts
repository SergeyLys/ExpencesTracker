/**
 * Standalone import: reads `data/exp_formatted.xlsx` and writes to Postgres
 * using the same Prisma client setup as Next.js (`lib/prisma.ts`).
 *
 * Usage:
 *   pnpm run import:expenses
 *   pnpm run import:expenses -- --dry-run
 *
 * Requires `DATABASE_URL` in `.env` (same as the app).
 */
import "dotenv/config";
import * as fs from "node:fs";
import * as path from "node:path";
import * as XLSX from "xlsx";
import { Prisma, TransactionType } from "../app/generated/prisma/client";
import prisma from "../lib/prisma";

const DEFAULT_FILE = path.join(process.cwd(), "data", "exp_formatted.xlsx");

/** Raw sheet labels (Russian / mixed) -> normalized English category `name` */
const CATEGORY_ALIASES: Record<string, string> = {
  долг: "debt",
  продукты: "groceries",
  дом: "home",
  др: "fun",
  бенз: "petrol",
  мойка: "car",
  аптека: "farmacy",
  стоматология: "medicine",
  парковка: "parking",
  щетка: "electronics",
  вещи: "clothes",
  росман: "home",
  подарок: "gifts",
  посылки: "delivery",
  игрушки: "kids",
  media: "subscriptions",
  квартира: "rent",
  налог: "tax_pit",
  страховка: "insurance",
  бухгалтер: "accountant service",
  зал: "sport",
  пивас: "fun",
  подарки: "gifts",
  машина: "car",
  documents: "documents",
  undefined: "other",
  развлечения: "fun",
  church: "charity",
  садик: "kids",
};

type ExcelRow = {
  Date?: string | number;
  Amount?: string | number;
  Category?: string | number;
  Type?: string;
};

type PeriodRange = {
  title: string;
  startsAt: Date;
  endsAt: Date | null;
};

function normalizeCategory(raw: unknown): string {
  const key = String(raw ?? "")
    .trim()
    .toLowerCase();
  if (!key) return "other";
  return CATEGORY_ALIASES[key] ?? key;
}

function parseAmount(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const n = Number(String(value).replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function parseDate(value: unknown): Date | null {
  if (value === undefined || value === null || value === "") return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = XLSX.SSF.parse_date_code(value);
    if (!d) return null;
    return new Date(Date.UTC(d.y, d.m - 1, d.d));
  }
  const raw = String(value).trim();
  const [day, month, year] = raw.split(".").map((s) => s.trim());
  if (!day || !month || !year) return null;
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  if (![d, m, y].every((n) => Number.isFinite(n))) return null;
  const date = new Date(Date.UTC(y, m - 1, d));
  return Number.isNaN(date.getTime()) ? null : date;
}

function isIncomeRow(row: ExcelRow): boolean {
  return String(row.Type ?? "")
    .trim()
    .toLowerCase() === "income";
}

function buildPeriodRanges(rows: ExcelRow[]): PeriodRange[] {
  const incomeDates = rows
    .filter(isIncomeRow)
    .map((r) => parseDate(r.Date))
    .filter((d): d is Date => d !== null)
    .sort((a, b) => a.getTime() - b.getTime());

  if (incomeDates.length === 0) return [];

  const ranges: PeriodRange[] = [];
  for (let i = 0; i < incomeDates.length; i++) {
    const startsAt = incomeDates[i];
    const nextStart = incomeDates[i + 1];
    const endsAt = nextStart
      ? new Date(nextStart.getTime() - 24 * 60 * 60 * 1000)
      : null;

    const title = startsAt.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
    ranges.push({ title, startsAt, endsAt });
  }
  return ranges;
}

async function getOrCreateBudgetPeriods(ranges: PeriodRange[]) {
  const created = await Promise.all(
    ranges.map(async (range) => {
      const existing = await prisma.budgetPeriod.findFirst({
        where: {
          startsAt: range.startsAt,
          endsAt: range.endsAt,
        },
      });

      if (existing) return existing;

      return prisma.budgetPeriod.create({
        data: {
          title: range.title,
          startsAt: range.startsAt,
          ...(range.endsAt !== null ? { endsAt: range.endsAt } : {}),
        },
      });
    }),
  );

  return created.sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
}

function findPeriodIdForDate(
  date: Date,
  periods: Array<{ id: string; startsAt: Date; endsAt: Date | null }>,
): string | null {
  const target = date.getTime();
  const sorted = [...periods].sort(
    (a, b) => a.startsAt.getTime() - b.startsAt.getTime(),
  );

  const matches = sorted.filter((p) => {
    const start = p.startsAt.getTime();
    if (target < start) return false;
    if (p.endsAt === null) return true;
    return target <= p.endsAt.getTime();
  });

  if (matches.length > 0) {
    return matches.reduce((latest, p) =>
      p.startsAt.getTime() >= latest.startsAt.getTime() ? p : latest,
    ).id;
  }

  const openPeriods = sorted.filter((p) => p.endsAt === null);
  if (openPeriods.length === 0) return null;

  const latestOpen = openPeriods.reduce((latest, p) =>
    p.startsAt.getTime() >= latest.startsAt.getTime() ? p : latest,
  );

  if (target >= latestOpen.startsAt.getTime()) {
    return latestOpen.id;
  }

  const closedEnds = sorted
    .map((p) => p.endsAt?.getTime())
    .filter((t): t is number => t !== undefined && t !== null);
  const lastClosedEnd =
    closedEnds.length > 0 ? Math.max(...closedEnds) : null;

  if (lastClosedEnd !== null && target > lastClosedEnd) {
    return latestOpen.id;
  }

  return null;
}

function readAllRows(filePath: string): ExcelRow[] {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const workbook = XLSX.readFile(filePath);
  return workbook.SheetNames.flatMap((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json<ExcelRow>(sheet, {
      defval: undefined,
      raw: false,
      dateNF: "dd.mm.yyyy",
    });
  });
}

async function getOrCreateCategoryId(
  cache: Map<string, string>,
  normalizedName: string,
  type: TransactionType,
): Promise<string> {
  const cached = cache.get(normalizedName);
  if (cached) return cached;

  let category = await prisma.category.findFirst({
    where: { name: normalizedName },
  });
  if (!category) {
    category = await prisma.category.create({
      data: {
        name: normalizedName,
        type,
      },
    });
  }
  cache.set(normalizedName, category.id);
  return category.id;
}

const recurringCategories = [
  "subscriptions",
  "tax_pit",
  "tax_zus",
  "insurance",
  "accountant service",
  "rent",
"phone",
"apple",
"youtube",
];

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const fileArg = process.argv.find((a) => a.startsWith("--file="));
  const filePath = fileArg?.slice("--file=".length) ?? DEFAULT_FILE;

  const rows = readAllRows(filePath);
  const categoryCache = new Map<string, string>();
  let imported = 0;
  let skipped = [];

  console.log(`Importing ${rows.length} rows...`);

  const periodRanges = buildPeriodRanges(rows);
  const periods = dryRun ? [] : await getOrCreateBudgetPeriods(periodRanges);

  for (const row of rows) {
    const date = parseDate(row.Date);
    
    const amount = parseAmount(row.Amount);
    
    let categoryName = normalizeCategory(row.Category);

    const transactionType = isIncomeRow(row)
      ? TransactionType.income
      : TransactionType.expense;

    if (transactionType === TransactionType.income) {
      categoryName = "salary";
    }

    if (row.Type === "zus") {
      categoryName = "tax_zus";
    }

    if (row.Type === "mobile") {
      categoryName = "phone";
    }

    if (row.Type === "apple") {
      categoryName = "apple";
    }

    if (row.Type === "youtube") {
      categoryName = "youtube";
    }


    if (date === null || amount === null) {
      skipped.push(row);
      continue;
    }

    if (dryRun) {
      const periodId = findPeriodIdForDate(date, [
        ...periodRanges.map((p) => ({
          id: p.title,
          startsAt: p.startsAt,
          endsAt: p.endsAt,
        })),
      ]);
      console.log(
        `[dry-run] ${date.toISOString().slice(0, 10)} | ${amount} | ${categoryName} | ${transactionType} | period=${periodId ?? "none"}`,
      );
      imported++;
      continue;
    }

    try {
      const categoryId = await getOrCreateCategoryId(
        categoryCache,
        categoryName,
        transactionType
      );

      const periodId = findPeriodIdForDate(date, periods);

      const normalizedCategory = categoryName.trim().toLowerCase();

      let recurringPaymentId: string | null = null;

      const isRecurring =
        transactionType === TransactionType.expense &&
        recurringCategories.includes(normalizedCategory);

      if (isRecurring) {
        let recurring = await prisma.recurringTransaction.findFirst({
          where: {
            title: normalizedCategory,
            categoryId,
            isActive: true,
          },
        });

        if (!recurring) {
          recurring = await prisma.recurringTransaction.create({
            data: {
              title: normalizedCategory,
              type: TransactionType.expense,
              categoryId,
              dayOfMonth: date.getDate(),
              startDate: date,
              isActive: true,
            },
          });
        }

        const year = date.getFullYear();
        const month = date.getMonth() + 1;

        const recurringPayment = await prisma.recurringPayment.create({
            data: {
              recurringId: recurring.id,
              year,
              month,
              dueDate: new Date(year, month - 1, recurring.dayOfMonth),
              amount: new Prisma.Decimal(amount.toFixed(2)),
              status: "unpaid",
            },
          });

        recurringPaymentId = recurringPayment.id;
      }

      await prisma.transaction.create({
        data: {
          amount: new Prisma.Decimal(amount.toFixed(2)),
          type: transactionType,
          date,
          categoryId,
          periodId,
          recurringPaymentId: recurringPaymentId ?? undefined,
        },
      });

      if (recurringPaymentId) {
        await prisma.recurringPayment.update({
          where: { id: recurringPaymentId },
          data: {
            status: "paid",
          },
        });
      }

      imported++;
    } catch (e) {
      console.error("Row failed:", row, e);
      skipped.push(row);
    }
  }

  console.log(
    dryRun
      ? `Dry run finished: ${imported} rows OK, ${skipped} skipped.`
      : `Import finished: ${imported} transactions written, ${JSON.stringify(skipped)} skipped.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
