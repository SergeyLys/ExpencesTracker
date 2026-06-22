'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createBudget } from '@/lib/budget/actions/createBudget';

type Props = {
  onClose: () => void;
};

export function CreateBudgetModal({ onClose }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [form, setForm] = useState({
    title: '',
    startsAt: new Date().toISOString().split('T')[0],
    endsAt: '',
  });

  const handleSubmit = () => {
    startTransition(async () => {
      const res = await createBudget({
        title: form.title,
        startsAt: form.startsAt,
        endsAt: form.endsAt,
      });

      if (!res.ok) {
        console.error(res.error);
        return;
      }

      onClose();
      router.push(`/budget/${res.data.id}`);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-xl bg-white p-5 dark:bg-zinc-950">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Create budget</h2>

        <div className="mt-4 space-y-3">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          />

          <input
            type="date"
            value={form.startsAt}
            onChange={(e) => setForm((p) => ({ ...p, startsAt: e.target.value }))}
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          />

          <input
            type="date"
            value={form.endsAt}
            onChange={(e) => setForm((p) => ({ ...p, endsAt: e.target.value }))}
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={isPending || !form.title || !form.startsAt}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}
