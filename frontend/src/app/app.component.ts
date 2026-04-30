import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { IconComponent } from './shared/components/icon/icon.component';
import { ToastContainerComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    ToastContainerComponent,
  ],
  template: `
    <a class="skip-link" href="#main">Pular para o conteudo</a>

    <header class="topbar" role="banner">
      <div class="container topbar__inner">
        <a routerLink="/agendamentos" class="brand" aria-label="Pagina inicial">
          <span class="brand__icon" aria-hidden="true">
            <app-icon name="stethoscope" [size]="22"></app-icon>
          </span>
          <span class="brand__text">Clinica</span>
        </a>

        <nav class="nav" aria-label="Navegacao principal">
          <a
            routerLink="/agendamentos"
            routerLinkActive="nav__link--active"
            class="nav__link"
          >
            <app-icon name="calendar" [size]="16"></app-icon>
            <span>Agendamentos</span>
          </a>
          <a
            routerLink="/pacientes/novo"
            routerLinkActive="nav__link--active"
            class="nav__link"
          >
            <app-icon name="user-plus" [size]="16"></app-icon>
            <span>Novo paciente</span>
          </a>
        </nav>
      </div>
    </header>

    <main id="main" class="main" role="main">
      <div class="container">
        <router-outlet></router-outlet>
      </div>
    </main>

    <app-toast-container></app-toast-container>
  `,
  styles: [`
    .topbar {
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
      position: sticky;
      top: 0;
      z-index: 50;
    }
    .topbar__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      gap: var(--space-4);
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      font-weight: var(--fw-semibold);
      color: var(--color-text);
      font-size: var(--fs-18);
      text-decoration: none;
      cursor: pointer;
    }
    .brand:hover { color: var(--color-primary-700); text-decoration: none; }
    .brand__icon {
      display: inline-flex;
      width: 36px; height: 36px;
      align-items: center; justify-content: center;
      background: var(--color-primary-50);
      color: var(--color-primary-700);
      border-radius: var(--radius-md);
    }
    .brand__text { letter-spacing: -0.01em; }

    .nav {
      display: flex;
      align-items: center;
      gap: var(--space-1);
    }
    .nav__link {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: 8px 12px;
      font-size: var(--fs-14);
      font-weight: var(--fw-medium);
      color: var(--color-text-muted);
      text-decoration: none;
      border-radius: var(--radius-md);
      cursor: pointer;
      min-height: 40px;
      transition: background-color var(--transition-base), color var(--transition-base);
    }
    .nav__link:hover {
      background: var(--color-bg);
      color: var(--color-text);
      text-decoration: none;
    }
    .nav__link--active {
      background: var(--color-primary-50);
      color: var(--color-primary-700);
    }
    .nav__link--active:hover { background: var(--color-primary-50); color: var(--color-primary-700); }

    .main {
      padding: var(--space-6) 0 var(--space-8);
    }

    @media (max-width: 640px) {
      .nav__link span { display: none; }
      .nav__link { padding: 8px; }
    }
  `],
})
export class AppComponent {}
