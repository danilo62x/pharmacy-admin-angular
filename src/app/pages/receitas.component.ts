import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Receita {
  id: string;
  paciente: string;
  medico: string;
  crm: string;
  medicamentos: string;
  tipo: string;
  status: string;
  data: string;
}

const RECEITAS: Receita[] = [
  { id: '1', paciente: 'Ana Paula Ferreira', medico: 'Dr. Marcos Vieira', crm: 'CRM/SP 112.345', medicamentos: 'Amoxicilina 500mg, Ibuprofeno 400mg', tipo: 'Comum', status: 'Dispensada', data: '28/06/2026' },
  { id: '2', paciente: 'Carlos Roberto Lima', medico: 'Dra. Patrícia Duarte', crm: 'CRM/SP 98.712', medicamentos: 'Clonazepam 2mg', tipo: 'Controle Especial B', status: 'Aguardando', data: '28/06/2026' },
  { id: '3', paciente: 'Fernanda Oliveira', medico: 'Dr. André Castilho', crm: 'CRM/SP 74.238', medicamentos: 'Ritalina 10mg', tipo: 'Controle Especial A', status: 'Aprovada', data: '27/06/2026' },
  { id: '4', paciente: 'João Carlos Silva', medico: 'Dra. Renata Moura', crm: 'CRM/SP 103.561', medicamentos: 'Losartana 50mg, Metformina 850mg', tipo: 'Comum', status: 'Dispensada', data: '27/06/2026' },
  { id: '5', paciente: 'Maria Eduarda Santos', medico: 'Dr. Fábio Teixeira', crm: 'CRM/RJ 56.890', medicamentos: 'Omeprazol 20mg', tipo: 'Comum', status: 'Dispensada', data: '26/06/2026' },
  { id: '6', paciente: 'Roberto Nascimento', medico: 'Dr. Paulo Barbosa', crm: 'CRM/SP 88.127', medicamentos: 'Codeína 30mg + Paracetamol 500mg', tipo: 'Controle Especial B', status: 'Recusada', data: '25/06/2026' },
  { id: '7', paciente: 'Lucia Helena Ramos', medico: 'Dra. Camila Fonseca', crm: 'CRM/MG 45.673', medicamentos: 'Atorvastatina 40mg', tipo: 'Comum', status: 'Aguardando', data: '25/06/2026' },
  { id: '8', paciente: 'Pedro Augusto Costa', medico: 'Dr. Marcos Vieira', crm: 'CRM/SP 112.345', medicamentos: 'Azitromicina 500mg', tipo: 'Comum', status: 'Dispensada', data: '24/06/2026' },
];

@Component({
  selector: 'app-receitas',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Receitas</h1>
          <p class="mt-1 text-sm text-muted">Gestão e controle de receitas médicas dispensadas.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Registrar receita
        </button>
      </div>

      <app-card title="Receitas Médicas" subtitle="Controle de receitas por tipo e status de dispensação" icon="clipboard" [hasHeaderSlot]="true">
        <div card-toolbar class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Paciente ou médico..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="tipoFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os tipos</option>
            <option value="Comum">Comum</option>
            <option value="Controle Especial A">Controle Especial A</option>
            <option value="Controle Especial B">Controle Especial B</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Dispensada">Dispensada</option>
            <option value="Aguardando">Aguardando</option>
            <option value="Aprovada">Aprovada</option>
            <option value="Recusada">Recusada</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Nº</th>
                <th class="py-3 pr-4 font-medium">Paciente</th>
                <th class="py-3 pr-4 font-medium">Médico / CRM</th>
                <th class="py-3 pr-4 font-medium">Medicamentos</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id.padStart(5, '0') }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.paciente }}</td>
                  <td class="py-3 pr-4">
                    <p class="text-body">{{ row.medico }}</p>
                    <p class="text-xs text-muted">{{ row.crm }}</p>
                  </td>
                  <td class="py-3 pr-4 max-w-[200px] truncate text-muted">{{ row.medicamentos }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="tipoClass(row.tipo)">{{ row.tipo }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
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
                  <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhuma receita encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class ReceitasPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  tipoFilter = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return RECEITAS.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.paciente.toLowerCase().includes(q) && !r.medico.toLowerCase().includes(q)) return false;
      }
      if (this.tipoFilter && r.tipo !== this.tipoFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Receitas');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Dispensada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Aguardando') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    if (status === 'Aprovada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }

  tipoClass(tipo: string) {
    if (tipo === 'Comum') return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    if (tipo === 'Controle Especial A') return 'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400';
    return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
  }
}
