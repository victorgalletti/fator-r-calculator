import { z } from "zod";

export const SETTINGS_ID = "singleton";

/** Tax parameters used by the calculations. Percentages are stored as numbers
 * (28 = 28%, 11 = 11%). */
export const settingsSchema = z.object({
  fatorRTarget: z.coerce
    .number()
    .min(0, "Não pode ser negativo")
    .max(100, "Máximo 100%"),
  inssRate: z.coerce.number().min(0, "Não pode ser negativo").max(100, "Máximo 100%"),
  salarioMinimo2025: z.coerce.number().nonnegative("Não pode ser negativo"),
  salarioMinimo2026: z.coerce.number().nonnegative("Não pode ser negativo"),
});

export type SettingsValues = z.output<typeof settingsSchema>;

export type SettingsDTO = SettingsValues;

export const DEFAULT_SETTINGS: SettingsDTO = {
  fatorRTarget: 28,
  inssRate: 11,
  salarioMinimo2025: 1518,
  salarioMinimo2026: 1621,
};
