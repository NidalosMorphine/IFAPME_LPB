import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Proprietaire } from '../models/proprietaire.model';

/**
 * Appels vers ProprietaireController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class ProprietaireService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/proprietaire';

  getAll(): Observable<Proprietaire[]> {
    return this.http.get<Proprietaire[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Proprietaire> {
    return this.http.get<Proprietaire>(`${this.url}/${id}`);
  }

  save(proprietaire: Proprietaire): Observable<Proprietaire> {
    return this.http.post<Proprietaire>(`${this.url}/new`, proprietaire);
  }

  /** Suppression logique (PUT /proprietaire/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /proprietaire/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
