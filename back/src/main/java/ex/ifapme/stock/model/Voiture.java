package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Voiture extends IdentifiedModel {
    private String plaque;
    private String vin;
    private String couleur;
    private Integer nbPorte;
    private Integer kilometrage;
    private Double prix;
    private String description;
    @ManyToOne
    private Modele modele;
    @ManyToOne
    private Proprietaire proprietaire;
}
