import type { MonthEntryDTO } from "@/lib/entries";
import type { SettingsDTO } from "@/lib/settings";

/**
 * Fator R = folha de pagamento (pró-labore) ÷ receita bruta, em %. Here it is
 * computed over the running totals of every registered month — mirroring the
 * original app. (The legal rule uses the trailing 12 months / RBT12; with one
 * entry per month and a 12-month window this converges to the same idea.)
 */
export function fatorR(totalProLabore: number, totalReceita: number): number {
  if (totalReceita <= 0) return 0;
  return (totalProLabore / totalReceita) * 100;
}

/** INSS due over a pró-labore amount, given the rate (%) from settings. */
export function inss(proLabore: number, inssRatePct: number): number {
  return proLabore * (inssRatePct / 100);
}

/**
 * How much extra pró-labore is needed to reach the Fator R target, given the
 * accumulated revenue/payroll. Zero once the target is already met.
 */
export function gapToTarget(
  totalReceita: number,
  totalProLabore: number,
  targetPct: number,
): number {
  const required = totalReceita * (targetPct / 100);
  return Math.max(0, required - totalProLabore);
}

export type Stats = {
  totalReceita: number;
  totalProLabore: number;
  fatorR: number;
  isAnexoIII: boolean;
  gap: number; // extra pró-labore needed to hit the target
  gapINSS: number; // INSS cost of that extra pró-labore
  currentMonthINSS: number; // INSS over the most recent month's pró-labore
  monthCount: number;
};

/** Derives every dashboard number from the entries + tax settings. */
export function computeStats(
  entries: MonthEntryDTO[],
  settings: SettingsDTO,
): Stats {
  const totalReceita = entries.reduce((s, e) => s + e.receitaBruta, 0);
  const totalProLabore = entries.reduce((s, e) => s + e.proLabore, 0);
  const r = fatorR(totalProLabore, totalReceita);
  const gap = gapToTarget(totalReceita, totalProLabore, settings.fatorRTarget);

  // Chronologically most recent month (by year then month), not insertion order.
  const latest = [...entries].sort((a, b) =>
    a.year !== b.year ? b.year - a.year : b.month - a.month,
  )[0];

  return {
    totalReceita,
    totalProLabore,
    fatorR: r,
    isAnexoIII: r >= settings.fatorRTarget,
    gap,
    gapINSS: inss(gap, settings.inssRate),
    currentMonthINSS: latest ? inss(latest.proLabore, settings.inssRate) : 0,
    monthCount: entries.length,
  };
}
