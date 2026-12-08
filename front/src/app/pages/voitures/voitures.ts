import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ToastModule } from 'primeng/toast';
import { SelectModule } from 'primeng/select';
import { VoitureService } from "../../services/voiture.service";
import { MarqueService } from "../../services/marque.service";
import { ModeleService } from "../../services/modele.service";
import { ProprietaireService } from "../../services/proprietaire.service";
import { Voiture } from "../../models/voiture.model";
import { Marque } from "../../models/marque.model";
import { Modele } from "../../models/modele.model";
import { Proprietaire } from "../../models/proprietaire.model";

@Component({
  selector: 'app-voitures',
  imports: [CardModule, TableModule, ButtonModule, DialogModule, InputNumberModule, ConfirmPopupModule,
    InputTextModule, SelectModule, FormsModule, ToastModule],
  templateUrl: './voitures.html',
  styleUrl: './voitures.scss'
})
class Voitures implements OnInit {
  voitures: Voiture[] = [];
  marques: Marque[] = [];
  modeles: Modele[] = [];
  proprietaires: Proprietaire[] = [];

  voiture = {} as Voiture;
  marque?: Marque;
  modal = false;

  constructor(private voitureService: VoitureService,
              private marqueService: MarqueService,
              private modeleService: ModeleService,
              private proprietaireService: ProprietaireService) {}

  ngOnInit() {
    this.loadVoitures();
    this.loadMarque();
    this.loadModele();
    this.loadProprietaires();
  }

  loadVoitures() {
    this.voitureService.getAll().subscribe(data => this.voitures = data);
  }

  loadMarque() {
    this.marqueService.getAll().subscribe(data => this.marques = data);
  }

  loadModele() {
    this.modeleService.getAll().subscribe(data => this.modeles = data);
  }

  loadProprietaires() {
    this.proprietaireService.getAll().subscribe(data => {
      this.proprietaires = data.map(p => {
        p.fullName = p.nom + ' ' + p.prenom;
        return p;
      });
    });
  }

  open(v?: Voiture) {
    this.voiture = v ? { ...v } : {} as Voiture;
    this.marque = v?.modele?.marque;
    this.modal = true;
  }

  saveVoiture() {
    this.voitureService.save(this.voiture).subscribe(() => {
      this.modal = false;
      this.loadVoitures();
    });
  }

  deleteVoiture(id: number | undefined) {
    if(id){
      this.voitureService.delete(id).subscribe(() => {
        this.modal = false;
        this.loadVoitures();
      })
    }
    this.modal = false;
  }
}

export default Voitures