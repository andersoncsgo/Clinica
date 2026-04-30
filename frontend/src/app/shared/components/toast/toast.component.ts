import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toast-stack" role="region" aria-label="Notificacoes">
      <div
        *ngFor="let t of toast.toasts(); trackBy: trackById"
        class="toast"
        [class.toast--success]="t.tipo === 'success'"
        [class.toast--error]="t.tipo === 'error'"
        [class.toast--info]="t.tipo === 'info'"
        role="status"
        aria-live="polite"
      >
        <span class="toast__icon" aria-hidden="true">
          <app-icon [name]="iconFor(t.tipo)" [size]="18"></app-icon>
        </span>
        <span class="toast__msg">{{ t.mensagem }}</span>
        <button
          type="button"
          class="toast__close"
          (click)="toast.dismiss(t.id)"
          aria-label="Fechar notificacao"
        >
          <app-icon name="x" [size]="16"></app-icon>
        </button>
      </div>
    </div>
  `,
  styles: [`
    :host { position: fixed; bottom: var(--space-5); right: var(--space-5); z-index: 200; }
    .toast-stack { display: flex; flex-direction: column; gap: var(--space-2); }
    .toast {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
      min-width: 280px;
      max-width: 380px;
      padding: var(--space-3) var(--space-4);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-left-width: 4px;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      font-size: var(--fs-14);
      animation: slide-in 200ms ease-out;
    }
    .toast--success { border-left-color: var(--color-success-fg); }
    .toast--success .toast__icon { color: var(--color-success-fg); }
    .toast--error { border-left-color: var(--color-danger); }
    .toast--error .toast__icon { color: var(--color-danger-fg); }
    .toast--info { border-left-color: var(--color-primary-600); }
    .toast--info .toast__icon { color: var(--color-primary-600); }

    .toast__icon { display: inline-flex; padding-top: 2px; }
    .toast__msg { flex: 1; color: var(--color-text); }
    .toast__close {
      background: transparent;
      border: none;
      color: var(--color-text-subtle);
      cursor: pointer;
      padding: 4px;
      border-radius: var(--radius-sm);
      display: inline-flex;
      transition: color var(--transition-fast), background-color var(--transition-fast);
    }
    .toast__close:hover { color: var(--color-text); background: var(--color-bg); }

    @keyframes slide-in {
      from { transform: translateY(8px); opacity: 0; }
      to   { transform: translateY(0);    opacity: 1; }
    }

    @media (max-width: 480px) {
      :host { left: var(--space-4); right: var(--space-4); bottom: var(--space-4); }
      .toast { min-width: 0; max-width: none; }
    }
  `],
})
export class ToastContainerComponent {
  readonly toast = inject(ToastService);

  trackById = (_: number, t: { id: number }) => t.id;

  iconFor(tipo: 'success' | 'error' | 'info'): 'check' | 'alert' | 'info' {
    if (tipo === 'success') return 'check';
    if (tipo === 'error') return 'alert';
    return 'info';
  }
}
