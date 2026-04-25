"use server";

import { revalidatePath } from "next/cache";
import { ensureSchema, sql, type Item } from "@/app/lib/db";

export async function getItems(): Promise<Item[]> {
  await ensureSchema();
  const rows = await sql`
    SELECT id, name, description, created_at
    FROM items
    ORDER BY id DESC
  `;
  return rows as Item[];
}

export async function createItem(formData: FormData) {
  await ensureSchema();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!name) {
    throw new Error("이름은 필수입니다.");
  }

  await sql`
    INSERT INTO items (name, description)
    VALUES (${name}, ${description || null})
  `;

  revalidatePath("/");
}

export async function updateItem(formData: FormData) {
  await ensureSchema();
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!id || Number.isNaN(id)) {
    throw new Error("유효한 id가 필요합니다.");
  }
  if (!name) {
    throw new Error("이름은 필수입니다.");
  }

  await sql`
    UPDATE items
    SET name = ${name},
        description = ${description || null}
    WHERE id = ${id}
  `;

  revalidatePath("/");
}

export async function deleteItem(formData: FormData) {
  await ensureSchema();
  const id = Number(formData.get("id"));
  if (!id || Number.isNaN(id)) {
    throw new Error("유효한 id가 필요합니다.");
  }

  await sql`DELETE FROM items WHERE id = ${id}`;

  revalidatePath("/");
}

export async function checkConnection(): Promise<{ ok: boolean; version?: string; error?: string }> {
  try {
    const rows = await sql`SELECT version() AS version`;
    const version = (rows as { version: string }[])[0]?.version ?? "unknown";
    return { ok: true, version };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
