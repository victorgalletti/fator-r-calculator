import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MONTHS, YEARS, SALARIO_MINIMO_2025, SALARIO_MINIMO_2026, formatCurrency } from '@/lib/constants';
import { Plus, Wallet } from 'lucide-react';

interface AddMonthFormProps {
  onAdd: (entry: { month: number; year: number; receitaBruta: number; proLabore: number }) => void;
}

export function AddMonthForm({ onAdd }: AddMonthFormProps) {
  const [month, setMonth] = useState<number>(new Date().getMonth());
  const [year, setYear] = useState<number>(2026);
  const [receitaBruta, setReceitaBruta] = useState<string>('');
  const [proLabore, setProLabore] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const receitaNumbers = receitaBruta.replace(/\D/g, '');
    const folhaNumbers = proLabore.replace(/\D/g, '');
    
    const receita = receitaNumbers ? parseFloat(receitaNumbers) / 100 : 0;
    const folha = folhaNumbers ? parseFloat(folhaNumbers) / 100 : 0;
    
    if (receita > 0 || folha > 0) {
      onAdd({ month, year, receitaBruta: receita, proLabore: folha });
      setReceitaBruta('');
      setProLabore('');
    }
  };

  const formatInput = (value: string): string => {
    const numbers = value.replace(/\D/g, '');
    const amount = parseInt(numbers || '0', 10) / 100;
    return amount > 0 ? formatCurrency(amount) : '';
  };

  const fillMinimumWage2025 = () => {
    setProLabore(formatCurrency(SALARIO_MINIMO_2025));
  };

  const fillMinimumWage2026 = () => {
    setProLabore(formatCurrency(SALARIO_MINIMO_2026));
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="h-5 w-5" />
          Adicionar Mês
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="month">Mês</Label>
              <Select value={month.toString()} onValueChange={(v) => setMonth(parseInt(v))}>
                <SelectTrigger id="month">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m, i) => (
                    <SelectItem key={i} value={i.toString()}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="year">Ano</Label>
              <Select value={year.toString()} onValueChange={(v) => setYear(parseInt(v))}>
                <SelectTrigger id="year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="receita">Receita Bruta</Label>
            <Input
              id="receita"
              placeholder="R$ 0,00"
              value={receitaBruta}
              onChange={(e) => setReceitaBruta(formatInput(e.target.value))}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="prolabore">Pró-labore / Folha</Label>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                onClick={fillMinimumWage2025}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <Wallet className="h-3 w-3" />
                2025: {formatCurrency(SALARIO_MINIMO_2025)}
              </button>
              <button
                type="button"
                onClick={fillMinimumWage2026}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <Wallet className="h-3 w-3" />
                2026: {formatCurrency(SALARIO_MINIMO_2026)}
              </button>
            </div>
            <Input
              id="prolabore"
              placeholder="R$ 0,00"
              value={proLabore}
              onChange={(e) => setProLabore(formatInput(e.target.value))}
            />
          </div>

          <Button type="submit" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Mês
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
