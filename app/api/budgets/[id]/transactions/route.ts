import { NextResponse } from "next/server";
import { getTransactionByBudgetId } from "@/lib/transaction/actions/getTransactionByBudgetId";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _req: Request,
  context: Context
) {
  const { id } = await context.params;

  const result = await getTransactionByBudgetId(id);

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: 404 }
    );
  }

  return NextResponse.json(result);
}