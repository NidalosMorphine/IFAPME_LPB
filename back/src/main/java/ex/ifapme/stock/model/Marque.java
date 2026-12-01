package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import lombok.Data;

@Entity
@Data
public class Marque extends IdentifiedModel {
    private String nom;
    private String pays;
}
