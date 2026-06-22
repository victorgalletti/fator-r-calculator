"use client";

import { useState, useTransition } from "react";
import { Plus, Wallet } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MONTHS, YEARS } from "@/lib/entries";
import { formatBRL, maskCurrency, parseCurrency } from "@/lib/format";
import { createEntry } from "@/app/actions";

export function AddMonthForm({
  salarioMinimo2025,
  salarioMinimo2026,
}: {
  salarioMinimo2025: number;
  salarioMinimo2026: number;
}) {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(2026);
  const [receita, setReceita] = useState("");
  const [proLabore, setProLabore] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const receitaBruta = parseCurrency(receita);
    const pl = parseCurrency(proLabore);
    if (receitaBruta <= 0 && pl <= 0) {
      toast.error("Informe a receita ou o pró-labore");
      return;
    }
    startTransition(async () => {
      const res = await createEntry({ month, year, receitaBruta, proLabore: pl });
      if (res.ok) {
        toast.success(`${MONTHS[month]} ${year} salvo`);
        setReceita("");
        setProLabore("");
      } else {
        toast.error(res.error);
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="size-5" />
          Adicionar mês
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Mês</Label>
              <Select
                value={String(month)}
                onValueChange={(v) => setMonth(Number(v))}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m, i) => (
                    <SelectItem key={m} value={String(i)}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Ano</Label>
              <Select
                value={String(year)}
                onValueChange={(v) => setYear(Number(v))}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="receita">Receita bruta</Label>
            <Input
              id="receita"
              inputMode="numeric"
              placeholder="R$ 0,00"
              value={receita}
              onChange={(e) => setReceita(maskCurrency(e.target.value))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="prolabore">Pró-labore / folha</Label>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setProLabore(formatBRL(salarioMinimo2025))}
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <Wallet className="size-3" />
                2025: {formatBRL(salarioMinimo2025)}
              </button>
              <button
                type="button"
                onClick={() => setProLabore(formatBRL(salarioMinimo2026))}
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <Wallet className="size-3" />
                2026: {formatBRL(salarioMinimo2026)}
              </button>
            </div>
            <Input
              id="prolabore"
              inputMode="numeric"
              placeholder="R$ 0,00"
              value={proLabore}
              onChange={(e) => setProLabore(maskCurrency(e.target.value))}
            />
          </div>

          <Button type="submit" className="w-full" disabled={pending}>
            <Plus className="mr-1 size-4" />
            {pending ? "Salvando…" : "Adicionar mês"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
