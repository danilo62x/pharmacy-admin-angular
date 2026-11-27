import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Fornecedor {
  id: string;
  razaoSocial: string;
  cnpj: string;
  representante: string;
  telefone: string;
  categoria: string;
  ultimoPedido: string;
  valorMedio: string;
  status: string;
}

const FORNECEDORES: Fornecedor[] = [
  { id: '1', razaoSocial: 'EMS S/A Farmacêutica', cnpj: '57.507.378/0001-04', representante: 'Paulo Ricardo', telefone: '(11) 4133-5000', categoria: 'Genéricos', ultimoPedido: '20/06/2026', valorMedio: '12.480,00', status: 'Ativo' },
  { id: '2', razaoSocial: 'Medley Farmacêutica Ltda.', cnpj: '02.816.331/0001-40', representante: 'Claudia Mendes', telefone: '(11) 2176-3300', categoria: 'Genéricos', ultimoPedido: '15/06/2026', valorMedio: '9.750,00', status: 'Ativo' },
  { id: '3', razaoSocial: 'Eurofarma Laboratórios S/A', cnpj: '61.190.096/0001-92', representante: 'Fernando Alves', telefone: '(11) 3527-2700', categoria: 'Referência', ultimoPedido: '18/06/2026', valorMedio: '22.340,00', status: 'Ativo' },
  { id: '4', razaoSocial: 'União Química Farmacêutica', cnpj: '02.300.861/0001-93', representante: 'Renata Gomes', telefone: '(62) 3412-8800', categoria: 'Genéricos', ultimoPedido: '10/06/2026', valorMedio: '7.890,00', status: 'Ativo' },
  { id: '5', razaoSocial: 'Hypermarcas S/A', cnpj: '02.932.074/0001-91', representante: 'Diego Santos', telefone: '(11) 3818-7500', categoria: 'MIP / OTC', ultimoPedido: '22/06/2026', valorMedio: '5.420,00', status: 'Ativo' },
  { id: '6', razaoSocial: 'Aché Laboratórios Farmacêuticos', cnpj: '60.659.463/0001-91', representante: 'Márcia Vieira', telefone: '(11) 4134-7700', categoria: 'Referência', ultimoPedido: '05/06/2026', valorMedio: '18.600,00', status: 'Inativo' },
  { id: '7', razaoSocial: 'Distribuidora Profarma SP', cnpj: '54.342.358/0001-31', representante: 'André Lima', telefone: '(11) 3906-2200', categoria: 'Distribuidora', ultimoPedido: '25/06/2026', valorMedio: '41.200,00', status: 'Ativo' },
  { id: '8', razaoSocial: 'Mantecorp Industria Química', cnpj: '33.100.184/0001-50', representante: 'Tatiane Rocha', telefone: '(21) 2528-7000', categoria: 'Dermocosméticos', ultimoPedido: '12/06/2026', valorMedio: '3.750,00', status: 'Ativo' },
];

@Component({
  selector: 'app-fornecedores',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Fornecedores</h1>
          <p class="mt-1 text-sm text-muted">Cadastro de laboratórios, distribuidoras e fornecedores.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo fornecedor
        </button>
      </div>

      <app-card title="Lista de Fornecedores" subtitle="Filtre por categoria ou pesquise por nome/CNPJ" icon="truck" [hasHeaderSlot]="true">
        <div card-toolbar class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Razão social ou CNPJ..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="categoriaFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todas as categorias</option>
            <option value="Genéricos">Genéricos</option>
            <option value="Referência">Referência</option>
            <option value="MIP / OTC">MIP / OTC</option>
            <option value="Distribuidora">Distribuidora</option>
            <option value="Dermocosméticos">Dermocosméticos</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'fornecedor selecionado' : 'fornecedores selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
                <th class="py-3 pr-4 font-medium">Fornecedor</th>
                <th class="py-3 pr-4 font-medium">CNPJ</th>
                <th class="py-3 pr-4 font-medium">Representante</th>
                <th class="py-3 pr-4 font-medium">Telefone</th>
                <th class="py-3 pr-4 font-medium">Categoria</th>
                <th class="py-3 pr-4 font-medium">Último Pedido</th>
                <th class="py-3 pr-4 font-medium">Ticket Médio</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.razaoSocial }}</td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cnpj }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.representante }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="categoriaClass(row.categoria)">{{ row.categoria }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.ultimoPedido }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.valorMedio }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="edit" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><app-icon name="trash" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhum fornecedor encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class FornecedoresPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  categoriaFilter = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return FORNECEDORES.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.razaoSocial.toLowerCase().includes(q) && !r.cnpj.includes(q)) return false;
      }
      if (this.categoriaFilter && r.categoria !== this.categoriaFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Fornecedores');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }

  categoriaClass(categoria: string) {
    if (categoria === 'Genéricos') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    if (categoria === 'Referência') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500';
    if (categoria === 'MIP / OTC') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (categoria === 'Distribuidora') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }
}
