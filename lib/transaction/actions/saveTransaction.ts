"use server";

import { Prisma, TransactionType } from "@/app/generated/prisma/client";
import prisma from "../../prisma";

type SaveTransactionInput = {
	id?: string;

	amount: number;

	category: string;

	date: string;

	type: TransactionType;
};

export async function saveTransaction(
	input: SaveTransactionInput
) {
  console.log({input});
	if (!input.amount || !input.category) {
		return {
			ok: false,
			error: "Missing fields",
		};
	}

	const category = await prisma.category.findFirst({
		where: {
			id: input.category,
		},
	});

	if (!category) {
		return {
			ok: false,
			error: "Category not found",
		};
	}

	if (input.id) {
		const tx = await prisma.transaction.update({
			where: {
				id: input.id,
			},
			data: {
				amount: new Prisma.Decimal(input.amount),
				type: input.type,
				date: new Date(input.date),
				categoryId: category.id,
			},
		});

		return {
			ok: true,
			data: tx,
		};
	}

	const tx = await prisma.transaction.create({
		data: {
			amount: new Prisma.Decimal(input.amount),
			type: input.type,
			date: new Date(input.date),
			categoryId: category.id,
		},
	});

  console.log({tx});

	return {
		ok: true,
	};
}