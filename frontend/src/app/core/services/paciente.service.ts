import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Paciente, PacienteRequest } from '../models/models';
import { API_BASE_URL } from './api';

@Injectable({ providedIn: 'root' })
export class PacienteService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_BASE_URL}/pacientes`;

  listar(): Observable<Paciente[]> {
    return this.http.get<Paciente[]>(this.url);
  }

  cadastrar(req: PacienteRequest): Observable<Paciente> {
    return this.http.post<Paciente>(this.url, req);
  }
}
