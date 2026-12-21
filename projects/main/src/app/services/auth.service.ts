import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5010/api/auth';

  constructor(private http: HttpClient) {}

  login(benutzername: string, passwort: string) {
    
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('rolle');
    localStorage.removeItem('benutzername');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
