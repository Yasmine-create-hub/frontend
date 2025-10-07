// src/app/services/demande.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from './token-storage.service';

export interface DemandeChequierResponse {
  demandeId: number;
  clientNom: string;
  clientEmail: string;
  clientBlackListed: boolean;
  numeroCompte: string;
  solde: number;
  compteBloque: boolean;
  typeChequier: string;
  nombreChequiers: number;
  agenceNom: string;
  agenceClient: string;
  dateDemande: string;
  statut: 'EN_ATTENTE' | 'COMMANDE' | 'PRET' | 'REMIS' | 'REFUSE_BANQUIER' | 'REFUSE_AUTO';
}

@Injectable({
  providedIn: 'root'
})
export class DemandeService {
  private apiUrl = 'http://localhost:8080/api/demandes';

  constructor(private http: HttpClient,
        private storageService: TokenStorageService

  ) {}

  getAllDemandesOld(): Observable<DemandeChequierResponse[]> {
    return this.http.get<DemandeChequierResponse[]>(this.apiUrl + '/getAll',

    );
  }


  getAllDemandes(): Observable<DemandeChequierResponse[]> {
    const token = this.storageService.getAccessToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<DemandeChequierResponse[]>(`${this.apiUrl}/getAll`, { headers });
  }



  getDemandeById(id: number): Observable<DemandeChequierResponse> {
    return this.http.get<DemandeChequierResponse>(`${this.apiUrl}/${id}`);
  }

  validerDemande(id: number, banquierId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/valider?banquierId=${banquierId}`, {});
  }

  refuserDemande(
    id: number,
    body: { motifId?: number; motif?: string },
    banquierId: number
  ): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/refuser?banquierId=${banquierId}`, body);
  }

  changerStatut(id: number, banquierId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/changer-statut?banquierId=${banquierId}`, {});
  }

  getDemandesByClientId(clientId: number) {
    return this.http.get<DemandeChequierResponse[]>(`${this.apiUrl}/client/${clientId}`);
  }
}
