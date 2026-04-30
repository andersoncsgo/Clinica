import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  Agendamento,
  AgendamentoFiltro,
  Paciente,
  Profissional,
  StatusAgendamento,
} from '../../../core/models/models';
import { AgendamentoService } from '../../../core/services/agendamento.service';
import { PacienteService } from '../../../core/services/paciente.service';
import { ProfissionalService } from '../../../core/services/profissional.service';
import { ToastService } from '../../../core/services/toast.service';
import { extrairMensagemErro } from '../../../core/services/error-handler';
import { IconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-agendamentos-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <div>
        <h1>Agendamentos</h1>
        <p class="page-head__subtitle">Visualize, filtre e gerencie os agendamentos da clinica.</p>
      </div>
      <a routerLink="/agendamentos/novo" class="btn btn--primary">
        <app-icon name="plus" [size]="16"></app-icon>
        Novo agendamento
      </a>
    </header>

    <section class="card filters" aria-labelledby="filtros-titulo">
      <h2 id="filtros-titulo" class="card__title">
        <app-icon name="filter" [size]="18"></app-icon>
        Filtros
      </h2>

      <div class="form-grid form-grid--2">
        <div class="field">
          <label class="field__label" for="f-paciente">Paciente</label>
          <select
            id="f-paciente"
            class="select"
            [(ngModel)]="filtroPacienteId"
            (change)="aplicarFiltros()"
          >
            <option [ngValue]="null">Todos</option>
            <option *ngFor="let p of pacientes()" [ngValue]="p.id">{{ p.nome }}</option>
          </select>
        </div>

        <div class="field">
          <label class="field__label" for="f-profissional">Profissional</label>
          <select
            id="f-profissional"
            class="select"
            [(ngModel)]="filtroProfissionalId"
            (change)="aplicarFiltros()"
          >
            <option [ngValue]="null">Todos</option>
            <option *ngFor="let p of profissionais()" [ngValue]="p.id">
              {{ p.nome }} &middot; {{ p.especialidade }}
            </option>
          </select>
        </div>

        <div class="field">
          <label class="field__label" for="f-status">Status</label>
          <select
            id="f-status"
            class="select"
            [(ngModel)]="filtroStatus"
            (change)="aplicarFiltros()"
          >
            <option [ngValue]="null">Todos</option>
            <option value="AGENDADO">Agendado</option>
            <option value="CANCELADO">Cancelado</option>
          </select>
        </div>

        <div class="field field--actions">
          <button
            type="button"
            class="btn btn--secondary"
            (click)="limparFiltros()"
            [disabled]="!temFiltrosAtivos()"
          >
            <app-icon name="x" [size]="16"></app-icon>
            Limpar filtros
          </button>
        </div>
      </div>
    </section>

    <section class="lista">
      <div *ngIf="carregando(); else lista" class="empty" aria-live="polite">
        Carregando agendamentos...
      </div>

      <ng-template #lista>
        <div *ngIf="agendamentos().length === 0" class="empty card">
          <h3>Nenhum agendamento encontrado</h3>
          <p>Ajuste os filtros ou crie um novo agendamento.</p>
        </div>

        <div *ngIf="agendamentos().length > 0" class="table-wrap">
          <table class="table" aria-label="Lista de agendamentos">
            <thead>
              <tr>
                <th scope="col">Data e hora</th>
                <th scope="col">Paciente</th>
                <th scope="col">Profissional</th>
                <th scope="col">Tipo</th>
                <th scope="col">Status</th>
                <th scope="col" style="width:1%; white-space:nowrap;">Acoes</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of agendamentos(); trackBy: trackById">
                <td>{{ a.dataHora | date: "dd/MM/yyyy 'as' HH:mm" }}</td>
                <td>
                  <div class="cell-strong">{{ a.paciente.nome }}</div>
                  <div class="cell-sub">CPF {{ a.paciente.cpf }}</div>
                </td>
                <td>
                  <div class="cell-strong">{{ a.profissional.nome }}</div>
                  <div class="cell-sub">{{ a.profissional.especialidade }}</div>
                </td>
                <td>{{ tipoLabel(a.tipoAtendimento) }}</td>
                <td>
                  <span
                    class="badge"
                    [class.badge--agendado]="a.status === 'AGENDADO'"
                    [class.badge--cancelado]="a.status === 'CANCELADO'"
                  >
                    {{ a.status === 'AGENDADO' ? 'Agendado' : 'Cancelado' }}
                  </span>
                  <div *ngIf="a.status === 'CANCELADO' && a.motivoCancelamento"
                       class="cell-sub" style="margin-top:4px;">
                    Motivo: {{ a.motivoCancelamento }}
                  </div>
                </td>
                <td>
                  <button
                    *ngIf="a.status === 'AGENDADO'"
                    type="button"
                    class="btn btn--danger"
                    (click)="abrirCancelamento(a)"
                  >
                    <app-icon name="ban" [size]="16"></app-icon>
                    Cancelar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ng-template>
    </section>

    <!-- Modal de cancelamento -->
    <div
      *ngIf="agendamentoParaCancelar()"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancel-title"
      (click)="fecharCancelamento($event)"
    >
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal__header">
          <h3 id="cancel-title" class="modal__title">Cancelar agendamento</h3>
          <button
            type="button"
            class="btn btn--ghost"
            (click)="fecharCancelamento()"
            aria-label="Fechar"
          >
            <app-icon name="x" [size]="18"></app-icon>
          </button>
        </div>

        <p style="color: var(--color-text-muted); margin-bottom: var(--space-4);">
          Voce esta cancelando o agendamento de
          <strong>{{ agendamentoParaCancelar()?.paciente?.nome }}</strong>
          em
          <strong>{{ agendamentoParaCancelar()?.dataHora | date: "dd/MM/yyyy 'as' HH:mm" }}</strong>.
        </p>

        <div class="field">
          <label class="field__label" for="motivo">
            Motivo do cancelamento <span class="required">*</span>
          </label>
          <textarea
            id="motivo"
            class="textarea"
            [class.textarea--error]="motivoErro()"
            [(ngModel)]="motivoCancelamento"
            (ngModelChange)="motivoErro.set(null)"
            maxlength="500"
            placeholder="Descreva o motivo (obrigatorio)"
            rows="3"
          ></textarea>
          <span *ngIf="motivoErro()" class="field__error">{{ motivoErro() }}</span>
          <span class="field__hint">Maximo de 500 caracteres.</span>
        </div>

        <div class="modal__actions">
          <button
            type="button"
            class="btn btn--secondary"
            (click)="fecharCancelamento()"
            [disabled]="cancelando()"
          >
            Voltar
          </button>
          <button
            type="button"
            class="btn btn--danger"
            (click)="confirmarCancelamento()"
            [disabled]="cancelando()"
          >
            <app-icon name="ban" [size]="16"></app-icon>
            {{ cancelando() ? 'Cancelando...' : 'Confirmar cancelamento' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: var(--space-4);
      margin-bottom: var(--space-5);
      flex-wrap: wrap;
    }
    .page-head__subtitle {
      color: var(--color-text-muted);
      margin-top: var(--space-1);
    }
    .filters { margin-bottom: var(--space-5); }
    .field--actions { justify-content: flex-end; align-self: end; }
    .lista { display: block; }
    .cell-strong { font-weight: var(--fw-medium); color: var(--color-text); }
    .cell-sub { font-size: var(--fs-12); color: var(--color-text-subtle); }
  `],
})
export class AgendamentosListComponent implements OnInit {
  private readonly agendamentoService = inject(AgendamentoService);
  private readonly pacienteService = inject(PacienteService);
  private readonly profissionalService = inject(ProfissionalService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly carregando = signal<boolean>(true);
  readonly agendamentos = signal<Agendamento[]>([]);
  readonly pacientes = signal<Paciente[]>([]);
  readonly profissionais = signal<Profissional[]>([]);

  filtroPacienteId: number | null = null;
  filtroProfissionalId: number | null = null;
  filtroStatus: StatusAgendamento | null = null;

  readonly agendamentoParaCancelar = signal<Agendamento | null>(null);
  motivoCancelamento = '';
  readonly motivoErro = signal<string | null>(null);
  readonly cancelando = signal<boolean>(false);

  ngOnInit(): void {
    this.pacienteService.listar().subscribe({
      next: pl => this.pacientes.set(pl),
      error: err => this.toast.error(extrairMensagemErro(err)),
    });
    this.profissionalService.listar().subscribe({
      next: pl => this.profissionais.set(pl),
      error: err => this.toast.error(extrairMensagemErro(err)),
    });
    this.recarregar();
  }

  trackById = (_: number, a: Agendamento) => a.id;

  tipoLabel(t: string): string {
    if (t === 'CONSULTA') return 'Consulta';
    if (t === 'RETORNO') return 'Retorno';
    if (t === 'EXAME') return 'Exame';
    return t;
  }

  temFiltrosAtivos(): boolean {
    return (
      this.filtroPacienteId !== null ||
      this.filtroProfissionalId !== null ||
      this.filtroStatus !== null
    );
  }

  aplicarFiltros(): void {
    this.recarregar();
  }

  limparFiltros(): void {
    this.filtroPacienteId = null;
    this.filtroProfissionalId = null;
    this.filtroStatus = null;
    this.recarregar();
  }

  private recarregar(): void {
    this.carregando.set(true);
    const filtros: AgendamentoFiltro = {
      pacienteId: this.filtroPacienteId ?? undefined,
      profissionalId: this.filtroProfissionalId ?? undefined,
      status: this.filtroStatus ?? undefined,
    };
    this.agendamentoService.listar(filtros).subscribe({
      next: list => {
        this.agendamentos.set(list);
        this.carregando.set(false);
      },
      error: err => {
        this.toast.error(extrairMensagemErro(err));
        this.agendamentos.set([]);
        this.carregando.set(false);
      },
    });
  }

  abrirCancelamento(a: Agendamento): void {
    this.agendamentoParaCancelar.set(a);
    this.motivoCancelamento = '';
    this.motivoErro.set(null);
  }

  fecharCancelamento(event?: Event): void {
    if (this.cancelando()) return;
    if (event) event.preventDefault();
    this.agendamentoParaCancelar.set(null);
  }

  confirmarCancelamento(): void {
    const ag = this.agendamentoParaCancelar();
    if (!ag) return;
    const motivo = (this.motivoCancelamento || '').trim();
    if (motivo.length === 0) {
      this.motivoErro.set('Informe o motivo do cancelamento.');
      return;
    }

    this.cancelando.set(true);
    this.agendamentoService.cancelar(ag.id, { motivoCancelamento: motivo }).subscribe({
      next: () => {
        this.toast.success('Agendamento cancelado com sucesso.');
        this.cancelando.set(false);
        this.agendamentoParaCancelar.set(null);
        this.recarregar();
      },
      error: err => {
        this.toast.error(extrairMensagemErro(err));
        this.cancelando.set(false);
      },
    });
  }
}
