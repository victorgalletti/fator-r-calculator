import { useState, useEffect, useCallback } from 'react';
import { MonthEntry, calculateFatorR, calculateINSS, calculateGap } from '@/lib/constants';

const STORAGE_KEY = 'fator-r-entries';

export function useMonthEntries() {
  const [entries, setEntries] = useState<MonthEntry[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setEntries(parsed.map((e: MonthEntry) => ({
          ...e,
          createdAt: new Date(e.createdAt)
        })));
      } catch {
        console.error('Failed to parse stored entries');
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = useCallback((entry: Omit<MonthEntry, 'id' | 'createdAt'>) => {
    const newEntry: MonthEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    setEntries(prev => [...prev, newEntry]);
  }, []);

  const updateEntry = useCallback((id: string, updates: Partial<Omit<MonthEntry, 'id' | 'createdAt'>>) => {
    setEntries(prev => prev.map(e => 
      e.id === id ? { ...e, ...updates } : e
    ));
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  }, []);

  // Calculated values
  const totalReceita = entries.reduce((sum, e) => sum + e.receitaBruta, 0);
  const totalProLabore = entries.reduce((sum, e) => sum + e.proLabore, 0);
  const fatorR = calculateFatorR(totalProLabore, totalReceita);
  const isAnexoIII = fatorR >= 28;
  const gap = calculateGap(totalReceita, totalProLabore);
  const gapINSS = calculateINSS(gap);
  const currentMonthINSS = entries.length > 0 
    ? calculateINSS(entries[entries.length - 1].proLabore) 
    : 0;

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    stats: {
      totalReceita,
      totalProLabore,
      fatorR,
      isAnexoIII,
      gap,
      gapINSS,
      currentMonthINSS,
    }
  };
}
