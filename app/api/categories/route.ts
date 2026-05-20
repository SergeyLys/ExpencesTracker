import prisma from "../../../lib/prisma";

import { NextResponse, NextRequest } from "next/server";
import { getCategories } from "@/lib/category/get-all-categories";

export async function GET() {
  const result = await getCategories();

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const category = await prisma.category.create({
      data: {
        name: body.name,
        type: body.type,
        createdAt: new Date(),
      },
    });
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
