import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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
  statut: 'EN_ATTENTE' | 'COMMANDE' | 'PRET' | 'REMIS' | 'REFUSE_BANQUIER'| 'REFUSE_AUTO';
}

@Injectable({
  providedIn: 'root'
})
export class DemandeService {
  private apiUrl = 'http://localhost:8080/api/demandes';

  constructor(private http: HttpClient) {}

  getAllDemandes(): Observable<DemandeChequierResponse[]> {
    return this.http.get<DemandeChequierResponse[]>(this.apiUrl);
  }

  getDemandeById(id: number): Observable<DemandeChequierResponse> {
    return this.http.get<DemandeChequierResponse>(`${this.apiUrl}/${id}`);
  }

  validerDemande(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/valider`, {});
  }

  refuserDemande(
  id: number,
  body: { motifId?: number; motif?: string } 
): Observable<void> {
  return this.http.put<void>(`${this.apiUrl}/${id}/refuser`, body);
}


  changerStatut(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/changer-statut`, {});
  }
  
  getDemandesByClientId(clientId: number) {
  return this.http.get<DemandeChequierResponse[]>(`${this.apiUrl}/client/${clientId}`);
}

}
