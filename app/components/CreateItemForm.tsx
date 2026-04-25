"use client";

import { useRef, useTransition } from "react";
import { createItem } from "@/app/actions";

export default function CreateItemForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await createItem(formData);
      formRef.current?.reset();
    });
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label
          htmlFor="name"
          className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          이름 *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder="예: 우유"
          className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        />
      </div>
      <div className="flex-[2]">
        <label
          htmlFor="description"
          className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          설명
        </label>
        <input
          id="description"
          name="description"
          type="text"
          maxLength={500}
          placeholder="예: 저지방 1L"
          className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="h-10 shrink-0 rounded bg-black px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        {isPending ? "추가 중..." : "추가"}
      </button>
    </form>
  );
}
