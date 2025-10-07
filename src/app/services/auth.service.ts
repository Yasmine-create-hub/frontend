import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserInfo {
  banquierId: number;
  nom: string;
  email: string;
  agence: string;
}

export interface LoginResponse {
  refreshToken: string;
  accessToken: string;
  user: UserInfo;
}


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/login';
  private currentUserKey = 'banquier';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, { username, password });


  }

  saveUser(user: LoginResponse): void {
    localStorage.setItem(this.currentUserKey, JSON.stringify(user));
  }

  getUser(): LoginResponse | null {
    const stored = localStorage.getItem(this.currentUserKey);
    return stored ? JSON.parse(stored) : null;
  }

  getBanquierId(): number | null {
    const u = this.getUser();
    return u ? (u.user.banquierId ?? null) : null;
  }

  logout(): void {
    localStorage.removeItem(this.currentUserKey);
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}
