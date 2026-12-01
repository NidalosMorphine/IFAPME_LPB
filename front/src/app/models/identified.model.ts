/** Champs communs à toutes les entités (IdentifiedModel.java) */
export interface IdentifiedModel {
  id?: number;
  createdAt?: string;
  modifiedAt?: string;
  deleted?: boolean;
}
