import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {MarqueService} from "../../services/marque.service";
import {Marque} from "../../models/marque.model";

@Component({
  selector: 'app-marques',
  imports: [CardModule, TableModule],
  templateUrl: './marques.html',
  styleUrl: './marques.scss'
})
export class Marques implements OnInit {

  marques!: Marque[];

  constructor(private marqueService: MarqueService) {
  }

  ngOnInit() {
    this.marqueService.getAll().subscribe({
      next: data => {
        this.marques = data;
        console.log(this.marques);
      }
    });
  }
}
