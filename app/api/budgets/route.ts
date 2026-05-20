import { NextResponse } from "next/server";

import { getAllBudgets } from "@/lib/budget/actions/get-all-budgets";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _req: Request,
  context: Context
) {
  const result = await getAllBudgets();

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: 404 }
    );
  }

  return NextResponse.json(result);
}