import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { FatorRGauge } from '@/components/dashboard/FatorRGauge';
import { StrategyCard } from '@/components/dashboard/StrategyCard';
import { AddMonthForm } from '@/components/dashboard/AddMonthForm';
import { HistoryTable } from '@/components/dashboard/HistoryTable';
import { useMonthEntries } from '@/hooks/useMonthEntries';
import { formatCurrency } from '@/lib/constants';
import { Receipt, Wallet, Calculator } from 'lucide-react';

const Index = () => {
  const { entries, addEntry, updateEntry, deleteEntry, stats } = useMonthEntries();

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Fator R</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie sua estratégia tributária do Simples Nacional
          </p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Receita Bruta Total"
            value={formatCurrency(stats.totalReceita)}
            icon={Receipt}
            subtitle={`${entries.length} mês(es) registrado(s)`}
          />
          <StatCard
            title="Pró-labore Total"
            value={formatCurrency(stats.totalProLabore)}
            icon={Wallet}
            subtitle="Soma da folha de pagamento"
          />
          <StatCard
            title="INSS Mensal Atual"
            value={formatCurrency(stats.currentMonthINSS)}
            icon={Calculator}
            subtitle="11% do último pró-labore"
            variant={stats.isAnexoIII ? 'success' : 'warning'}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Strategy Section */}
          <div className="lg:col-span-2 space-y-6">
            <FatorRGauge 
              fatorR={stats.fatorR} 
              isAnexoIII={stats.isAnexoIII} 
            />
            <StrategyCard
              isAnexoIII={stats.isAnexoIII}
              gap={stats.gap}
              gapINSS={stats.gapINSS}
              currentMonthINSS={stats.currentMonthINSS}
            />
          </div>

          {/* Right Column - Add Form */}
          <div>
            <AddMonthForm onAdd={addEntry} />
          </div>
        </div>

        {/* History Table */}
        <HistoryTable
          entries={entries}
          onUpdate={updateEntry}
          onDelete={deleteEntry}
        />
      </div>
    </DashboardLayout>
  );
};

export default Index;
