import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Modele } from '../models/modele.model';

/**
 * Appels vers ModeleController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class ModeleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/modele';

  getAll(): Observable<Modele[]> {
    return this.http.get<Modele[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Modele> {
    return this.http.get<Modele>(`${this.url}/${id}`);
  }

  save(modele: Modele): Observable<Modele> {
    return this.http.post<Modele>(`${this.url}/new`, modele);
  }

  /** Suppression logique (PUT /modele/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /modele/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
