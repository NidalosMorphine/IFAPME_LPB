import {Component, OnInit} from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import {CategorieService} from "../../services/categorie.service";
import {Categorie} from "../../models/categorie.model";

@Component({
  selector: 'app-categories',
  imports: [CardModule, TableModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories implements OnInit {

  categories!: Categorie[];

  constructor(private categorieService: CategorieService) {
  }

  ngOnInit() {
    this.categorieService.getAll().subscribe({
      next: data => {
        this.categories = data;
        console.log(this.categories);
      }
    });
  }
}
