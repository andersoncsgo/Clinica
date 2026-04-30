import { Injectable, signal } from '@angular/core';

export type ToastTipo = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  tipo: ToastTipo;
  mensagem: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _toasts = signal<Toast[]>([]);
  private nextId = 1;
  readonly toasts = this._toasts.asReadonly();

  success(mensagem: string): void {
    this.show('success', mensagem);
  }

  error(mensagem: string): void {
    this.show('error', mensagem);
  }

  info(mensagem: string): void {
    this.show('info', mensagem);
  }

  private show(tipo: ToastTipo, mensagem: string): void {
    const id = this.nextId++;
    this._toasts.update(list => [...list, { id, tipo, mensagem }]);
    setTimeout(() => this.dismiss(id), 4500);
  }

  dismiss(id: number): void {
    this._toasts.update(list => list.filter(t => t.id !== id));
  }
}
