import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Agendamento,
  AgendamentoFiltro,
  AgendamentoRequest,
  CancelamentoRequest,
} from '../models/models';
import { API_BASE_URL } from './api';

@Injectable({ providedIn: 'root' })
export class AgendamentoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_BASE_URL}/agendamentos`;

  listar(filtros: AgendamentoFiltro = {}): Observable<Agendamento[]> {
    let params = new HttpParams();
    if (filtros.pacienteId !== undefined && filtros.pacienteId !== null) {
      params = params.set('pacienteId', String(filtros.pacienteId));
    }
    if (filtros.profissionalId !== undefined && filtros.profissionalId !== null) {
      params = params.set('profissionalId', String(filtros.profissionalId));
    }
    if (filtros.status) {
      params = params.set('status', filtros.status);
    }
    return this.http.get<Agendamento[]>(this.url, { params });
  }

  criar(req: AgendamentoRequest): Observable<Agendamento> {
    return this.http.post<Agendamento>(this.url, req);
  }

  cancelar(id: number, req: CancelamentoRequest): Observable<Agendamento> {
    return this.http.patch<Agendamento>(`${this.url}/${id}/cancelar`, req);
  }
}
