package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import lombok.Data;

@Entity
@Data
public class Proprietaire extends IdentifiedModel {
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String ville;
}
