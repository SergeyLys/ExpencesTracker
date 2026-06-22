'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';
import { CreateBudgetModal } from './CreateBudgetModal';

export function AddBudgetButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <Plus className="h-3.5 w-3.5" />
        New budget
      </button>

      {open && <CreateBudgetModal onClose={() => setOpen(false)} />}
    </>
  );
}
