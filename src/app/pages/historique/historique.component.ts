import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HistoriqueService, HistoriqueResponse } from '../../services/historique.service';

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './historique.component.html',
})
export class HistoriqueComponent implements OnInit {
  historiques: HistoriqueResponse[] = [];
  historiquesFiltrees: HistoriqueResponse[] = [];
  loading = true;
  error = '';

  // Pagination
  pageSize = 25;      // 25 historiques par page
  currentPage = 1;

  constructor(private historiqueService: HistoriqueService) {}

  ngOnInit(): void {
    this.historiqueService.getAllHistorique().subscribe({
      next: (data) => {
        this.historiques = data.sort((a, b) => 
          new Date(b.dateChangement).getTime() - new Date(a.dateChangement).getTime()
        );
        this.historiquesFiltrees = [...this.historiques];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des historiques';
        this.loading = false;
        console.error(err);
      }
    });
  }

  // Pagination : calcul des pages
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.historiquesFiltrees.length / this.pageSize));
  }

  get historiquesPage(): HistoriqueResponse[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.historiquesFiltrees.slice(start, start + this.pageSize);
  }

  nextPage() { 
    if (this.currentPage < this.totalPages) this.currentPage++; 
  }

  prevPage() { 
    if (this.currentPage > 1) this.currentPage--; 
  }

  getCodeStatut(label?: string): string {
    if (!label) return 'EN_ATTENTE';
    const s = label.toLowerCase().trim();

    if (s.includes('refus') && s.includes('auto')) return 'REFUSE_AUTO';
    if (s.includes('refus')) return 'REFUSE_BANQUIER';
    if (s.includes('attente')) return 'EN_ATTENTE';
    if (s.includes('command')) return 'COMMANDE';
    if (s.includes('prêt') || s.includes('pret')) return 'PRET';
    if (s.includes('remis')) return 'REMIS';

    return label.toUpperCase().replace(/\s+/g, '_');
  }

  getLabelStatut(code: string): string {
    switch (code) {
      case 'EN_ATTENTE': return 'En attente';
      case 'COMMANDE': return 'Commandé';
      case 'PRET': return 'Prêt';
      case 'REMIS': return 'Remis';
      case 'REFUSE_AUTO': return 'Refusé (auto)';
      case 'REFUSE_BANQUIER': return 'Refusé (banquier)';
      default: return code;
    }
  }
}
