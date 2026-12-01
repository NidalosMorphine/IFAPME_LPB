import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Marque } from '../models/marque.model';

/**
 * Appels vers MarqueController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class MarqueService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/marque';

  getAll(): Observable<Marque[]> {
    return this.http.get<Marque[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Marque> {
    return this.http.get<Marque>(`${this.url}/${id}`);
  }

  save(marque: Marque): Observable<Marque> {
    return this.http.post<Marque>(`${this.url}/new`, marque);
  }

  /** Suppression logique (PUT /marque/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /marque/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
