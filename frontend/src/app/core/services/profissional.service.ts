import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Profissional } from '../models/models';
import { API_BASE_URL } from './api';

@Injectable({ providedIn: 'root' })
export class ProfissionalService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_BASE_URL}/profissionais`;

  listar(): Observable<Profissional[]> {
    return this.http.get<Profissional[]>(this.url);
  }
}
