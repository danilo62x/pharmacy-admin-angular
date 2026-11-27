import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Cliente {
  id: string;
  nome: string;
  initials: string;
  cpf: string;
  telefone: string;
  email: string;
  programa: string;
  totalCompras: string;
  ultimaCompra: string;
  status: string;
}

const CLIENTES: Cliente[] = [
  { id: '1', nome: 'Ana Paula Ferreira', initials: 'AF', cpf: '312.***.***.48', telefone: '(11) 98412-3344', email: 'ana.ferreira@email.com', programa: 'Fidelidade Ouro', totalCompras: '1.240,50', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '2', nome: 'João Carlos Silva', initials: 'JS', cpf: '478.***.***.92', telefone: '(11) 97612-5521', email: 'joao.silva@email.com', programa: 'Fidelidade Prata', totalCompras: '580,00', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '3', nome: 'Maria Eduarda Santos', initials: 'MS', cpf: '591.***.***.17', telefone: '(21) 96812-7890', email: 'medu.santos@email.com', programa: 'Nenhum', totalCompras: '210,30', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '4', nome: 'Carlos Roberto Lima', initials: 'CL', cpf: '203.***.***.63', telefone: '(11) 98312-0011', email: 'carlos.lima@email.com', programa: 'Fidelidade Ouro', totalCompras: '3.480,00', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '5', nome: 'Fernanda Oliveira', initials: 'FO', cpf: '644.***.***.30', telefone: '(11) 99214-5678', email: 'f.oliveira@email.com', programa: 'Fidelidade Prata', totalCompras: '890,70', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '6', nome: 'Roberto Nascimento', initials: 'RN', cpf: '122.***.***.55', telefone: '(31) 97115-3344', email: 'roberto.n@email.com', programa: 'Nenhum', totalCompras: '145,00', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '7', nome: 'Lucia Helena Ramos', initials: 'LR', cpf: '789.***.***.21', telefone: '(11) 96012-8877', email: 'lucia.ramos@email.com', programa: 'Fidelidade Ouro', totalCompras: '2.670,10', ultimaCompra: '26/06/2026', status: 'Ativo' },
  { id: '8', nome: 'Pedro Augusto Costa', initials: 'PC', cpf: '357.***.***.84', telefone: '(11) 98712-6655', email: 'pedro.costa@email.com', programa: 'Fidelidade Prata', totalCompras: '430,20', ultimaCompra: '26/06/2026', status: 'Inativo' },
  { id: '9', nome: 'Sandra Beatriz Lopes', initials: 'SL', cpf: '914.***.***.72', telefone: '(19) 99314-2233', email: 'sandra.lopes@email.com', programa: 'Fidelidade Ouro', totalCompras: '5.120,80', ultimaCompra: '25/06/2026', status: 'Ativo' },
  { id: '10', nome: 'Marcos Antônio Pinto', initials: 'MP', cpf: '451.***.***.09', telefone: '(11) 97214-9900', email: 'marcos.pinto@email.com', programa: 'Nenhum', totalCompras: '88,90', ultimaCompra: '25/06/2026', status: 'Inativo' },
];

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Clientes</h1>
          <p class="mt-1 text-sm text-muted">Base de clientes e programa de fidelidade.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo cliente
        </button>
      </div>

      <app-card title="Base de Clientes" subtitle="Gerencie o cadastro e o programa de fidelidade" icon="users" [hasHeaderSlot]="true">
        <div card-toolbar class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Nome, CPF ou e-mail..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="programaFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os programas</option>
            <option value="Fidelidade Ouro">Fidelidade Ouro</option>
            <option value="Fidelidade Prata">Fidelidade Prata</option>
            <option value="Nenhum">Sem programa</option>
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
              {{ selected().length }} {{ selected().length === 1 ? 'cliente selecionado' : 'clientes selecionados' }}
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
                <th class="py-3 pr-4 font-medium">Cliente</th>
                <th class="py-3 pr-4 font-medium">CPF</th>
                <th class="py-3 pr-4 font-medium">Contato</th>
                <th class="py-3 pr-4 font-medium">Programa</th>
                <th class="py-3 pr-4 font-medium">Total compras</th>
                <th class="py-3 pr-4 font-medium">Última compra</th>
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
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <div>
                        <p class="font-medium text-heading">{{ row.nome }}</p>
                        <p class="text-xs text-muted">{{ row.email }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cpf }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="programaClass(row.programa)">{{ row.programa }}</span>
                  </td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.totalCompras }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.ultimaCompra }}</td>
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
                  <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhum cliente encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class ClientesPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  programaFilter = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return CLIENTES.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.nome.toLowerCase().includes(q) && !r.cpf.includes(q) && !r.email.toLowerCase().includes(q)) return false;
      }
      if (this.programaFilter && r.programa !== this.programaFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Clientes');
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

  programaClass(programa: string) {
    if (programa === 'Fidelidade Ouro') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    if (programa === 'Fidelidade Prata') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }
}
