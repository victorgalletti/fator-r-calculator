import { getEntries, getSettings } from "@/lib/data";
import { HistoryTable } from "@/components/history-table";

export const dynamic = "force-dynamic";

export default async function HistoricoPage() {
  const [entries, settings] = await Promise.all([getEntries(), getSettings()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Histórico</h1>
        <p className="mt-1 text-muted-foreground">
          Visualize e gerencie todos os meses registrados.
        </p>
      </div>
      <HistoryTable entries={entries} target={settings.fatorRTarget} />
    </div>
  );
}
