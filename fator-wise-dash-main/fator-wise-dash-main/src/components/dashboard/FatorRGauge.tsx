import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FATOR_R_TARGET, formatPercent } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';

interface FatorRGaugeProps {
  fatorR: number;
  isAnexoIII: boolean;
}

export function FatorRGauge({ fatorR, isAnexoIII }: FatorRGaugeProps) {
  const targetPercent = FATOR_R_TARGET * 100;
  const progress = Math.min(fatorR, 100);
  
  return (
    <Card className={cn(
      "transition-all duration-500",
      isAnexoIII ? "status-card-success" : "status-card-warning"
    )}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="h-5 w-5" />
          Fator R Global
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main percentage display */}
        <div className="text-center">
          <div className={cn(
            "text-5xl font-bold tracking-tight transition-colors",
            isAnexoIII ? "text-success" : "text-warning"
          )}>
            {formatPercent(fatorR)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Meta: {formatPercent(targetPercent)}
          </p>
        </div>

        {/* Gauge bar */}
        <div className="space-y-2">
          <div className="gauge-track relative">
            <div 
              className={isAnexoIII ? "gauge-fill-success" : "gauge-fill-warning"}
              style={{ width: `${progress}%` }}
            />
            {/* Target marker */}
            <div 
              className="absolute top-0 h-full w-0.5 bg-foreground/50"
              style={{ left: `${targetPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span className="font-medium">28% (Meta)</span>
            <span>100%</span>
          </div>
        </div>

        {/* Status badge */}
        <div className={cn(
          "flex items-center gap-3 p-4 rounded-xl",
          isAnexoIII ? "bg-success/10" : "bg-warning/10"
        )}>
          {isAnexoIII ? (
            <TrendingUp className="h-6 w-6 text-success" />
          ) : (
            <AlertTriangle className="h-6 w-6 text-warning" />
          )}
          <div>
            <p className={cn(
              "font-semibold",
              isAnexoIII ? "text-success" : "text-warning"
            )}>
              {isAnexoIII ? "ANEXO III (Economia Ativa)" : "ANEXO V (Risco de Imposto Alto)"}
            </p>
            <p className="text-sm text-muted-foreground">
              {isAnexoIII 
                ? "Você está economizando no imposto da nota fiscal."
                : "Seu Fator R está abaixo da meta. Veja a estratégia abaixo."
              }
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
