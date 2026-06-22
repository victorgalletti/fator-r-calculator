import { Info } from "lucide-react";
import { getSettings } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SettingsForm } from "@/components/settings-form";

export const dynamic = "force-dynamic";

export default async function ConfiguracoesPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
        <p className="mt-1 text-muted-foreground">
          Parâmetros e constantes do sistema.
        </p>
      </div>

      <SettingsForm settings={settings} />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-5" />
            Sobre o Fator R
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            O <strong className="text-foreground">Fator R</strong> é a relação
            entre a folha de salários (incluindo pró-labore) e a receita bruta
            dos últimos 12 meses da empresa.
          </p>
          <p>
            Quando o Fator R é igual ou superior à meta (padrão{" "}
            <strong className="text-foreground">28%</strong>), empresas de
            serviços podem ser tributadas pelo{" "}
            <strong className="text-foreground">Anexo III</strong> do Simples
            Nacional, com alíquotas menores. Abaixo da meta, caem no{" "}
            <strong className="text-foreground">Anexo V</strong>, com alíquotas
            mais altas.
          </p>
          <div className="rounded-xl border border-warning/20 bg-warning/10 p-4">
            <p className="font-medium text-warning">
              ⚠️ Este é um simulador. Consulte sempre um contador para decisões
              tributárias.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
