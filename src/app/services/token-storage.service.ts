import { Injectable } from '@angular/core';

const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  // Sauvegarde le token d'accès
  saveAccessToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  // Récupère le token d'accès
  getAccessToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  // Supprime le token d'accès
  clearAccessToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  // Sauvegarde le refresh token
    saveRefreshToken(token: string): void {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    }

    getRefreshToken(): string | null {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    }

    clearRefreshToken(): void {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }

  // Déconnexion → clear tout
  clearAll(): void {
    localStorage.clear();
  }
}
