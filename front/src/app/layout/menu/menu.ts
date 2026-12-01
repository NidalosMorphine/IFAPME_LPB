import { Component, model } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, DrawerModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu {
  /** Ouvert / fermé (two-way binding : [(visible)]) */
  readonly visible = model(false);

  /** 👉 Ajoutez vos entrées ici (pensez à déclarer la route dans app.routes.ts) */
  protected readonly items: MenuItem[] = [
    { label: 'Accueil', icon: 'pi pi-home', route: '/' },
    { label: 'Marques', icon: 'pi pi-tag', route: '/marques' },
    { label: 'Catégories', icon: 'pi pi-th-large', route: '/categories' },
    { label: 'Modèles', icon: 'pi pi-list', route: '/modeles' },
    { label: 'Propriétaires', icon: 'pi pi-users', route: '/proprietaires' },
    { label: 'Voitures', icon: 'pi pi-car', route: '/voitures' },
    { label: 'Entretiens', icon: 'pi pi-wrench', route: '/entretiens' }
  ];
}
