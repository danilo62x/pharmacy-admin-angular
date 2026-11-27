import { Injectable } from '@angular/core';

export interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
  badge?: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly sections: MenuSection[] = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Estoque & Produtos',
      items: [
        { label: 'Medicamentos', icon: 'pill', href: '/medicamentos' },
        { label: 'Fornecedores', icon: 'truck', href: '/fornecedores' },
      ],
    },
    {
      title: 'Atendimento',
      items: [
        { label: 'Receitas', icon: 'clipboard', href: '/receitas' },
        { label: 'Vendas', icon: 'shopping-bag', href: '/vendas' },
        { label: 'Clientes', icon: 'users', href: '/clientes' },
      ],
    },
    {
      title: 'Relatórios',
      items: [
        { label: 'Faturamento', icon: 'chart', href: '/charts' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ];
}
