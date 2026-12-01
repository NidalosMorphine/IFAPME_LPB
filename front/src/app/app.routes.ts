import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import {Test} from "./pages/test/test";
import { Marques } from './pages/marques/marques';
import { Categories } from './pages/categories/categories';
import { Modeles } from './pages/modeles/modeles';
import { Proprietaires } from './pages/proprietaires/proprietaires';
import { Voitures } from './pages/voitures/voitures';
import { Entretiens } from './pages/entretiens/entretiens';

export const routes: Routes = [
  { path: '', component: Home, title: 'Accueil' },
  { path: 'marques', component: Marques, title: 'Marques' },
  { path: 'categories', component: Categories, title: 'Catégories' },
  { path: 'modeles', component: Modeles, title: 'Modèles' },
  { path: 'proprietaires', component: Proprietaires, title: 'Propriétaires' },
  { path: 'voitures', component: Voitures, title: 'Voitures' },
  { path: 'entretiens', component: Entretiens, title: 'Entretiens' },
  { path: 'test', component: Test, title: 'Test' },
  { path: '**', redirectTo: '' }
];
