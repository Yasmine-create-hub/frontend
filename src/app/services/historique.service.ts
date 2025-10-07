import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs'; // <--- ajouter map ici

export interface HistoriqueResponse {
  idHistorique: number;
  dateChangement: string;
  idDemande: number;
  libStatut: string;
  banquierNom: string;
  motifLibelle: string;
  typeMotif: string;
  motifLibre: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistoriqueService {
  private apiUrl = 'http://localhost:8080/api/historiques';

  constructor(private http: HttpClient) {}

  getAllHistorique(): Observable<HistoriqueResponse[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(data => data.map(item => ({
        ...item,
        motifLibre: item.motifLibre ?? item.motif_libre 
      })))
    );
  }
}
