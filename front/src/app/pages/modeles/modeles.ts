import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {ModeleService} from "../../services/modele.service";
import {Modele} from "../../models/modele.model";

@Component({
  selector: 'app-modeles',
  imports: [CardModule, TableModule],
  templateUrl: './modeles.html',
  styleUrl: './modeles.scss'
})
export class Modeles implements OnInit {

  modeles!: Modele[];

  constructor(private modeleService: ModeleService) {
  }

  ngOnInit() {
    this.modeleService.getAll().subscribe({
      next: data => {
        this.modeles = data;
        console.log(this.modeles);
      }
    });
  }
}
