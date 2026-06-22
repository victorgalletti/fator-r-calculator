import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { HistoryTable } from '@/components/dashboard/HistoryTable';
import { useMonthEntries } from '@/hooks/useMonthEntries';

const Historico = () => {
  const { entries, updateEntry, deleteEntry } = useMonthEntries();

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Histórico</h1>
          <p className="text-muted-foreground mt-1">
            Visualize e gerencie todos os meses registrados
          </p>
        </div>

        <HistoryTable
          entries={entries}
          onUpdate={updateEntry}
          onDelete={deleteEntry}
        />
      </div>
    </DashboardLayout>
  );
};

export default Historico;
