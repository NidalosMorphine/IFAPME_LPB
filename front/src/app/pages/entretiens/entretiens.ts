import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {EntretienService} from "../../services/entretien.service";
import {Entretien} from "../../models/entretien.model";

@Component({
  selector: 'app-entretiens',
  imports: [CardModule, TableModule],
  templateUrl: './entretiens.html',
  styleUrl: './entretiens.scss'
})
export class Entretiens implements OnInit {

  entretiens!: Entretien[];

  constructor(private entretienService: EntretienService) {
  }

  ngOnInit() {
    this.entretienService.getAll().subscribe({
      next: data => {
        this.entretiens = data;
        console.log(this.entretiens);
      }
    });
  }
}
