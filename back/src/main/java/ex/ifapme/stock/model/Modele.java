package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Modele extends IdentifiedModel {
    private String nom;
    private String carburant;
    private Integer puissance;
    @ManyToOne
    private Marque marque;
    @ManyToOne
    private Categorie categorie;
}
