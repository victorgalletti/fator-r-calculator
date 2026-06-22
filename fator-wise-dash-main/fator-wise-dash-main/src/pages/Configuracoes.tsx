import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SALARIO_MINIMO_2025, SALARIO_MINIMO_2026, INSS_RATE, FATOR_R_TARGET, formatCurrency, formatPercent } from '@/lib/constants';
import { Settings, Info, Calculator, Target, Wallet } from 'lucide-react';

const Configuracoes = () => {
  const configItems = [
    {
      icon: Wallet,
      title: 'Salário Mínimo 2025',
      value: formatCurrency(SALARIO_MINIMO_2025),
      description: 'Valor base para cálculos do ano de 2025'
    },
    {
      icon: Wallet,
      title: 'Salário Mínimo 2026',
      value: formatCurrency(SALARIO_MINIMO_2026),
      description: 'Valor base para cálculos do ano de 2026'
    },
    {
      icon: Calculator,
      title: 'Alíquota INSS',
      value: formatPercent(INSS_RATE * 100),
      description: 'Taxa padrão para pró-labore no Simples Nacional'
    },
    {
      icon: Target,
      title: 'Meta Fator R',
      value: formatPercent(FATOR_R_TARGET * 100),
      description: 'Percentual mínimo para enquadramento no Anexo III'
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground mt-1">
            Parâmetros e constantes do sistema
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Constantes do Sistema (2026)
            </CardTitle>
            <CardDescription>
              Valores utilizados nos cálculos tributários
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {configItems.map((item) => (
              <div 
                key={item.title}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
              >
                <div className="p-3 rounded-xl bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <div className="text-xl font-bold text-primary">
                  {item.value}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Sobre o Fator R
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none text-muted-foreground">
            <p>
              O <strong>Fator R</strong> é a relação entre a folha de salários (incluindo pró-labore) 
              e a receita bruta dos últimos 12 meses da empresa.
            </p>
            <p>
              Quando o Fator R é igual ou superior a <strong>28%</strong>, empresas prestadoras de 
              serviços podem ser tributadas pelo <strong>Anexo III</strong> do Simples Nacional, 
              que possui alíquotas menores.
            </p>
            <p>
              Se o Fator R for inferior a 28%, a empresa será tributada pelo <strong>Anexo V</strong>, 
              com alíquotas mais elevadas.
            </p>
            <div className="mt-4 p-4 rounded-xl bg-warning/10 border border-warning/20">
              <p className="text-sm text-warning font-medium mb-0">
                ⚠️ Este é um simulador. Consulte sempre um contador para decisões tributárias.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Configuracoes;
