import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, INSS_RATE } from '@/lib/constants';
import { Lightbulb, ArrowUp, Calculator, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StrategyCardProps {
  isAnexoIII: boolean;
  gap: number;
  gapINSS: number;
  currentMonthINSS: number;
}

export function StrategyCard({ isAnexoIII, gap, gapINSS, currentMonthINSS }: StrategyCardProps) {
  if (isAnexoIII) {
    return (
      <Card className="border-success/20 bg-success-muted/50">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg text-success">
            <CheckCircle2 className="h-5 w-5" />
            Situação Fiscal Otimizada
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Parabéns! Seu Fator R está acima de 28%, garantindo tributação pelo Anexo III 
            com alíquotas menores.
          </p>
          <div className="p-4 rounded-xl bg-card border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">INSS a pagar este mês</p>
                <p className="text-lg font-semibold">{formatCurrency(currentMonthINSS)}</p>
              </div>
              <div className="text-xs text-muted-foreground">
                11% do Pró-labore
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-warning/20 bg-warning-muted/50">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-warning">
          <Lightbulb className="h-5 w-5" />
          Estratégia de Correção
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Para atingir o Fator R de 28% e escapar do Anexo V, você precisa aumentar 
          seu pró-labore mensal.
        </p>

        <div className="space-y-3">
          {/* Gap amount */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-card border">
            <div className={cn(
              "p-2 rounded-lg bg-warning/10"
            )}>
              <ArrowUp className="h-5 w-5 text-warning" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Aumento necessário no Pró-labore</p>
              <p className="text-xl font-bold text-warning">+ {formatCurrency(gap)}</p>
            </div>
          </div>

          {/* INSS cost */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-card border">
            <div className={cn(
              "p-2 rounded-lg bg-primary/10"
            )}>
              <Calculator className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Custo extra de INSS ({(INSS_RATE * 100).toFixed(0)}%)</p>
              <p className="text-xl font-bold">{formatCurrency(gapINSS)}</p>
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
          <p className="text-sm">
            <span className="font-semibold text-primary">Recomendação:</span>{' '}
            Aumente seu pró-labore em{' '}
            <span className="font-semibold">{formatCurrency(gap)}</span>{' '}
            (Custo INSS:{' '}
            <span className="font-semibold">{formatCurrency(gapINSS)}</span>)
            {' '}para fugir do Anexo V.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
