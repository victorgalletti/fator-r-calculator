"use client";

import { useState, useTransition } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatBRL, maskCurrency, parseCurrency } from "@/lib/format";
import type { SettingsDTO } from "@/lib/settings";
import { saveSettings } from "@/app/actions";

export function SettingsForm({ settings }: { settings: SettingsDTO }) {
  const [fatorRTarget, setTarget] = useState(String(settings.fatorRTarget));
  const [inssRate, setInss] = useState(String(settings.inssRate));
  const [sm2025, setSm2025] = useState(formatBRL(settings.salarioMinimo2025));
  const [sm2026, setSm2026] = useState(formatBRL(settings.salarioMinimo2026));
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveSettings({
        fatorRTarget: Number(fatorRTarget.replace(",", ".")),
        inssRate: Number(inssRate.replace(",", ".")),
        salarioMinimo2025: parseCurrency(sm2025),
        salarioMinimo2026: parseCurrency(sm2026),
      });
      if (res.ok) toast.success("Configurações salvas");
      else toast.error(res.error);
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SettingsIcon className="size-5" />
          Parâmetros do cálculo
        </CardTitle>
        <CardDescription>
          Valores usados em todos os cálculos tributários do app.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="target">Meta Fator R (%)</Label>
              <Input
                id="target"
                inputMode="decimal"
                value={fatorRTarget}
                onChange={(e) => setTarget(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inss">Alíquota INSS (%)</Label>
              <Input
                id="inss"
                inputMode="decimal"
                value={inssRate}
                onChange={(e) => setInss(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sm2025">Salário mínimo 2025</Label>
              <Input
                id="sm2025"
                inputMode="numeric"
                value={sm2025}
                onChange={(e) => setSm2025(maskCurrency(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sm2026">Salário mínimo 2026</Label>
              <Input
                id="sm2026"
                inputMode="numeric"
                value={sm2026}
                onChange={(e) => setSm2026(maskCurrency(e.target.value))}
              />
            </div>
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Salvando…" : "Salvar configurações"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
