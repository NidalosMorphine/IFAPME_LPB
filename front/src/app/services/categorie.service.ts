import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categorie } from '../models/categorie.model';

/**
 * Appels vers CategorieController (Spring).
 * "/api" est redirigé vers http://localhost:8085 par proxy.conf.json → pas de souci de CORS.
 */
@Injectable({ providedIn: 'root' })
export class CategorieService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/categorie';

  getAll(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(`${this.url}/all`);
  }

  getById(id: number): Observable<Categorie> {
    return this.http.get<Categorie>(`${this.url}/${id}`);
  }

  save(categorie: Categorie): Observable<Categorie> {
    return this.http.post<Categorie>(`${this.url}/new`, categorie);
  }

  /** Suppression logique (PUT /categorie/delete/{id}) */
  softDelete(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/delete/${id}`, null);
  }

  /** Suppression physique (DELETE /categorie/{id}) */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
