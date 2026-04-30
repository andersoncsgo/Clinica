import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { PacienteService } from '../../../core/services/paciente.service';
import { ToastService } from '../../../core/services/toast.service';
import { extrairMensagemErro } from '../../../core/services/error-handler';
import { IconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-paciente-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <a routerLink="/agendamentos" class="btn btn--ghost" aria-label="Voltar para agendamentos">
        <app-icon name="arrow-left" [size]="16"></app-icon>
        Voltar
      </a>
      <h1>Novo paciente</h1>
    </header>

    <form [formGroup]="form" (ngSubmit)="salvar()" class="card" novalidate>
      <h2 class="card__title">
        <app-icon name="user-plus" [size]="18"></app-icon>
        Dados do paciente
      </h2>

      <div class="form-grid form-grid--2">
        <div class="field" style="grid-column: 1 / -1;">
          <label class="field__label" for="nome">
            Nome completo <span class="required">*</span>
          </label>
          <input
            id="nome"
            type="text"
            class="input"
            formControlName="nome"
            autocomplete="name"
            [class.input--error]="erroCampo('nome')"
            placeholder="Ex: Maria Souza"
          />
          <span *ngIf="erroCampo('nome')" class="field__error">
            Informe o nome do paciente.
          </span>
        </div>

        <div class="field">
          <label class="field__label" for="cpf">
            CPF <span class="required">*</span>
          </label>
          <input
            id="cpf"
            type="text"
            inputmode="numeric"
            class="input"
            formControlName="cpf"
            [class.input--error]="erroCampo('cpf')"
            placeholder="000.000.000-00"
            maxlength="14"
          />
          <span class="field__hint">11 digitos ou no formato 000.000.000-00.</span>
          <span *ngIf="erroCampo('cpf')" class="field__error">
            CPF invalido. Use 11 digitos ou o formato 000.000.000-00.
          </span>
        </div>

        <div class="field">
          <label class="field__label" for="telefone">Telefone</label>
          <input
            id="telefone"
            type="tel"
            inputmode="tel"
            class="input"
            formControlName="telefone"
            autocomplete="tel"
            placeholder="(11) 99999-9999"
            maxlength="20"
          />
          <span class="field__hint">Opcional.</span>
        </div>

        <div class="field" style="grid-column: 1 / -1;">
          <label class="field__label" for="email">E-mail</label>
          <input
            id="email"
            type="email"
            class="input"
            formControlName="email"
            autocomplete="email"
            [class.input--error]="erroCampo('email')"
            placeholder="paciente@exemplo.com"
          />
          <span *ngIf="erroCampo('email')" class="field__error">
            Informe um e-mail valido.
          </span>
          <span *ngIf="!erroCampo('email')" class="field__hint">Opcional.</span>
        </div>
      </div>

      <div class="modal__actions">
        <a routerLink="/agendamentos" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="enviando()">
          <app-icon name="check" [size]="16"></app-icon>
          {{ enviando() ? 'Salvando...' : 'Cadastrar paciente' }}
        </button>
      </div>
    </form>
  `,
  styles: [`
    .page-head {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      margin-bottom: var(--space-5);
    }
  `],
})
export class PacienteNewComponent {
  private readonly fb = inject(FormBuilder);
  private readonly pacienteService = inject(PacienteService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly enviando = signal<boolean>(false);

  readonly form = this.fb.nonNullable.group({
    nome: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(150)]),
    cpf: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/^\d{11}$|^\d{3}\.\d{3}\.\d{3}-\d{2}$/),
    ]),
    telefone: this.fb.nonNullable.control('', [Validators.maxLength(20)]),
    email: this.fb.nonNullable.control('', [Validators.email, Validators.maxLength(150)]),
  });

  erroCampo(nome: string): boolean {
    const c = this.form.get(nome);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('Verifique os campos do formulario.');
      return;
    }

    const v = this.form.getRawValue();
    this.enviando.set(true);
    this.pacienteService.cadastrar({
      nome: v.nome.trim(),
      cpf: v.cpf.trim(),
      telefone: v.telefone.trim() || null,
      email: v.email.trim() || null,
    }).subscribe({
      next: () => {
        this.toast.success('Paciente cadastrado com sucesso.');
        this.enviando.set(false);
        this.router.navigateByUrl('/agendamentos');
      },
      error: err => {
        this.toast.error(extrairMensagemErro(err));
        this.enviando.set(false);
      },
    });
  }
}
