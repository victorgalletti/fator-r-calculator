import { prisma } from "@/lib/prisma";
import type { MonthEntryDTO } from "@/lib/entries";
import { DEFAULT_SETTINGS, SETTINGS_ID, type SettingsDTO } from "@/lib/settings";

/** All months, most recent first. Read directly from server components. */
export async function getEntries(): Promise<MonthEntryDTO[]> {
  const rows = await prisma.monthEntry.findMany({
    orderBy: [{ year: "desc" }, { month: "desc" }],
  });
  return rows.map((r) => ({
    id: r.id,
    year: r.year,
    month: r.month,
    receitaBruta: r.receitaBruta,
    proLabore: r.proLabore,
  }));
}

/** The settings singleton, creating it with defaults on first read. */
export async function getSettings(): Promise<SettingsDTO> {
  const row = await prisma.settings.upsert({
    where: { id: SETTINGS_ID },
    update: {},
    create: { id: SETTINGS_ID },
  });
  return {
    fatorRTarget: row.fatorRTarget,
    inssRate: row.inssRate,
    salarioMinimo2025: row.salarioMinimo2025,
    salarioMinimo2026: row.salarioMinimo2026,
  };
}

export { DEFAULT_SETTINGS };
