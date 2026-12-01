package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import lombok.Data;

@Entity
@Data
public class Categorie extends IdentifiedModel {
    private String nom;
}
