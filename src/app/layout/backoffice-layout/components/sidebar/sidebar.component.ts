import { NgClass, NgFor, NgIf, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  children?: MenuItem[];
  open?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor, NgStyle, NgClass],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  constructor() {}

  menu: MenuItem[] = [
    {
      label: 'Control de Calidad',
      icon: 'https://cdn-icons-png.flaticon.com/512/3937/3937040.png',
      open: true,
      children: [
        {
          label: 'Mantenimiento',
          open: false,
          children: [
            { label: 'Medidas', route: 'medidas' },
            { label: 'Defectos', route: 'defectos' },
          ],
        },
        {
          label: 'Procesos',
          open: false,
          children: [{ label: 'Auditoría', route: 'auditoria' }],
        },
      ],
    },
  ];

  refreshPage(): void {
    location.reload();
    const menuOpenLabel = localStorage.getItem('menuOpen');
    if (menuOpenLabel) {
      this.menu.forEach((menuItem) => {
        menuItem.open = menuItem.label === menuOpenLabel;
      });
    }
  }

  // Método para cambiar el estado de apertura del submenú
  toggleMenu(item: MenuItem): void {
    const wasOpen = item.open;

    this.menu.forEach((menuItem) => {
      menuItem.open = false;
    });

    // Si estaba cerrado, ábrelo y guárdalo; si estaba abierto, ya no guarda nada
    if (!wasOpen) {
      item.open = true;
      localStorage.setItem('menuOpen', item.label);
    } else {
      localStorage.removeItem('menuOpen');
    }
  }

  toggleSubMenu(parent: MenuItem, child: MenuItem): void {
    // Cierra todos los hijos
    parent.children?.forEach((c) => (c.open = false));
    child.open = !child.open;
  }
}
