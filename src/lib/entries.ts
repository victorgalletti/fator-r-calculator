import { z } from "zod";

export const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export const YEARS = [2024, 2025, 2026, 2027] as const;

/**
 * Validation schema for creating/editing a month. Values arrive from the form
 * already parsed to numbers by the currency mask, but we coerce defensively.
 */
export const monthEntrySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(0).max(11),
  receitaBruta: z.coerce.number().nonnegative("Não pode ser negativo"),
  proLabore: z.coerce.number().nonnegative("Não pode ser negativo"),
});

export type MonthEntryValues = z.output<typeof monthEntrySchema>;

/** Plain shape used across the UI (Prisma row serialized for the client). */
export type MonthEntryDTO = {
  id: string;
  year: number;
  month: number;
  receitaBruta: number;
  proLabore: number;
};
