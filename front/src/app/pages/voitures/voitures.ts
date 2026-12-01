import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {VoitureService} from "../../services/voiture.service";
import {Voiture} from "../../models/voiture.model";

@Component({
  selector: 'app-voitures',
  imports: [CardModule, TableModule],
  templateUrl: './voitures.html',
  styleUrl: './voitures.scss'
})
export class Voitures implements OnInit {

  voitures!: Voiture[];

  constructor(private voitureService: VoitureService) {
  }

  ngOnInit() {
    this.voitureService.getAll().subscribe({
      next: data => {
        this.voitures = data;
        console.log(this.voitures);
      }
    });
  }
}
