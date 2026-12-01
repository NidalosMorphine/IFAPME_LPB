package ex.ifapme.stock.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Entretien extends IdentifiedModel {
    private LocalDate dateEntretien;
    private String description;
    private Integer kilometrage;
    private Double prix;
    @ManyToOne
    private Voiture voiture;
}
