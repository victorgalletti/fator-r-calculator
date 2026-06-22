const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatBRL = (v: number) => brl.format(Number.isFinite(v) ? v : 0);

export const formatPercent = (v: number) =>
  `${(Number.isFinite(v) ? v : 0).toFixed(1)}%`;

/**
 * Currency input mask. Keeps only digits, treats them as cents, and returns a
 * "R$ 1.234,56" string (empty while there are no digits). Pair with
 * `parseCurrency` to read the number back out.
 */
export function maskCurrency(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return formatBRL(parseInt(digits, 10) / 100);
}

/** Reads a masked "R$ 1.234,56" (or any digit string) back into a number. */
export function parseCurrency(masked: string): number {
  const digits = masked.replace(/\D/g, "");
  return digits ? parseInt(digits, 10) / 100 : 0;
}
