import { NextResponse } from "next/server";

import { getBudgetById } from "@/lib/budget/actions/get-budget-by-id";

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

  const result = await getBudgetById(id);

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: 404 }
    );
  }

  return NextResponse.json(result);
}