import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Voiture } from '../models/voiture.model';

/**
 * Appels vers VoitureController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class VoitureService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/voiture';

  getAll(): Observable<Voiture[]> {
    return this.http.get<Voiture[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Voiture> {
    return this.http.get<Voiture>(`${this.url}/${id}`);
  }

  save(voiture: Voiture): Observable<Voiture> {
    return this.http.post<Voiture>(`${this.url}/new`, voiture);
  }

  /** Suppression logique (PUT /voiture/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /voiture/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
