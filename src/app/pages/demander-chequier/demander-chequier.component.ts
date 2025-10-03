import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../sidebar/sidebar.component';
import { DemandeChequierService, DemandeChequierRequest, DemandeChequierResponse } from '../../services/demande-chequier.service';
import { ClientService, ClientResponse } from '../../services/client.service';


@Component({
  selector: 'app-demander-chequier',
  templateUrl: './demander-chequier.component.html',
  styleUrls: ['./demander-chequier.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SidebarComponent,
   
  ],
})
export class DemanderChequierComponent {
  form: FormGroup;
  client: ClientResponse | null = null;
  submitted = false;

  showPopup = false;
popupTitle = '';
popupDetails: string[] = [];

  constructor(
    private fb: FormBuilder,
    private demandeService: DemandeChequierService,
    private clientService: ClientService
  ) {
    this.form = this.fb.group({
      idClient: ['', Validators.required],
      numCompte: ['', Validators.required],
      nom: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }],
      nbChequiers: ['', [Validators.required, Validators.min(1)]],
      type: ['', Validators.required],
      agence: ['mon'], // valeur par défaut = "mon agence"
      nomAgence: [{ value: '', disabled: false }, Validators.required],
    });
  }

  // --- Récupération client quand on tape un id ---
  onIdChange() {
    const id = this.form.get('idClient')?.value;

    if (id) {
      this.clientService.getClientById(id).subscribe({
        next: (client) => {
          this.client = client;
          this.form.patchValue({
            nom: client.nom,
            email: client.email,
          });

          // remplir automatiquement l’agence si "mon agence" est sélectionné
          if (this.form.get('agence')?.value === 'mon') {
            this.form.get('nomAgence')?.setValue(client.nomAgence || '');
          }
        },
        error: () => {
          alert('Client introuvable');
          this.client = null;
          this.form.patchValue({ nom: '', email: '', nomAgence: '' });
        }
      });
    }
  }

  // --- Gestion du choix agence ---
  onAgenceChange() {
    if (this.form.get('agence')?.value === 'mon') {
      this.form.get('nomAgence')?.setValue(this.client?.nomAgence || '');
      this.form.get('nomAgence')?.disable(); // 🔹 évite de modifier le champ
    } else {
      this.form.get('nomAgence')?.enable();
      this.form.get('nomAgence')?.reset('');
    }
  }

  // --- Soumission formulaire ---
  onSubmit() {
    this.submitted = true;
    Object.values(this.form.controls).forEach(c => c.markAsTouched());

    if (this.form.invalid) {
      return;
    }

    const request: DemandeChequierRequest = {
  clientId: Number(this.form.get('idClient')?.value),
  numeroCompte: this.form.get('numCompte')?.value,
  typeChequier: this.form.get('type')?.value,
  nombreChequiers: Number(this.form.get('nbChequiers')?.value),
  utiliserAgenceClient: this.form.get('agence')?.value === 'mon',
  nomAgenceChoisie: this.form.get('agence')?.value === 'autre'
    ? this.form.get('nomAgence')?.value
    : this.client?.nomAgence || null
};


    console.log('Envoi demande:', request);

    this.demandeService.creerDemande(request).subscribe({
      next: (res: DemandeChequierResponse) => {
        if (res.success) {
          this.popupTitle = 'Éligible';
          this.popupDetails = [
            `✅ ${res.message || 'Demande acceptée'}`,
            `Statut: ${res.statut || 'En attente'}`,
            `Agence: ${res.agenceNom || request.nomAgenceChoisie || '—'}`,
            `Compte: ${res.numeroCompte || '—'}`,
          ];
        } else {
          this.popupTitle = 'Non éligible';
          this.popupDetails = [
            `❌ ${res.message || 'Demande refusée'}`,
            `Statut: ${res.statut || 'Refusé'}`
          ];
        }
        this.showPopup = true;
      },
      error: (err) => {
        console.error(err);
        this.popupTitle = 'Erreur';
        this.popupDetails = ['Erreur serveur — impossible de traiter la demande.'];
        this.showPopup = true;
      }
    });
  }

  // --- Fermer le popup ---
  closePopup() {
    this.showPopup = false;
    // facultatif : reset du formulaire après succès
    // if (this.popupTitle === 'Éligible') {
    //   this.form.reset();
    //   this.submitted = false;
    // }
  }
}
