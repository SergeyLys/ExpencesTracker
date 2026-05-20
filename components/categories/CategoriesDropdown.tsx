"use client";

import { CategoryListItem } from "@/lib/category/category.types";
import { useQuery } from "@tanstack/react-query";

type CategoriesDropdownProps = {
	value: string;
	onChange: (value: string) => void;
};

export function CategoriesDropdown({
	value,
	onChange,
}: CategoriesDropdownProps) {
	const { data: { data: categories } = {} } = useQuery({
		queryKey: ["categories"],
		queryFn: async () => {
			const res = await fetch("/api/categories");

			if (!res.ok) {
				throw new Error("Failed to load categories");
			}

			return res.json();
		},
		staleTime: 1000 * 60 * 30,
	});

	return (
		<select value={value} onChange={(e) => onChange(e.target.value)}>
			<option value="">Select category</option>

			{categories?.map((cat: CategoryListItem) => (
				<option key={cat.id} value={cat.id}>
					{cat.name}
				</option>
			))}
		</select>
	);
}
