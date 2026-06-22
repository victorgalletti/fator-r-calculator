import { Calculator, Receipt, Wallet } from "lucide-react";
import { getEntries, getSettings } from "@/lib/data";
import { computeStats } from "@/lib/calc";
import { formatBRL } from "@/lib/format";
import { StatCard } from "@/components/stat-card";
import { FatorRGauge } from "@/components/fator-r-gauge";
import { StrategyCard } from "@/components/strategy-card";
import { AddMonthForm } from "@/components/add-month-form";
import { HistoryTable } from "@/components/history-table";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [entries, settings] = await Promise.all([getEntries(), getSettings()]);
  const stats = computeStats(entries, settings);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Fator R</h1>
        <p className="mt-1 text-muted-foreground">
          Gerencie sua estratégia tributária do Simples Nacional.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Receita bruta total"
          value={formatBRL(stats.totalReceita)}
          icon={Receipt}
          subtitle={`${stats.monthCount} mês(es) registrado(s)`}
        />
        <StatCard
          title="Pró-labore total"
          value={formatBRL(stats.totalProLabore)}
          icon={Wallet}
          subtitle="Soma da folha de pagamento"
        />
        <StatCard
          title="INSS mensal atual"
          value={formatBRL(stats.currentMonthINSS)}
          icon={Calculator}
          subtitle={`${settings.inssRate}% do último pró-labore`}
          variant={stats.isAnexoIII ? "success" : "warning"}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <FatorRGauge
            fatorR={stats.fatorR}
            target={settings.fatorRTarget}
            isAnexoIII={stats.isAnexoIII}
          />
          <StrategyCard stats={stats} inssRate={settings.inssRate} />
        </div>
        <div>
          <AddMonthForm
            salarioMinimo2025={settings.salarioMinimo2025}
            salarioMinimo2026={settings.salarioMinimo2026}
          />
        </div>
      </div>

      <HistoryTable entries={entries} target={settings.fatorRTarget} />
    </div>
  );
}
