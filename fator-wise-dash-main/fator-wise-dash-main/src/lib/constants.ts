// Business Constants for Simples Nacional Rules
export const SALARIO_MINIMO_2025 = 1518.00;
export const SALARIO_MINIMO_2026 = 1621.00;
export const INSS_RATE = 0.11; // 11%
export const FATOR_R_TARGET = 0.28; // 28%

export const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export const YEARS = [2024, 2025, 2026, 2027];

export interface MonthEntry {
  id: string;
  month: number;
  year: number;
  receitaBruta: number;
  proLabore: number;
  createdAt: Date;
}

// Utility functions for calculations
export function calculateFatorR(totalProLabore: number, totalReceita: number): number {
  if (totalReceita === 0) return 0;
  return (totalProLabore / totalReceita) * 100;
}

export function calculateINSS(proLabore: number): number {
  return proLabore * INSS_RATE;
}

export function calculateGap(totalReceita: number, totalProLabore: number): number {
  const requiredProLabore = totalReceita * FATOR_R_TARGET;
  return Math.max(0, requiredProLabore - totalProLabore);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
