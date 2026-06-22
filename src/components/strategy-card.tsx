import { ArrowUp, Calculator, CheckCircle2, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBRL } from "@/lib/format";
import type { Stats } from "@/lib/calc";

export function StrategyCard({
  stats,
  inssRate,
}: {
  stats: Stats;
  inssRate: number;
}) {
  if (stats.isAnexoIII) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg text-success">
            <CheckCircle2 className="size-5" />
            Situação fiscal otimizada
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Seu Fator R está acima da meta, garantindo tributação pelo Anexo III
            (alíquotas menores).
          </p>
          <div className="flex items-center justify-between rounded-xl border bg-card p-4">
            <div>
              <p className="text-sm text-muted-foreground">INSS a pagar este mês</p>
              <p className="text-lg font-semibold tabular-nums">
                {formatBRL(stats.currentMonthINSS)}
              </p>
            </div>
            <span className="text-xs text-muted-foreground">
              {inssRate}% do pró-labore
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-warning">
          <Lightbulb className="size-5" />
          Estratégia de correção
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Para atingir a meta e escapar do Anexo V, aumente o pró-labore
          acumulado.
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
            <div className="rounded-lg bg-warning/10 p-2">
              <ArrowUp className="size-5 text-warning" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">
                Aumento necessário no pró-labore
              </p>
              <p className="text-xl font-bold tabular-nums text-warning">
                + {formatBRL(stats.gap)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
            <div className="rounded-lg bg-primary/10 p-2">
              <Calculator className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">
                Custo extra de INSS ({inssRate}%)
              </p>
              <p className="text-xl font-bold tabular-nums">
                {formatBRL(stats.gapINSS)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <p className="text-sm">
            <span className="font-semibold text-primary">Recomendação:</span>{" "}
            aumente o pró-labore em{" "}
            <span className="font-semibold">{formatBRL(stats.gap)}</span> (custo
            INSS: <span className="font-semibold">{formatBRL(stats.gapINSS)}</span>
            ) para fugir do Anexo V.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
