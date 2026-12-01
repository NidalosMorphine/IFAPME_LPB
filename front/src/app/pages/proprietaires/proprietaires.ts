import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {ProprietaireService} from "../../services/proprietaire.service";
import {Proprietaire} from "../../models/proprietaire.model";

@Component({
  selector: 'app-proprietaires',
  imports: [CardModule, TableModule],
  templateUrl: './proprietaires.html',
  styleUrl: './proprietaires.scss'
})
export class Proprietaires implements OnInit {

  proprietaires!: Proprietaire[];

  constructor(private proprietaireService: ProprietaireService) {
  }

  ngOnInit() {
    this.proprietaireService.getAll().subscribe({
      next: data => {
        this.proprietaires = data;
        console.log(this.proprietaires);
      }
    });
  }
}
