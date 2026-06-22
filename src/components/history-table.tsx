"use client";

import { useState, useTransition } from "react";
import { History, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MONTHS, type MonthEntryDTO } from "@/lib/entries";
import { fatorR } from "@/lib/calc";
import { formatBRL, formatPercent, maskCurrency, parseCurrency } from "@/lib/format";
import { deleteEntry, updateEntry } from "@/app/actions";
import { cn } from "@/lib/utils";

export function HistoryTable({
  entries,
  target,
}: {
  entries: MonthEntryDTO[];
  target: number;
}) {
  const [editing, setEditing] = useState<MonthEntryDTO | null>(null);
  const [receita, setReceita] = useState("");
  const [proLabore, setProLabore] = useState("");
  const [pending, startTransition] = useTransition();

  function openEdit(e: MonthEntryDTO) {
    setEditing(e);
    setReceita(formatBRL(e.receitaBruta));
    setProLabore(formatBRL(e.proLabore));
  }

  function save() {
    if (!editing) return;
    startTransition(async () => {
      const res = await updateEntry(editing.id, {
        receitaBruta: parseCurrency(receita),
        proLabore: parseCurrency(proLabore),
      });
      if (res.ok) {
        toast.success("Mês atualizado");
        setEditing(null);
      } else {
        toast.error(res.error);
      }
    });
  }

  function remove(e: MonthEntryDTO) {
    startTransition(async () => {
      const res = await deleteEntry(e.id);
      if (res.ok) toast.success(`${MONTHS[e.month]} ${e.year} removido`);
      else toast.error(res.error);
    });
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <History className="size-5" />
            Histórico de meses
          </CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground">
              <History className="mx-auto mb-3 size-12 opacity-30" />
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
                    <TableHead className="w-24 text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((e) => {
                    const r = fatorR(e.proLabore, e.receitaBruta);
                    const good = r >= target;
                    return (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">
                          {MONTHS[e.month]} {e.year}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatBRL(e.receitaBruta)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatBRL(e.proLabore)}
                        </TableCell>
                        <TableCell className="text-right">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                              good
                                ? "bg-success/10 text-success"
                                : "bg-warning/10 text-warning",
                            )}
                          >
                            {formatPercent(r)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8"
                              onClick={() => openEdit(e)}
                            >
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                              disabled={pending}
                              onClick={() => remove(e)}
                            >
                              <Trash2 className="size-4" />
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

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Editar {editing && `${MONTHS[editing.month]} ${editing.year}`}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Receita bruta</Label>
              <Input
                inputMode="numeric"
                value={receita}
                onChange={(e) => setReceita(maskCurrency(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label>Pró-labore / folha</Label>
              <Input
                inputMode="numeric"
                value={proLabore}
                onChange={(e) => setProLabore(maskCurrency(e.target.value))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancelar
            </Button>
            <Button onClick={save} disabled={pending}>
              {pending ? "Salvando…" : "Salvar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
