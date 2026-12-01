import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Entretien } from '../models/entretien.model';

/**
 * Appels vers EntretienController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class EntretienService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/entretien';

  getAll(): Observable<Entretien[]> {
    return this.http.get<Entretien[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Entretien> {
    return this.http.get<Entretien>(`${this.url}/${id}`);
  }

  save(entretien: Entretien): Observable<Entretien> {
    return this.http.post<Entretien>(`${this.url}/new`, entretien);
  }

  /** Suppression logique (PUT /entretien/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /entretien/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
