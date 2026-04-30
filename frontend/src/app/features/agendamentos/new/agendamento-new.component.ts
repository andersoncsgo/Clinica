import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  Paciente,
  Profissional,
  TipoAtendimento,
} from '../../../core/models/models';
import { AgendamentoService } from '../../../core/services/agendamento.service';
import { PacienteService } from '../../../core/services/paciente.service';
import { ProfissionalService } from '../../../core/services/profissional.service';
import { ToastService } from '../../../core/services/toast.service';
import { extrairMensagemErro } from '../../../core/services/error-handler';
import { IconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-agendamento-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <a routerLink="/agendamentos" class="btn btn--ghost" aria-label="Voltar para agendamentos">
        <app-icon name="arrow-left" [size]="16"></app-icon>
        Voltar
      </a>
      <h1>Novo agendamento</h1>
    </header>

    <form [formGroup]="form" (ngSubmit)="salvar()" class="card" novalidate>
      <h2 class="card__title">
        <app-icon name="calendar" [size]="18"></app-icon>
        Dados do agendamento
      </h2>

      <div class="form-grid form-grid--2">
        <div class="field">
          <label class="field__label" for="paciente">
            Paciente <span class="required">*</span>
          </label>
          <select
            id="paciente"
            class="select"
            formControlName="pacienteId"
            [class.select--error]="erroCampo('pacienteId')"
          >
            <option [ngValue]="null">Selecione um paciente</option>
            <option *ngFor="let p of pacientes()" [ngValue]="p.id">{{ p.nome }}</option>
          </select>
          <span *ngIf="erroCampo('pacienteId')" class="field__error">
            Selecione um paciente.
          </span>
        </div>

        <div class="field">
          <label class="field__label" for="profissional">
            Profissional <span class="required">*</span>
          </label>
          <select
            id="profissional"
            class="select"
            formControlName="profissionalId"
            [class.select--error]="erroCampo('profissionalId')"
          >
            <option [ngValue]="null">Selecione um profissional</option>
            <option *ngFor="let pr of profissionais()" [ngValue]="pr.id">
              {{ pr.nome }} &middot; {{ pr.especialidade }}
            </option>
          </select>
          <span *ngIf="erroCampo('profissionalId')" class="field__error">
            Selecione um profissional.
          </span>
        </div>

        <div class="field">
          <label class="field__label" for="dataHora">
            Data e hora <span class="required">*</span>
          </label>
          <input
            id="dataHora"
            type="datetime-local"
            class="input"
            formControlName="dataHora"
            [min]="minDataHora"
            [class.input--error]="erroCampo('dataHora')"
          />
          <span *ngIf="erroCampo('dataHora')" class="field__error">
            Informe uma data/hora futura.
          </span>
        </div>

        <div class="field">
          <label class="field__label" for="tipo">
            Tipo de atendimento <span class="required">*</span>
          </label>
          <select
            id="tipo"
            class="select"
            formControlName="tipoAtendimento"
            [class.select--error]="erroCampo('tipoAtendimento')"
          >
            <option [ngValue]="null">Selecione o tipo</option>
            <option *ngFor="let t of tipos" [ngValue]="t.value">{{ t.label }}</option>
          </select>
          <span *ngIf="erroCampo('tipoAtendimento')" class="field__error">
            Selecione o tipo de atendimento.
          </span>
        </div>
      </div>

      <div class="modal__actions">
        <a routerLink="/agendamentos" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="enviando()">
          <app-icon name="check" [size]="16"></app-icon>
          {{ enviando() ? 'Salvando...' : 'Criar agendamento' }}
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
export class AgendamentoNewComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly agendamentoService = inject(AgendamentoService);
  private readonly pacienteService = inject(PacienteService);
  private readonly profissionalService = inject(ProfissionalService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly pacientes = signal<Paciente[]>([]);
  readonly profissionais = signal<Profissional[]>([]);
  readonly enviando = signal<boolean>(false);

  readonly tipos: { value: TipoAtendimento; label: string }[] = [
    { value: 'CONSULTA', label: 'Consulta' },
    { value: 'RETORNO', label: 'Retorno' },
    { value: 'EXAME', label: 'Exame' },
  ];

  readonly minDataHora = this.formatarDateTimeLocal(new Date());

  readonly form = this.fb.nonNullable.group({
    pacienteId: this.fb.control<number | null>(null, { validators: [Validators.required] }),
    profissionalId: this.fb.control<number | null>(null, { validators: [Validators.required] }),
    dataHora: this.fb.control<string>('', { validators: [Validators.required] }),
    tipoAtendimento: this.fb.control<TipoAtendimento | null>(null, { validators: [Validators.required] }),
  });

  ngOnInit(): void {
    this.pacienteService.listar().subscribe({
      next: pl => this.pacientes.set(pl),
      error: err => this.toast.error(extrairMensagemErro(err)),
    });
    this.profissionalService.listar().subscribe({
      next: pl => this.profissionais.set(pl),
      error: err => this.toast.error(extrairMensagemErro(err)),
    });
  }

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

    if (!v.pacienteId || !v.profissionalId || !v.dataHora || !v.tipoAtendimento) {
      return;
    }

    if (new Date(v.dataHora).getTime() < Date.now()) {
      this.form.get('dataHora')?.setErrors({ pastDate: true });
      this.form.get('dataHora')?.markAsTouched();
      this.toast.error('A data/hora deve ser futura.');
      return;
    }

    this.enviando.set(true);
    this.agendamentoService.criar({
      pacienteId: v.pacienteId,
      profissionalId: v.profissionalId,
      dataHora: v.dataHora,
      tipoAtendimento: v.tipoAtendimento,
    }).subscribe({
      next: () => {
        this.toast.success('Agendamento criado com sucesso.');
        this.enviando.set(false);
        this.router.navigateByUrl('/agendamentos');
      },
      error: err => {
        this.toast.error(extrairMensagemErro(err));
        this.enviando.set(false);
      },
    });
  }

  private formatarDateTimeLocal(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
}
