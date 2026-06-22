"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { monthEntrySchema } from "@/lib/entries";
import { settingsSchema, SETTINGS_ID } from "@/lib/settings";

export type ActionResult = { ok: true } | { ok: false; error: string };

function revalidate() {
  revalidatePath("/");
  revalidatePath("/historico");
  revalidatePath("/configuracoes");
}

export async function createEntry(raw: unknown): Promise<ActionResult> {
  const parsed = monthEntrySchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }
  try {
    // One entry per month: update if the period already exists.
    const { year, month, ...rest } = parsed.data;
    await prisma.monthEntry.upsert({
      where: { year_month: { year, month } },
      update: rest,
      create: { year, month, ...rest },
    });
    revalidate();
    return { ok: true };
  } catch {
    return { ok: false, error: "Não foi possível salvar o mês" };
  }
}

export async function updateEntry(
  id: string,
  raw: unknown,
): Promise<ActionResult> {
  const parsed = monthEntrySchema.partial().safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }
  try {
    await prisma.monthEntry.update({ where: { id }, data: parsed.data });
    revalidate();
    return { ok: true };
  } catch {
    return { ok: false, error: "Mês não encontrado para atualizar" };
  }
}

export async function deleteEntry(id: string): Promise<ActionResult> {
  try {
    await prisma.monthEntry.delete({ where: { id } });
  } catch {
    // Already gone — treat as success so the UI stays consistent.
  }
  revalidate();
  return { ok: true };
}

export async function saveSettings(raw: unknown): Promise<ActionResult> {
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }
  try {
    await prisma.settings.upsert({
      where: { id: SETTINGS_ID },
      update: parsed.data,
      create: { id: SETTINGS_ID, ...parsed.data },
    });
    revalidate();
    return { ok: true };
  } catch {
    return { ok: false, error: "Não foi possível salvar as configurações" };
  }
}
