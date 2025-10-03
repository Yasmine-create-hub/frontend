import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DemandeChequierRequest {
  clientId: number;
  numeroCompte: string;
  typeChequier: string;
  nombreChequiers: number;
  utiliserAgenceClient: boolean;
  nomAgenceChoisie?: string;
}

export interface DemandeChequierResponse {
  success: boolean;
  message: string;
  demandeId?: number;
  clientNom?: string;
  numeroCompte?: string;
  typeChequier?: string;
  nombreChequiers: number;
  agenceNom?: string;
  statut?: string;
   reason?: string;      // nouveau: cause (ex: "Client blacklisté")
  reasonType?: string;  // nouveau: "AUTO" ou "BANQUIER"
}

@Injectable({
  providedIn: 'root'
})
export class DemandeChequierService {
  private apiUrl = 'http://localhost:8080/api/demandes';

  constructor(private http: HttpClient) {}

  creerDemande(request: DemandeChequierRequest): Observable<DemandeChequierResponse> {
    return this.http.post<DemandeChequierResponse>(this.apiUrl, request);
  }

  getDemandesByClientId(clientId: number): Observable<DemandeChequierResponse[]> {
    return this.http.get<DemandeChequierResponse[]>(`${this.apiUrl}/client/${clientId}`);
  }

  getAllDemandes(): Observable<DemandeChequierResponse[]> {
    return this.http.get<DemandeChequierResponse[]>(this.apiUrl);
  }

  getDemandeById(id: number): Observable<DemandeChequierResponse> {
    return this.http.get<DemandeChequierResponse>(`${this.apiUrl}/${id}`);
  }

  // récupération client pour préremplir le formulaire
  getClientById(clientId: number): Observable<{ nom: string; email: string; idAgence: number; nomAgence: string }> {
  return this.http.get<{ nom: string; email: string; idAgence: number; nomAgence: string }>(
    `http://localhost:8080/api/clients/${clientId}`
  );
}

}
