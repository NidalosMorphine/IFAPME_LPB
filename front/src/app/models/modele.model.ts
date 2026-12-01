import { IdentifiedModel } from './identified.model';
import { Marque } from './marque.model';
import { Categorie } from './categorie.model';

/** Miroir de Modele.java */
export interface Modele extends IdentifiedModel {
  nom: string;
  carburant: string;
  puissance: number;
  marque?: Marque;
  categorie?: Categorie;
}
