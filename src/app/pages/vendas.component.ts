import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Venda {
  id: string;
  cliente: string;
  atendente: string;
  itens: number;
  total: string;
  pagamento: string;
  status: string;
  data: string;
}

const VENDAS: Venda[] = [
  { id: '1024', cliente: 'Ana Paula Ferreira', atendente: 'Juliana M.', itens: 3, total: '87,30', pagamento: 'Cartão Débito', status: 'Concluída', data: '28/06/2026 10:15' },
  { id: '1023', cliente: 'João Carlos Silva', atendente: 'Rafael T.', itens: 2, total: '29,00', pagamento: 'Dinheiro', status: 'Concluída', data: '28/06/2026 09:42' },
  { id: '1022', cliente: 'Maria Eduarda Santos', atendente: 'Juliana M.', itens: 1, total: '89,90', pagamento: 'Cartão Crédito', status: 'Aguard. Receita', data: '28/06/2026 09:01' },
  { id: '1021', cliente: 'Carlos Roberto Lima', atendente: 'Rafael T.', itens: 4, total: '152,40', pagamento: 'PIX', status: 'Concluída', data: '27/06/2026 18:33' },
  { id: '1020', cliente: 'Fernanda Oliveira', atendente: 'Carla S.', itens: 1, total: '89,90', pagamento: 'Cartão Crédito', status: 'Cancelada', data: '27/06/2026 17:20' },
  { id: '1019', cliente: 'Roberto Nascimento', atendente: 'Carla S.', itens: 5, total: '214,70', pagamento: 'PIX', status: 'Concluída', data: '27/06/2026 16:45' },
  { id: '1018', cliente: 'Lucia Helena Ramos', atendente: 'Juliana M.', itens: 2, total: '41,80', pagamento: 'Dinheiro', status: 'Concluída', data: '26/06/2026 14:12' },
  { id: '1017', cliente: 'Pedro Augusto Costa', atendente: 'Rafael T.', itens: 3, total: '73,50', pagamento: 'Cartão Débito', status: 'Concluída', data: '26/06/2026 11:58' },
  { id: '1016', cliente: 'Sandra Beatriz Lopes', atendente: 'Carla S.', itens: 6, total: '320,00', pagamento: 'Cartão Crédito', status: 'Concluída', data: '25/06/2026 10:30' },
  { id: '1015', cliente: 'Marcos Antônio Pinto', atendente: 'Juliana M.', itens: 1, total: '18,90', pagamento: 'Dinheiro', status: 'Concluída', data: '25/06/2026 09:05' },
];

@Component({
  selector: 'app-vendas',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Vendas</h1>
          <p class="mt-1 text-sm text-muted">Histórico de vendas e transações do caixa.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Nova venda
        </button>
      </div>

      <app-card title="Histórico de Vendas" subtitle="Filtre por status, forma de pagamento ou pesquise por cliente" icon="shopping-bag" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Cliente ou atendente..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="pagamentoFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos pagamentos</option>
            <option value="Dinheiro">Dinheiro</option>
            <option value="PIX">PIX</option>
            <option value="Cartão Débito">Cartão Débito</option>
            <option value="Cartão Crédito">Cartão Crédito</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Concluída">Concluída</option>
            <option value="Aguard. Receita">Aguard. Receita</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'venda selecionada' : 'vendas selecionadas' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
            </div>
          </div>
        }

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Nº Venda</th>
                <th class="py-3 pr-4 font-medium">Cliente</th>
                <th class="py-3 pr-4 font-medium">Atendente</th>
                <th class="py-3 pr-4 font-medium">Itens</th>
                <th class="py-3 pr-4 font-medium">Total</th>
                <th class="py-3 pr-4 font-medium">Pagamento</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data/Hora</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.cliente }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.atendente }}</td>
                  <td class="py-3 pr-4 text-center">{{ row.itens }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.total }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.pagamento }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-xs text-muted">{{ row.data }}</td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="download" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhuma venda encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class VendasPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  pagamentoFilter = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return VENDAS.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.cliente.toLowerCase().includes(q) && !r.atendente.toLowerCase().includes(q)) return false;
      }
      if (this.pagamentoFilter && r.pagamento !== this.pagamentoFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Vendas');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Aguard. Receita') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
