import prisma from "@/lib/prisma";
import { CategoryListItem } from "./category.types";


export async function createCategory(name: string, type: string): Promise<{ ok: true; data: CategoryListItem } | { ok: false; error: string; data: null }> {
  try {
    const category = await prisma.category.create({
      data: {
        name,
      },
      select: {
        id: true,
        name: true,
      },
    });
    return {
      ok: true,
      data: category,
    } as const;
  } catch (e) {
    console.error("createCategory:", e);

    return {
      ok: false,
      error: "Failed to create category.",
      data: null,
    } as const;
  }
}