import { Component, inject, OnInit, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { VoitureService } from '../../services/voiture.service';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink, ButtonModule, TagModule],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss'
})
export class Topbar implements OnInit {
  readonly menuToggle = output<void>();

  private readonly voitureService = inject(VoitureService);

  /** null = en cours de vérification, true = back joignable, false = back hors ligne */
  protected readonly backOk = signal<boolean | null>(null);

  ngOnInit(): void {
    this.voitureService.getAll().subscribe({
      next: () => this.backOk.set(true),
      error: () => this.backOk.set(false)
    });
  }
}
