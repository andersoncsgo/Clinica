import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'agendamentos',
  },
  {
    path: 'agendamentos',
    loadComponent: () =>
      import('./features/agendamentos/list/agendamentos-list.component')
        .then(m => m.AgendamentosListComponent),
  },
  {
    path: 'agendamentos/novo',
    loadComponent: () =>
      import('./features/agendamentos/new/agendamento-new.component')
        .then(m => m.AgendamentoNewComponent),
  },
  {
    path: 'pacientes/novo',
    loadComponent: () =>
      import('./features/pacientes/new/paciente-new.component')
        .then(m => m.PacienteNewComponent),
  },
  { path: '**', redirectTo: 'agendamentos' },
];
