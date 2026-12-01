import { IdentifiedModel } from './identified.model';
import { Modele } from './modele.model';
import { Proprietaire } from './proprietaire.model';

/** Miroir de Voiture.java */
export interface Voiture extends IdentifiedModel {
  plaque: string;
  vin: string;
  couleur: string;
  nbPorte: number;
  kilometrage: number;
  prix: number;
  description?: string;
  modele?: Modele;
  proprietaire?: Proprietaire;
}
