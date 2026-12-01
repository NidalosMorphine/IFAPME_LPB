import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Topbar } from './layout/topbar/topbar';
import { Menu } from './layout/menu/menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Topbar, Menu],
  template: `
    <app-topbar (menuToggle)="menuOuvert.set(true)" />
    <app-menu [(visible)]="menuOuvert" />

    <main class="content">
      <router-outlet />
    </main>
  `,
  styles: `
    .content {
      padding: calc(var(--topbar-height) + 1.5rem) 1.5rem 1.5rem;
      max-width: 1200px;
      margin: 0 auto;
    }
  `
})
export class App {
  protected readonly menuOuvert = signal(false);
}
