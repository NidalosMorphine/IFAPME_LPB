import { IdentifiedModel } from './identified.model';

/** Miroir de Proprietaire.java */
export interface Proprietaire extends IdentifiedModel {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  ville: string;
  fullName: string;
}
