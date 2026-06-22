import prisma from "@/lib/prisma";
import { CategoryListItem } from "./category.types";


export async function getCategories(): Promise<{ ok: true; data: CategoryListItem[] } | { ok: false; error: string; data: null }> {
  try {
    const categories =
      await prisma.category.findMany({
        orderBy: {
          name: "asc",
        },
        select: {
          id: true,
          name: true,
          type: true,
        },
      });

    return {
      ok: true,
      data: categories,
    } as const;
  } catch (e) {
    console.error("getCategories:", e);

    return {
      ok: false,
      error: "Failed to load categories.",
      data: null,
    } as const;
  }
}