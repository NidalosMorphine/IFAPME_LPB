import { IdentifiedModel } from './identified.model';

/** Miroir de Marque.java */
export interface Marque extends IdentifiedModel {
  nom: string;
  pays: string;
}
