import { IdentifiedModel } from './identified.model';
import { Voiture } from './voiture.model';

/** Miroir de Entretien.java */
export interface Entretien extends IdentifiedModel {
  dateEntretien: string;
  description: string;
  kilometrage: number;
  prix: number;
  voiture?: Voiture;
}
