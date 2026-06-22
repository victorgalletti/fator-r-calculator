import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { MonthEntry, MONTHS, formatCurrency, calculateFatorR } from '@/lib/constants';
import { History, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HistoryTableProps {
  entries: MonthEntry[];
  onUpdate: (id: string, updates: Partial<Omit<MonthEntry, 'id' | 'createdAt'>>) => void;
  onDelete: (id: string) => void;
}

export function HistoryTable({ entries, onUpdate, onDelete }: HistoryTableProps) {
  const [editingEntry, setEditingEntry] = useState<MonthEntry | null>(null);
  const [editReceita, setEditReceita] = useState('');
  const [editProLabore, setEditProLabore] = useState('');

  const openEdit = (entry: MonthEntry) => {
    setEditingEntry(entry);
    setEditReceita(formatCurrency(entry.receitaBruta));
    setEditProLabore(formatCurrency(entry.proLabore));
  };

  const saveEdit = () => {
    if (!editingEntry) return;
    
    const receita = parseFloat(editReceita.replace(/\D/g, '')) / 100;
    const proLabore = parseFloat(editProLabore.replace(/\D/g, '')) / 100;
    
    if (receita >= 0 && proLabore >= 0) {
      onUpdate(editingEntry.id, { receitaBruta: receita, proLabore });
      setEditingEntry(null);
    }
  };

  const formatInput = (value: string): string => {
    const numbers = value.replace(/\D/g, '');
    const amount = parseInt(numbers || '0', 10) / 100;
    return amount > 0 ? formatCurrency(amount) : '';
  };

  const sortedEntries = [...entries].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });

  return (
    <>
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <History className="h-5 w-5" />
            Histórico de Meses
          </CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <History className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>Nenhum mês adicionado ainda.</p>
              <p className="text-sm">Adicione seu primeiro mês para começar.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Período</TableHead>
                    <TableHead className="text-right">Receita</TableHead>
                    <TableHead className="text-right">Pró-labore</TableHead>
                    <TableHead className="text-right">Fator R</TableHead>
                    <TableHead className="text-right w-24">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedEntries.map((entry) => {
                    const fatorR = calculateFatorR(entry.proLabore, entry.receitaBruta);
                    const isGood = fatorR >= 28;
                    
                    return (
                      <TableRow key={entry.id} className="animate-fade-in">
                        <TableCell className="font-medium">
                          {MONTHS[entry.month]} {entry.year}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(entry.receitaBruta)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(entry.proLabore)}
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={cn(
                            "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                            isGood 
                              ? "bg-success/10 text-success" 
                              : "bg-warning/10 text-warning"
                          )}>
                            {fatorR.toFixed(1)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => openEdit(entry)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => onDelete(entry.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!editingEntry} onOpenChange={() => setEditingEntry(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Editar {editingEntry && `${MONTHS[editingEntry.month]} ${editingEntry.year}`}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Receita Bruta</Label>
              <Input
                value={editReceita}
                onChange={(e) => setEditReceita(formatInput(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label>Pró-labore / Folha</Label>
              <Input
                value={editProLabore}
                onChange={(e) => setEditProLabore(formatInput(e.target.value))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingEntry(null)}>
              Cancelar
            </Button>
            <Button onClick={saveEdit}>
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
