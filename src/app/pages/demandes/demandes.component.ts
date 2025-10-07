// src/app/pages/demandes/demandes.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DemandeService, DemandeChequierResponse } from '../../services/demande.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { AuthService } from '../../services/auth.service';

type DemandeFront = DemandeChequierResponse & {
  codeStatut: 'EN_ATTENTE' | 'COMMANDE' | 'PRET' | 'REMIS' | 'REFUSE_AUTO' | 'REFUSE_BANQUIER' | string;
};

@Component({
  selector: 'app-demandes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './demandes.component.html',
  styleUrls: ['./demandes.component.css']
})
export class DemandesComponent implements OnInit {
  demandes: DemandeFront[] = [];
  demandesFiltrees: DemandeFront[] = [];
  searchId: string = '';

  steps = [
    { value: 'EN_ATTENTE', label: 'En attente' },
    { value: 'COMMANDE', label: 'Commandé' },
    { value: 'PRET', label: 'Prêt' },
    { value: 'REMIS', label: 'Remis' }
  ];

  pageSize = 4;
  currentPage = 1;

  showRefusDialog = false;
  selectedDemande: DemandeFront | null = null;

  motifsPredefinis = [
    { id: 3, libelle: 'Documents manquants' },
    { id: 4, libelle: 'Non solvable' },
    { id: 6, libelle: 'Dossier incomplet' },
    { id: 0, libelle: 'Autre' }
  ];
  selectedMotifId: number | null = null;
  motifLibre = '';

  constructor(private demandeService: DemandeService,
       private  _authservice :AuthService
    
  ) {}

  ngOnInit(): void {
    this.loadDemandes();
  }

  private getBanquierId(): number | null {
    const stored = this._authservice.getBanquierId();
    

    if (!stored) return null;
return stored;
  }

  private normalizeStatut(label?: string): DemandeFront['codeStatut'] {
    if (!label) return 'EN_ATTENTE';
    const s = label.toLowerCase().trim();
    if (s.includes('refus') && s.includes('auto')) return 'REFUSE_AUTO';
    if (s.includes('refus') && (s.includes('banquier') || s.includes('banqu'))) return 'REFUSE_BANQUIER';
    if (s.includes('en attente') || s === 'en attente') return 'EN_ATTENTE';
    if (s.includes('command')) return 'COMMANDE';
    if (s.includes('prêt') || s.includes('pret')) return 'PRET';
    if (s.includes('remis')) return 'REMIS';
    const normalized = label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, '_');
    return normalized;
  }

  private mapApiDemande(d: DemandeChequierResponse): DemandeFront {
    const code = this.normalizeStatut((d as any).statut ?? (d as any).status);
    return {
      ...d,
      codeStatut: code,
      clientEmail: (d as any).clientEmail ?? '',
      solde: (d as any).solde ?? 0,
      compteBloque: (d as any).compteBloque ?? false,
      agenceClient: (d as any).agenceClient ?? (d as any).agenceNom ?? '',
      dateDemande: (d as any).dateDemande ?? ''
    } as DemandeFront;
  }

  loadDemandes(): void {
    this.demandeService.getAllDemandes().subscribe({
      next: (data) => {
        this.demandes = data.map(d => this.mapApiDemande(d));
        this.demandesFiltrees = this.demandes.filter(dd => dd.codeStatut !== 'REFUSE_AUTO' && dd.codeStatut !== 'REFUSE_BANQUIER');
        this.currentPage = 1;
      },
      error: (err) => console.error('Erreur lors du chargement des demandes', err)
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.demandesFiltrees.length / this.pageSize));
  }

  get demandesPage(): DemandeFront[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.demandesFiltrees.slice(start, start + this.pageSize);
  }

  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }
  prevPage() { if (this.currentPage > 1) this.currentPage--; }

  validerDemande(id: number) {
    const banquierId = this.getBanquierId();
    if (!banquierId) return console.error('Banquier non connecté');
    console.log("ok");
    

    this.demandeService.validerDemande(id, banquierId).subscribe({
      next: () => this.loadDemandes(),
      error: (err) => console.error(err)
    });
  }

  ouvrirRefus(demande: DemandeFront) {
    this.selectedDemande = demande;
    this.showRefusDialog = true;
    this.selectedMotifId = null;
    this.motifLibre = '';
  }

  confirmerRefus() {
    if (!this.selectedDemande) return;
    const banquierId = this.getBanquierId();
    if (!banquierId) return console.error('Banquier non connecté');

    const body: any = {};
    if (this.motifLibre.trim() !== '') {
      body.motif = this.motifLibre.trim();
    } else if (this.selectedMotifId && this.selectedMotifId > 0) {
      body.motifId = this.selectedMotifId;
    } else {
      body.motif = "- Motif non spécifié";
    }

    this.demandeService.refuserDemande(this.selectedDemande.demandeId, body, banquierId).subscribe({
      next: () => {
        this.annulerRefus();
        this.loadDemandes();
      },
      error: (err) => console.error(err)
    });
  }

  annulerRefus() {
    this.showRefusDialog = false;
    this.selectedDemande = null;
    this.selectedMotifId = null;
    this.motifLibre = '';
  }

  changerStatut(id: number) {
    const banquierId = this.getBanquierId();
    if (!banquierId) return console.error('Banquier non connecté');

    this.demandeService.changerStatut(id, banquierId).subscribe({
      next: () => this.loadDemandes(),
      error: (err) => console.error(err)
    });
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

  getStepIndex(codeStatut: string): number {
    return this.steps.findIndex(s => s.value === codeStatut);
  }

  showValiderRefuser(d: DemandeFront): boolean {
    return d.codeStatut === 'EN_ATTENTE';
  }

  showChangerStatut(d: DemandeFront): boolean {
    return d.codeStatut === 'COMMANDE' || d.codeStatut === 'PRET';
  }

  searchDemandesByClient() {
    if (this.searchId.trim() === '') {
      this.loadDemandes();
      return;
    }

    const id = Number(this.searchId.trim());
    if (!isNaN(id)) {
      this.demandeService.getDemandesByClientId(id).subscribe({
        next: (data) => {
          this.demandes = data.map(d => this.mapApiDemande(d));
          this.demandesFiltrees = this.demandes.filter(dd => dd.codeStatut !== 'REFUSE_AUTO' && dd.codeStatut !== 'REFUSE_BANQUIER');
          this.currentPage = 1;
        },
        error: (err) => {
          console.error(err);
          this.demandes = [];
          this.demandesFiltrees = [];
        }
      });
    }
  }

  resetSearch() {
    this.searchId = '';
    this.loadDemandes();
  }
}
