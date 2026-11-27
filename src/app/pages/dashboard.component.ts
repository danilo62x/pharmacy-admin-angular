import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const VENDAS_MENSAIS = [
  { label: 'Jan', value: 62, amount: '38.410' },
  { label: 'Fev', value: 70, amount: '43.820' },
  { label: 'Mar', value: 55, amount: '34.590' },
  { label: 'Abr', value: 83, amount: '52.270' },
  { label: 'Mai', value: 91, amount: '57.340' },
  { label: 'Jun', value: 74, amount: '46.180' },
];

const CATEGORIAS = [
  { label: 'Medicamentos', vendas: '2.840', delta: '+6,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Dermocosméticos', vendas: '1.120', delta: '+11,4%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Higiene & Beleza', vendas: '870', delta: '+3,8%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Vitaminas & Supl.', vendas: '540', delta: '+17,3%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
  { label: 'Outros', vendas: '230', delta: '-2,1%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
];

const VENDAS_RECENTES = [
  { id: 1, cliente: 'Ana Paula Ferreira', initials: 'AF', produto: 'Amoxicilina 500mg (cx 14cp)', valor: '28,90', status: 'Concluída', data: 'Hoje, 10:15' },
  { id: 2, cliente: 'João Carlos Silva', initials: 'JS', produto: 'Losartana Potássica 50mg', valor: '14,50', status: 'Concluída', data: 'Hoje, 09:42' },
  { id: 3, cliente: 'Maria Eduarda Santos', initials: 'MS', produto: 'Omeprazol 20mg + Dipirona 500mg', valor: '37,80', status: 'Aguard. Receita', data: 'Hoje, 09:01' },
  { id: 4, cliente: 'Carlos Roberto Lima', initials: 'CL', produto: 'Atorvastatina 40mg', valor: '22,60', status: 'Concluída', data: 'Ontem, 18:33' },
  { id: 5, cliente: 'Fernanda Oliveira', initials: 'FO', produto: 'Ritalina 10mg (cx 30cp)', valor: '89,90', status: 'Requer Receita C', data: 'Ontem, 17:20' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
          <p class="mt-1 text-sm text-muted">Visão geral da farmácia nos últimos 30 dias.</p>
        </div>
        <div class="flex items-center gap-2">
          <select class="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <app-icon name="plus" [size]="16" /> Nova venda
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <app-stats-card title="Medicamentos em estoque" value="4.218 itens" icon="pill" accent="brand" trend="up" trendValue="3,4%" />
        <app-stats-card title="Receitas do dia" value="47" icon="clipboard" accent="info" trend="up" trendValue="12,5%" />
        <app-stats-card title="Vendas do dia" value="R$ 3.840" icon="shopping-bag" accent="success" trend="up" trendValue="8,7%" />
        <app-stats-card title="Clientes ativos" value="1.563" icon="users" accent="warning" trend="up" trendValue="5,2%" />
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <app-card title="Faturamento mensal" subtitle="Evolução de vendas no semestre" icon="chart" class="xl:col-span-2 block">
          <div class="space-y-4">
            @for (row of vendasMensais; track row.label) {
              <div class="flex items-center gap-4">
                <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
                <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div class="bg-brand-500 transition-all" [style.width.%]="row.value"></div>
                </div>
                <span class="w-20 text-right text-sm font-medium text-heading">R$ {{ row.amount }}</span>
              </div>
            }
          </div>
        </app-card>

        <app-card title="Vendas por categoria" subtitle="Top 5 categorias do mês" icon="grid">
          <ul class="space-y-4">
            @for (cat of categorias; track cat.label) {
              <li class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold" [class]="cat.bg">
                    {{ cat.label.charAt(0) }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-heading">{{ cat.label }}</p>
                    <p class="text-xs text-muted">{{ cat.vendas }} unid. vendidas</p>
                  </div>
                </div>
                <span class="text-xs font-semibold" [class]="cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'">{{ cat.delta }}</span>
              </li>
            }
          </ul>
        </app-card>
      </div>

      <app-card title="Vendas recentes" subtitle="Últimas transações registradas no caixa" icon="shopping-bag">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Cliente</th>
                <th class="py-3 pr-4 font-medium">Produto(s)</th>
                <th class="py-3 pr-4 font-medium">Valor</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Horário</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of vendasRecentes; track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <span class="text-heading">{{ row.cliente }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 max-w-[220px] truncate">{{ row.produto }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.valor }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardPageComponent implements OnInit {
  private ui = inject(UiService);

  protected vendasMensais = VENDAS_MENSAIS;
  protected categorias = CATEGORIAS;
  protected vendasRecentes = VENDAS_RECENTES;

  ngOnInit() {
    this.ui.setPageTitle('Dashboard — FarmaPanel');
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Aguard. Receita') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
