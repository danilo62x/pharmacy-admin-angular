import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Medicamento {
  id: string;
  nome: string;
  principioAtivo: string;
  categoria: string;
  estoque: number;
  unidade: string;
  preco: string;
  status: string;
  validade: string;
}

const MEDICAMENTOS: Medicamento[] = [
  { id: '1', nome: 'Amoxicilina 500mg', principioAtivo: 'Amoxicilina', categoria: 'Antibiótico', estoque: 240, unidade: 'cx 14cp', preco: '28,90', status: 'Disponível', validade: '08/2027' },
  { id: '2', nome: 'Losartana Potássica 50mg', principioAtivo: 'Losartana', categoria: 'Anti-hipertensivo', estoque: 180, unidade: 'cx 30cp', preco: '14,50', status: 'Disponível', validade: '03/2027' },
  { id: '3', nome: 'Omeprazol 20mg', principioAtivo: 'Omeprazol', categoria: 'Antiulceroso', estoque: 12, unidade: 'cx 28cp', preco: '19,90', status: 'Estoque baixo', validade: '11/2026' },
  { id: '4', nome: 'Atorvastatina 40mg', principioAtivo: 'Atorvastatina', categoria: 'Hipolipemiante', estoque: 95, unidade: 'cx 30cp', preco: '22,60', status: 'Disponível', validade: '06/2027' },
  { id: '5', nome: 'Ritalina 10mg', principioAtivo: 'Metilfenidato', categoria: 'Psicoestimulante', estoque: 0, unidade: 'cx 30cp', preco: '89,90', status: 'Sem estoque', validade: '02/2027' },
  { id: '6', nome: 'Dipirona Sódica 500mg', principioAtivo: 'Dipirona', categoria: 'Analgésico', estoque: 320, unidade: 'cx 20cp', preco: '8,40', status: 'Disponível', validade: '10/2027' },
  { id: '7', nome: 'Metformina 850mg', principioAtivo: 'Metformina', categoria: 'Antidiabético', estoque: 145, unidade: 'cx 30cp', preco: '17,20', status: 'Disponível', validade: '05/2027' },
  { id: '8', nome: 'Azitromicina 500mg', principioAtivo: 'Azitromicina', categoria: 'Antibiótico', estoque: 8, unidade: 'cx 3cp', preco: '34,70', status: 'Estoque baixo', validade: '04/2027' },
  { id: '9', nome: 'Clonazepam 2mg', principioAtivo: 'Clonazepam', categoria: 'Benzodiazepínico', estoque: 55, unidade: 'cx 30cp', preco: '26,50', status: 'Disponível', validade: '01/2028' },
  { id: '10', nome: 'Simeticona 40mg', principioAtivo: 'Simeticona', categoria: 'Antiflatulento', estoque: 210, unidade: 'cx 20cp', preco: '12,90', status: 'Disponível', validade: '09/2027' },
];

@Component({
  selector: 'app-medicamentos',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Medicamentos</h1>
          <p class="mt-1 text-sm text-muted">Controle de estoque e cadastro de medicamentos.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo medicamento
        </button>
      </div>

      <app-card title="Lista de Medicamentos" subtitle="Pesquise por nome, princípio ativo ou filtre por status" icon="pill" [hasHeaderSlot]="true">
        <div card-toolbar class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Nome ou princípio ativo..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Disponível">Disponível</option>
            <option value="Estoque baixo">Estoque baixo</option>
            <option value="Sem estoque">Sem estoque</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'item selecionado' : 'itens selecionados' }}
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
                <th class="py-3 pr-4 font-medium">Medicamento</th>
                <th class="py-3 pr-4 font-medium">Categoria</th>
                <th class="py-3 pr-4 font-medium">Estoque</th>
                <th class="py-3 pr-4 font-medium">Preço Unit.</th>
                <th class="py-3 pr-4 font-medium">Validade</th>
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
                  <td class="py-3 pr-4">
                    <p class="font-medium text-heading">{{ row.nome }}</p>
                    <p class="text-xs text-muted">{{ row.principioAtivo }} · {{ row.unidade }}</p>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.categoria }}</td>
                  <td class="py-3 pr-4 font-medium" [class]="row.estoque === 0 ? 'text-error-600' : row.estoque < 15 ? 'text-warning-600' : 'text-heading'">
                    {{ row.estoque }}
                  </td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.preco }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.validade }}</td>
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
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhum medicamento encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class MedicamentosPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return MEDICAMENTOS.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.nome.toLowerCase().includes(q) && !r.principioAtivo.toLowerCase().includes(q)) return false;
      }
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Medicamentos');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Disponível') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Estoque baixo') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
