import { AlertTriangle, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export function FatorRGauge({
  fatorR,
  target,
  isAnexoIII,
}: {
  fatorR: number;
  target: number;
  isAnexoIII: boolean;
}) {
  const progress = Math.min(Math.max(fatorR, 0), 100);
  const tone = isAnexoIII ? "text-success" : "text-warning";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="size-5" />
          Fator R Global
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className={cn("text-5xl font-bold tracking-tight tabular-nums", tone)}>
            {formatPercent(fatorR)}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Meta: {formatPercent(target)}
          </p>
        </div>

        {/* Gauge bar */}
        <div className="space-y-2">
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                isAnexoIII ? "bg-success" : "bg-warning",
              )}
              style={{ width: `${progress}%` }}
            />
            {/* Target marker */}
            <div
              className="absolute top-0 h-full w-0.5 bg-foreground/50"
              style={{ left: `${Math.min(target, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>0%</span>
            <span className="font-medium">{formatPercent(target)} (meta)</span>
            <span>100%</span>
          </div>
        </div>

        {/* Status */}
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl p-4",
            isAnexoIII ? "bg-success/10" : "bg-warning/10",
          )}
        >
          {isAnexoIII ? (
            <TrendingUp className="size-6 text-success" />
          ) : (
            <AlertTriangle className="size-6 text-warning" />
          )}
          <div>
            <p className={cn("font-semibold", tone)}>
              {isAnexoIII
                ? "ANEXO III (economia ativa)"
                : "ANEXO V (risco de imposto alto)"}
            </p>
            <p className="text-sm text-muted-foreground">
              {isAnexoIII
                ? "Você está economizando no imposto da nota fiscal."
                : "Seu Fator R está abaixo da meta. Veja a estratégia abaixo."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
