import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { ClientService, ClientResponse } from '../../services/client.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './clients.component.html'
})
export class ClientsComponent implements OnInit {
  clients: ClientResponse[] = [];
  allClients: ClientResponse[] = [];
  searchId: string = '';
  loading = true;
  error = '';

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients() {
    this.clientService.getAllClients().subscribe({
      next: (data) => {
        this.clients = data;
        this.allClients = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des clients';
        this.loading = false;
        console.error(err);
      }
    });
  }

  searchClient() {
    if (this.searchId.trim() === '') {
      // si vide => recharger tous les clients
      this.loadClients();
    } else {
      const id = Number(this.searchId.trim());
      if (!isNaN(id)) {
        this.clientService.getClientById(id).subscribe({
          next: (client) => {
            this.clients = [client]; // afficher uniquement le client trouvé
          },
          error: (err) => {
            this.error = `Aucun client trouvé avec ID ${id}`;
            this.clients = [];
            console.error(err);
          }
        });
      }
    }
  }
}
